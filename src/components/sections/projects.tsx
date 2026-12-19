"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import { PinContainer } from "../ui/3d-pin";
import Link from "next/link";
import { Project } from "@/data/projects";
import { resolveSkills } from "@/data/skill-map";
import { cn } from "@/lib/utils";

// ─── Image Slideshow / Carousel Component ────────────────────
const ImageCarousel = ({
  images,
  title,
}: {
  images: string[];
  title: string;
}) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const paginate = React.useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setIndex((prevIndex) => {
        let nextIndex = prevIndex + newDirection;
        if (nextIndex < 0) nextIndex = images.length - 1;
        if (nextIndex >= images.length) nextIndex = 0;
        return nextIndex;
      });
    },
    [images.length]
  );

  useEffect(() => {
    if (images.length <= 1 || paused || lightboxOpen) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length, paused, lightboxOpen, paginate]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950/80 group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence initial={false} custom={direction}>
          {brokenImages[index] ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-950/60 via-zinc-900 to-black text-zinc-400 text-xs font-mono">
              Preview image unavailable
            </div>
          ) : (
            <motion.img
              key={index}
              src={images[index]}
              alt={`${title} screenshot ${index + 1}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              onClick={() => setLightboxOpen(true)}
              onError={() =>
                setBrokenImages((prev) => ({ ...prev, [index]: true }))
              }
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0 w-full h-full object-cover select-none cursor-zoom-in"
            />
          )}
        </AnimatePresence>

        {/* Top counter & expand */}
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          {images.length > 1 && (
            <span className="px-2 py-1 rounded-md bg-black/65 backdrop-blur-sm text-[11px] font-mono tabular-nums text-white border border-white/10">
              {index + 1} / {images.length}
            </span>
          )}
          {!brokenImages[index] && (
            <button
              type="button"
              aria-label="Open fullscreen image preview"
              onClick={() => setLightboxOpen(true)}
              className="w-8 h-8 rounded-md bg-black/65 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-black/85 transition"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-white opacity-85 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition duration-200 backdrop-blur-sm z-10"
              onClick={() => paginate(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-white opacity-85 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition duration-200 backdrop-blur-sm z-10"
              onClick={() => paginate(1)}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === index
                      ? "bg-white w-6"
                      : "bg-white/40 w-2 hover:bg-white/70"
                  }`}
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {lightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              aria-label="Close fullscreen preview"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={images[index]}
              alt={`${title} fullscreen preview ${index + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </>
  );
};

// ─── Convert raw DB/JSON project -> Project shape ────────────
function buildProject(p: any): Project {
  const isDefaultImage = !p.imageSrc || p.imageSrc.includes("default.png");
  const coverImage = isDefaultImage ? "/assets/me.jpg" : p.imageSrc;
  const finalScreenshots: string[] =
    Array.isArray(p.screenshots) && p.screenshots.length > 0
      ? p.screenshots
      : coverImage
        ? [coverImage]
        : [];

  return {
    id: p.id,
    order: p.order,
    category: p.category,
    impact: p.impact,
    title: p.title,
    description: p.description,
    src: coverImage,
    screenshots: finalScreenshots,
    live: p.live,
    github: p.github,
    highlights: p.highlights,
    skills: { frontend: resolveSkills(p.skills ?? []), backend: [] },
    get content() {
      return (
        <div>
          <p className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-zinc-300 mb-5 max-w-[68ch] mx-auto text-center">
            {p.description}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Link
              href={`/3d/projects/${p.id}`}
              className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-zinc-100 text-sm px-4 py-2 rounded-lg font-medium hover:bg-slate-100 dark:hover:bg-zinc-800 transition"
            >
              Full Case Study
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-zinc-700 text-sm px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition"
              >
                GitHub
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {finalScreenshots.length > 0 && (
            <div className="my-6">
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-3 text-slate-500 dark:text-zinc-400">
                Screenshots &amp; UI
              </h3>
              <ImageCarousel images={finalScreenshots} title={p.title} />
            </div>
          )}

          <div className="space-y-4 mt-6">
            {(p.highlights ?? []).map((s: any) => (
              <div
                key={s.heading}
                className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50"
              >
                <h3 className="font-semibold text-base text-slate-900 dark:text-zinc-100 mb-2">
                  {s.heading}
                </h3>
                <ul className="list-disc ml-5 space-y-1.5">
                  {(s.points ?? []).map((pt: string, i: number) => (
                    <li
                      key={i}
                      className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    },
  };
}

// ─── Main Section (Original Horizontal Pinned Scroll + 3D PinContainer) ─
const ProjectsSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const loadProjects = React.useCallback(() => {
    setLoading(true);
    setError(false);
    fetch("/api/projects")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load projects");
        return r.json();
      })
      .then((data: any[]) => {
        if (Array.isArray(data)) {
          setProjects(data.map(buildProject));
        } else {
          setProjects([]);
        }
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useEffect(() => {
    if (!filteredProjects || filteredProjects.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const cards = cardsRef.current;
        const section = sectionRef.current;
        const title = titleRef.current;
        if (!cards || !section || !title) return;

        const maxShift = Math.max(cards.scrollWidth - window.innerWidth + 120, 0);
        if (maxShift === 0) return;

        const totalScrollDistance = Math.max(maxShift + 200, 400);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${totalScrollDistance}`,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          cards,
          {
            x: () => -Math.max(cards.scrollWidth - window.innerWidth + 120, 0),
            ease: "none",
          },
          0
        );

        tl.to(
          title,
          {
            x: () => Math.min(window.innerWidth * 0.25, 220),
            ease: "none",
          },
          0
        );
      });
    });

    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      ctx.revert();
      clearTimeout(t);
    };
  }, [filteredProjects]);

  const renderFilters = () =>
    categories.length > 2 ? (
      <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition",
              activeCategory === cat
                ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-black dark:border-white"
                : "bg-white/70 dark:bg-zinc-900/70 text-slate-700 dark:text-zinc-300 border-slate-300 dark:border-zinc-700 hover:border-slate-500 dark:hover:border-zinc-500"
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    ) : null;

  return (
    <>
      {/* Mobile Layout (Responsive grid with 3D PinContainer) */}
      <section
        id="projects"
        className="lg:hidden max-w-7xl mx-auto min-h-screen pb-24 px-4 md:px-8 overflow-x-hidden"
      >
        <div className="pt-20 mb-10 text-center">
          <Link href={"#projects"}>
            <h2
              className={cn(
                "bg-clip-text text-4xl font-display text-center text-transparent md:text-6xl",
                "bg-gradient-to-b from-black/80 to-black/50",
                "dark:bg-gradient-to-b dark:from-white/90 dark:to-white/30"
              )}
            >
              Projects
            </h2>
          </Link>
          {!loading && !error && renderFilters()}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-full max-w-[360px] h-[240px] rounded-xl bg-slate-200 dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 px-4 rounded-xl border border-slate-300 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70">
            <p className="text-sm text-slate-600 dark:text-zinc-400 mb-4">
              Could not load projects right now.
            </p>
            <button
              type="button"
              onClick={loadProjects}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
            >
              Retry
            </button>
          </div>
        ) : filteredProjects.length === 0 ? (
          <p className="text-center text-sm text-slate-500 dark:text-zinc-400 py-12">
            No projects found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
            {filteredProjects.map((project) => (
              <Modall key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* Desktop Layout (Original horizontal scroll pinned section with 3D PinContainer) */}
      <section
        ref={sectionRef}
        id="projects-desktop"
        className="hidden lg:block relative w-full h-[300vh] bg-transparent overflow-hidden"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
          <div ref={titleRef} className="absolute top-20 left-20 z-10 max-w-2xl">
            <div className="flex items-end gap-4">
              <Link href={"#projects-desktop"}>
                <h2
                  className={cn(
                    "bg-clip-text text-7xl font-display text-transparent select-none leading-none",
                    "bg-gradient-to-b from-black/80 to-black/50",
                    "dark:bg-gradient-to-b dark:from-white/90 dark:to-white/25"
                  )}
                >
                  Projects
                </h2>
              </Link>
              <Link
                href="/3d/projects"
                className="mb-2 text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white underline underline-offset-4 transition"
              >
                View all ({projects.length}) →
              </Link>
            </div>
            {!loading && !error && renderFilters()}
          </div>

          <div className="w-full flex items-center justify-start mt-28">
            {loading ? (
              <div className="flex gap-12 px-[12vw]">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-[360px] h-[240px] rounded-xl bg-slate-200 dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 animate-pulse"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="mx-auto text-center p-8 rounded-xl border border-zinc-800 bg-zinc-950/70">
                <p className="text-sm text-zinc-400 mb-3">
                  Could not load projects right now.
                </p>
                <button
                  type="button"
                  onClick={loadProjects}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div
                ref={cardsRef}
                className="flex gap-14 px-[12vw] flex-row items-center flex-nowrap"
              >
                {filteredProjects.map((project) => (
                  <div key={project.id} className="flex-shrink-0 w-[400px]">
                    <Modall project={project} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

// ─── Modal Card ───────────────────────────────────────────────
const Modall = ({ project }: { project: Project }) => {
  const [imageError, setImageError] = useState(false);
  const isDefaultImage = !project.src || project.src.includes("default.png");

  const cleanLiveUrl =
    project.live && project.live !== "#"
      ? project.live.replace("https://", "").replace("www.", "").split("/")[0]
      : "view details";

  return (
    <div className="flex items-center justify-center w-full max-w-[400px] h-[300px] md:h-[320px]">
      <Modal>
        <ModalTrigger className="bg-transparent flex justify-center w-full h-full relative z-10 px-0">
          <PinContainer
            title={cleanLiveUrl}
            href={project.live && project.live !== "#" ? project.live : `/3d/projects/${project.id}`}
            containerClassName="w-full h-full flex items-center justify-center"
          >
            <div className="relative w-[min(340px,82vw)] h-[220px] rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-900 flex-shrink-0">
              {!isDefaultImage && !imageError ? (
                <img
                  className="absolute w-full h-full top-0 left-0 hover:scale-[1.05] transition-all object-cover"
                  src={project.src}
                  alt={project.title}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-zinc-900/60 to-black flex items-center justify-center border-b border-zinc-800/50">
                  <div className="text-center flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-lg select-none">
                      {project.title.slice(0, 2).toUpperCase()}
                    </div>
                  </div>
                </div>
              )}
              <div className="absolute w-full h-1/2 bottom-0 left-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
                <div className="flex flex-col h-full items-start justify-end p-4">
                  <div className="text-sm text-left text-white font-semibold truncate w-full">
                    {project.title}
                  </div>
                  <div className="text-[10px] bg-white text-black rounded px-1.5 py-0.5 mt-1 font-medium">
                    {project.category}
                  </div>
                </div>
              </div>
            </div>
          </PinContainer>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[90vh]">
          <ModalContent>
            <ProjectContents project={project} />
          </ModalContent>
          <ModalFooter className="gap-3">
            <Link
              href={`/3d/projects/${project.id}`}
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-md border border-slate-300 dark:border-zinc-700 text-sm text-slate-800 dark:text-zinc-100 hover:bg-slate-200 dark:hover:bg-zinc-800 transition"
            >
              Case Study
            </Link>
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-black text-white dark:bg-white dark:text-black text-sm px-4 py-1.5 rounded-md font-medium hover:opacity-85 transition"
              >
                Visit Live
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <>
      <h4 className="text-lg md:text-2xl text-slate-900 dark:text-neutral-100 font-bold text-center mb-6 px-6">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        <div className="flex flex-col-reverse justify-center items-center gap-2 mb-6 w-full">
          <p className="text-xs uppercase tracking-wider mt-1 text-slate-500 dark:text-neutral-500">
            Tech Stack
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
      </div>
      {project.content}
    </>
  );
};

export default ProjectsSection;
