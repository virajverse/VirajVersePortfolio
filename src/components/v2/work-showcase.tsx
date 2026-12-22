"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Lock,
  Search,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getSkillLabel } from "@/data/skill-map";
import { cn } from "@/lib/utils";
import { usePointerFine } from "@/hooks/v2/use-pointer-fine";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";
import { useScrollVelocity } from "@/hooks/v2/use-scroll-velocity";
import SpotlightCard from "./motion/spotlight-card";
import {
  getProjectCover,
  PortfolioProject,
  VERIFIED_PROJECT_SPECS,
} from "./types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

function ProjectCoverImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const [imgSrc, setImgSrc] = useState(src);
  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  const canOptimize = imgSrc.startsWith("/") || imgSrc.includes(".supabase.co");

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      quality={75}
      loading="lazy"
      unoptimized={!canOptimize}
      className={className}
      onError={() => {
        if (imgSrc !== "/assets/seo/og-image.png") {
          setImgSrc("/assets/seo/og-image.png");
        }
      }}
    />
  );
}

type WorkShowcaseProps = {
  projects: PortfolioProject[];
  showSearch?: boolean;
  heading?: string;
  subheading?: string;
  maxItems?: number;
  showViewAll?: boolean;
};

export default function WorkShowcase({
  projects,
  showSearch = false,
  heading = "Selected Work",
  subheading = "Production AI systems, multi-tenant SaaS platforms, and engineering case studies.",
  maxItems,
  showViewAll = false,
}: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "index">("index");
  const [lens, setLens] = useState<"overview" | "specs">("specs");
  const [search, setSearch] = useState("");
  const [hoveredProject, setHoveredProject] = useState<PortfolioProject | null>(
    null
  );

  const fine = usePointerFine();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const indexListRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewXTo = useRef<gsap.QuickToFunc | null>(null);
  const previewYTo = useRef<gsap.QuickToFunc | null>(null);
  const previewRotTo = useRef<gsap.QuickToFunc | null>(null);
  const lastMouseX = useRef(0);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  // Subtle kinetic skew on Index rows during fast scroll (zero React re-renders)
  useScrollVelocity((v) => {
    if (!indexListRef.current || viewMode !== "index" || reduced) return;
    gsap.to(indexListRef.current.querySelectorAll("[data-index-row]"), {
      skewY: Math.max(-1.4, Math.min(1.4, v * 0.6)),
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  // Listen to stack-filter events dispatched from CapabilitiesBento chips
  useEffect(() => {
    const onSelectSkill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!detail) return;
      setActiveCategory("All");
      setActiveSkill(detail);
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("vv:filter-skill", onSelectSkill);
    return () => window.removeEventListener("vv:filter-skill", onSelectSkill);
  }, []);

  // Init quickTo preview setters for 120Hz cursor tracking
  useEffect(() => {
    if (!fine || reduced || viewMode !== "index" || !previewRef.current) return;
    previewXTo.current = gsap.quickTo(previewRef.current, "x", {
      duration: 0.34,
      ease: "power3.out",
    });
    previewYTo.current = gsap.quickTo(previewRef.current, "y", {
      duration: 0.34,
      ease: "power3.out",
    });
    previewRotTo.current = gsap.quickTo(previewRef.current, "rotation", {
      duration: 0.4,
      ease: "power3.out",
    });
  }, [fine, reduced, viewMode]);

  // Initial scroll-triggered batch reveal
  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-work-card]", {
        once: true,
        start: "top 88%",
        onEnter: (els) => {
          gsap.fromTo(
            els,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      if (!p.category) continue;
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { label: "All", count: projects.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      const catMatch =
        activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (activeSkill && !(p.skills ?? []).includes(activeSkill)) return false;
      if (!q) return true;
      const skillText = (p.skills ?? []).map(getSkillLabel).join(" ").toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        skillText.includes(q)
      );
    });
    return maxItems ? list.slice(0, maxItems) : list;
  }, [projects, activeCategory, activeSkill, search, maxItems]);

  // Run Flip reposition when category/skill changes in Grid view
  useEffect(() => {
    if (reduced || viewMode !== "grid" || !flipStateRef.current) return;
    Flip.from(flipStateRef.current, {
      duration: 0.42,
      ease: "power3.out",
      absolute: false,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.35, clearProps: "transform,opacity" }
        ),
    });
    flipStateRef.current = null;
  }, [filtered, viewMode, reduced]);

  const captureAndSetCategory = (cat: string) => {
    if (!reduced && gridRef.current && viewMode === "grid") {
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll("[data-work-card]")
      );
    }
    setActiveCategory(cat);
  };

  const handleIndexMove = (e: React.MouseEvent) => {
    if (!fine || reduced || !previewRef.current) return;
    const vx = e.clientX - lastMouseX.current;
    lastMouseX.current = e.clientX;
    previewXTo.current?.(e.clientX + 26);
    previewYTo.current?.(Math.max(24, e.clientY - 102));
    previewRotTo.current?.(Math.max(-4.5, Math.min(4.5, vx * 0.14)));
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
            Portfolio · {String(projects.length).padStart(2, "0")}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[58ch]">
            {subheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Overview / Specs Lens Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-black/[0.06] dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => setLens("overview")}
              aria-pressed={lens === "overview"}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition",
                lens === "overview"
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setLens("specs")}
              aria-pressed={lens === "specs"}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition",
                lens === "specs"
                  ? "bg-white dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              Specs
            </button>
          </div>

          {/* Desktop View Mode Toggle */}
          <div className="hidden md:inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-black/[0.06] dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition",
                viewMode === "grid"
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition",
                viewMode === "index"
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              <List className="w-3.5 h-3.5" />
              Index
            </button>
          </div>
        </div>
      </div>

      {/* Controls: Category Pills + Active Skill Badge + Optional Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => captureAndSetCategory(cat.label)}
                className={cn(
                  "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-medium border transition",
                  active
                    ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-black/[0.1] dark:border-white/[0.1] hover:border-zinc-400 dark:hover:border-zinc-600"
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "font-mono tabular-nums text-[10px]",
                    active
                      ? "text-zinc-300 dark:text-zinc-600"
                      : "text-zinc-400 dark:text-zinc-500"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}

          {activeSkill && (
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition"
            >
              <span>Stack: {getSkillLabel(activeSkill)}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {showSearch && (
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, category, or stack..."
              aria-label="Search projects"
              className="w-full h-10 pl-9 pr-8 rounded-full bg-white dark:bg-zinc-900 border border-black/[0.1] dark:border-white/[0.1] focus:border-indigo-500 focus:outline-none text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-2xl border border-dashed border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900/50 px-6">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setActiveSkill(null);
              setSearch("");
            }}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === "index" ? (
        /* Desktop Index View with quickTo velocity-tilted floating preview */
        <div
          ref={indexListRef}
          className="hidden md:block relative border-t border-black/[0.1] dark:border-white/[0.1]"
          onMouseMove={handleIndexMove}
          onMouseLeave={() => setHoveredProject(null)}
        >
          {filtered.map((project, idx) => {
            const specs =
              Array.isArray(project.specs) && project.specs.length > 0
                ? project.specs
                : VERIFIED_PROJECT_SPECS[project.id];
            return (
              <Link
                key={project.id}
                data-index-row
                href={`/projects/${project.id}`}
                onMouseEnter={(e) => {
                  lastMouseX.current = e.clientX;
                  setHoveredProject(project);
                  previewXTo.current?.(e.clientX + 26);
                  previewYTo.current?.(Math.max(24, e.clientY - 102));
                }}
                className="group grid grid-cols-12 items-center gap-4 py-6 px-3 border-b border-black/[0.1] dark:border-white/[0.1] hover:bg-white dark:hover:bg-zinc-900/80 transition-colors will-change-transform"
              >
                <span className="col-span-1 font-mono tabular-nums text-xs text-zinc-600 dark:text-zinc-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="col-span-6 font-display font-semibold text-xl tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:translate-x-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-all truncate">
                  {project.title}
                </span>
                <span className="col-span-3 text-xs font-medium text-zinc-600 dark:text-zinc-400 truncate">
                  {lens === "specs" && specs ? specs[0] : project.category}
                </span>
                <span className="col-span-2 flex items-center justify-end gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  Case Study
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}

          {/* Single GPU-composited floating preview (zero React mousemove rerenders) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              pointerEvents: "none",
              opacity: hoveredProject ? 1 : 0,
              scale: hoveredProject ? 1 : 0.92,
              transition: "opacity 160ms ease, scale 160ms ease",
            }}
            className="z-50 w-72 aspect-[16/10] rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-zinc-100 dark:bg-zinc-900 shadow-2xl will-change-transform"
          >
            {hoveredProject && (
              <ProjectCoverImage
                src={getProjectCover(hoveredProject)}
                alt={hoveredProject.title}
                sizes="288px"
                className="object-cover"
              />
            )}
          </div>
        </div>
      ) : null}

      {/* Grid View (Default on Desktop + Always on Mobile) */}
      <div
        ref={gridRef}
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 gap-6",
          viewMode === "index" ? "md:hidden" : ""
        )}
      >
        {filtered.map((project, idx) => {
          const cover = getProjectCover(project);
          const skills = (project.skills ?? []).slice(0, 4);
          const extra = Math.max((project.skills?.length ?? 0) - skills.length, 0);
          const specs =
            Array.isArray(project.specs) && project.specs.length > 0
              ? project.specs
              : VERIFIED_PROJECT_SPECS[project.id] ?? [];

          return (
            <SpotlightCard
              key={project.id}
              data-work-card
              className="flex flex-col bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/40 dark:hover:border-indigo-400/40 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_-20px_rgba(9,9,11,0.16)] transition-all duration-300"
            >
              <article className="flex flex-col flex-1 relative z-20">
                <Link
                  href={`/projects/${project.id}`}
                  className="relative block aspect-[16/10] bg-zinc-100 dark:bg-zinc-800 overflow-hidden border-b border-black/[0.06] dark:border-white/[0.07]"
                >
                  <ProjectCoverImage
                    src={cover}
                    alt={project.title}
                    sizes="(max-width: 768px) 100vw, 524px"
                    className="object-cover group-hover/spot:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="font-mono tabular-nums text-[10px] font-medium px-2 py-1 rounded-md bg-white/95 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 border border-black/10 dark:border-white/10 shadow-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-white/95 dark:bg-zinc-950/90 text-indigo-700 dark:text-indigo-300 border border-black/10 dark:border-white/10 shadow-sm">
                      {project.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <Link href={`/projects/${project.id}`}>
                    <h3 className="font-display font-semibold text-lg sm:text-xl tracking-tight text-zinc-950 dark:text-zinc-50 group-hover/spot:text-indigo-600 dark:group-hover/spot:text-indigo-400 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                  </Link>

                  {lens === "specs" && specs.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {specs.map((sp) => (
                        <span
                          key={sp}
                          className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  )}

                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {skills.map((sk) => (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => {
                            setActiveCategory("All");
                            setActiveSkill(sk);
                          }}
                          title={`Filter projects using ${getSkillLabel(sk)}`}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 text-zinc-700 dark:text-zinc-300 border border-black/[0.05] dark:border-white/[0.06] transition"
                        >
                          {getSkillLabel(sk)}
                        </button>
                      ))}
                      {extra > 0 && (
                        <span className="font-mono text-[11px] px-1.5 py-0.5 text-zinc-500 dark:text-zinc-400">
                          +{extra}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] dark:border-white/[0.07]">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      Case Study
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/spot:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <div className="flex items-center gap-3">
                      {project.isPublicRepo && project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                        >
                          <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
                          GitHub
                        </a>
                      ) : (
                        <span
                          title="Private repository"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 dark:text-zinc-500"
                        >
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          Private
                        </span>
                      )}
                      {project.live && project.live !== "#" && !project.live.includes("github.com") && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition"
                        >
                          Live Demo
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          );
        })}
      </div>

      {showViewAll && projects.length > (maxItems ?? projects.length) && (
        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white dark:bg-zinc-900 border border-black/[0.12] dark:border-white/[0.12] hover:border-indigo-500 text-sm font-semibold text-zinc-900 dark:text-zinc-100 transition shadow-sm"
          >
            View All {projects.length} Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
