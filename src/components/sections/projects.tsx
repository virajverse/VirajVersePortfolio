"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import staticProjects, { Project } from "@/data/projects";
import { resolveSkills } from "@/data/skill-map";
import { cn } from "@/lib/utils";

const FILTER_TABS = [
  "All",
  "AI & Agents",
  "Full-Stack SaaS",
  "Cloud & Infra",
  "3D & Computer Vision",
];

function matchFilter(projectCategory: string, activeFilter: string): boolean {
  if (activeFilter === "All") return true;
  const cat = (projectCategory || "").toLowerCase();
  if (activeFilter === "AI & Agents") {
    return cat.includes("ai") || cat.includes("agent") || cat.includes("scraper");
  }
  if (activeFilter === "Full-Stack SaaS") {
    return cat.includes("saas") || cat.includes("cms") || cat.includes("marketplace") || cat.includes("edtech");
  }
  if (activeFilter === "Cloud & Infra") {
    return cat.includes("cloud") || cat.includes("infra") || cat.includes("telemetry") || cat.includes("devops");
  }
  if (activeFilter === "3D & Computer Vision") {
    return cat.includes("3d") || cat.includes("vision") || cat.includes("cv") || cat.includes("webgl");
  }
  return projectCategory === activeFilter;
}

const ImageCarousel = ({ images }: { images: string[] }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir < 0 ? "100%" : "-100%", opacity: 0 }),
  };

  const paginate = React.useCallback(
    (newDir: number) => {
      setDirection(newDir);
      setIndex((prev) => (prev + newDir + images.length) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => paginate(1), 4000);
    return () => clearInterval(timer);
  }, [images.length, paginate]);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950/80 group">
      <AnimatePresence initial={false} custom={direction}>
        {brokenImages[index] ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-violet-950/80 via-zinc-900 to-black text-zinc-400 text-xs font-mono">
            Preview image unavailable before sync
          </div>
        ) : (
          <motion.img
            key={index}
            src={images[index]}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            onError={() => setBrokenImages((prev) => ({ ...prev, [index]: true }))}
            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
            className="absolute inset-0 w-full h-full object-cover select-none"
          />
        )}
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-zinc-700 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition duration-200 z-10"
            onClick={() => paginate(-1)}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-zinc-700 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition duration-200 z-10"
            onClick={() => paginate(1)}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === index ? "bg-white w-6" : "bg-white/40 hover:bg-white/60 w-2"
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
  );
};

function buildProject(p: any): Project {
  const coverImage = p.imageSrc || "/assets/projects-screenshots/mockups/dashboard.png";
  const finalScreenshots =
    Array.isArray(p.screenshots) && p.screenshots.length > 0 ? p.screenshots : [coverImage];

  return {
    id: p.id,
    order: p.order,
    category: p.category,
    impact: p.impact ?? p.highlights?.[0]?.heading ?? p.category,
    title: p.title,
    description: p.description,
    src: coverImage,
    screenshots: finalScreenshots,
    live: p.live,
    github: p.github,
    highlights: p.highlights ?? [],
    skills: { frontend: resolveSkills(p.skills ?? []), backend: [] },
    get content() {
      return (
        <div>
          <p className="font-mono text-sm leading-relaxed mb-4 text-zinc-700 dark:text-zinc-300">
            {p.description}
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-black dark:bg-white text-white dark:text-black text-xs px-4 py-2 rounded-lg font-semibold hover:opacity-85 transition"
            >
              <span>Visit Project</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs px-4 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Repository</span>
              </a>
            )}
          </div>

          {finalScreenshots.length > 0 && (
            <div className="my-6">
              <h3 className="font-semibold text-sm mb-3 text-zinc-700 dark:text-neutral-200">
                Live Screenshots & Visual Assets
              </h3>
              <ImageCarousel images={finalScreenshots} />
            </div>
          )}

          {(p.highlights ?? []).map((s: any) => (
            <div key={s.heading}>
              <h3 className="font-semibold text-base mt-6 mb-2 text-zinc-900 dark:text-white">
                {s.heading}
              </h3>
              <ul className="list-disc ml-5 space-y-1.5">
                {s.points.map((pt: string, i: number) => (
                  <li key={i} className="font-mono text-xs md:text-sm text-zinc-600 dark:text-zinc-300">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    },
  };
}

const ProjectsSection = () => {
  const [projects, setProjects] = useState<Project[]>(staticProjects);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data: any[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data.map(buildProject));
        }
      })
      .catch(() => {
        /* keep static flagship fallback */
      });
  }, []);

  const filtered = useMemo(
    () => projects.filter((p) => matchFilter(p.category, activeFilter)),
    [projects, activeFilter]
  );

  return (
    <section
      id="projects"
      className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-32"
    >
      <div className="text-center mb-10">
        <Link href="#projects">
          <h2
            className={cn(
              "bg-clip-text text-4xl md:text-6xl font-extrabold text-transparent select-none",
              "bg-gradient-to-b from-black/85 to-black/50",
              "dark:bg-gradient-to-b dark:from-white/95 dark:to-white/40"
            )}
          >
            Flagship Projects
          </h2>
        </Link>
        <p className="mt-3 text-sm md:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          {projects.length} production systems across autonomous AI agents, multi-tenant SaaS, link telemetry, and 3D computer vision.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {FILTER_TABS.map((tab) => {
          const count = projects.filter((p) => matchFilter(p.category, tab)).length;
          const active = activeFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold transition-all border flex items-center gap-1.5",
                active
                  ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-950 dark:border-white shadow-sm"
                  : "bg-white/70 text-zinc-700 border-zinc-200 hover:border-zinc-400 dark:bg-zinc-900/70 dark:text-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-600"
              )}
            >
              <span>{tab}</span>
              <span className="opacity-65 font-mono text-[11px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Responsive Flagship Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCardModal key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

const ProjectCardModal = ({ project }: { project: Project }) => {
  const [imageError, setImageError] = useState(false);
  const topSkills = project.skills.frontend.slice(0, 4);
  const extraSkillCount = Math.max(0, project.skills.frontend.length - 4);

  return (
    <Modal>
      <ModalTrigger className="w-full h-full p-0 text-left bg-transparent">
        <article className="h-full flex flex-col rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md hover:border-violet-500/60 transition-all duration-300 group shadow-sm hover:shadow-xl">
          {/* 16:9 Cover Visual */}
          <div className="relative w-full aspect-video bg-zinc-900 overflow-hidden">
            {!imageError && project.src ? (
              <img
                src={project.src}
                alt={project.title}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-violet-950 via-zinc-900 to-black flex items-center justify-center">
                <span className="text-xl font-bold text-violet-300 font-mono">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
              </div>
            )}

            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-full border border-white/15">
                {project.category}
              </span>
            </div>

            {project.impact && (
              <div className="absolute bottom-2.5 left-3 right-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono bg-emerald-950/85 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg max-w-full truncate">
                  <Sparkles className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{project.impact}</span>
                </span>
              </div>
            )}
          </div>

          {/* Card Details */}
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-1">
                {project.title}
              </h3>
              <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                {topSkills.map((sk) => (
                  <span
                    key={sk.title}
                    title={sk.title}
                    className="inline-flex items-center gap-1 text-[10px] font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded-md"
                  >
                    <span className="text-xs flex items-center">{sk.icon}</span>
                    <span>{sk.title}</span>
                  </span>
                ))}
                {extraSkillCount > 0 && (
                  <span className="text-[10px] font-mono text-zinc-500">
                    +{extraSkillCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 flex-shrink-0">
                Case Study →
              </span>
            </div>
          </div>
        </article>
      </ModalTrigger>

      <ModalBody className="md:max-w-4xl md:max-h-[90vh]">
        <ModalContent>
          <ProjectContents project={project} />
        </ModalContent>
        <ModalFooter className="gap-4">
          <Link href={project.live} target="_blank" rel="noopener noreferrer">
            <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-4 py-1.5 rounded-md font-medium">
              Open Live / Demo ↗
            </button>
          </Link>
        </ModalFooter>
      </ModalBody>
    </Modal>
  );
};

const ProjectContents = ({ project }: { project: Project }) => (
  <>
    <div className="text-center mb-6">
      <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-violet-500 mb-1">
        {project.category} {project.impact ? `· ${project.impact}` : ""}
      </span>
      <h4 className="text-lg md:text-2xl text-neutral-800 dark:text-neutral-100 font-bold">
        {project.title}
      </h4>
    </div>
    <div className="flex flex-col items-center justify-center mb-6">
      <p className="text-xs font-mono uppercase tracking-wider mb-2 text-neutral-500">
        Technology Stack
      </p>
      {project.skills.frontend?.length > 0 && <FloatingDock items={project.skills.frontend} />}
    </div>
    {project.content}
  </>
);

export default ProjectsSection;
