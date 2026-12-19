"use client";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getSkillLabel } from "@/data/skill-map";
import { cn } from "@/lib/utils";
import Classic3DSubpageShell from "@/components/v2/classic-3d-subpage-shell";

type ProjectItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  live: string;
  imageSrc?: string;
  screenshots?: string[];
  skills?: string[];
};

export default function Classic3DProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const loadProjects = React.useCallback(() => {
    setLoading(true);
    setError(false);
    fetch("/api/projects")
      .then((r) => {
        if (!r.ok) throw new Error("Failed");
        return r.json();
      })
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects]
  );

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [projects, activeCategory]
  );

  return (
    <Classic3DSubpageShell>
      <div className="container mx-auto px-4 md:px-10 xl:px-20 text-slate-800 dark:text-zinc-200 pt-28 pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-display text-slate-900 dark:text-zinc-100">
              Projects
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Production AI systems, multi-tenant SaaS platforms, and engineering case studies.
            </p>
          </div>

          {!loading && categories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium border transition",
                    activeCategory === cat
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-black dark:border-white"
                      : "bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-zinc-300 border-slate-300 dark:border-slate-700 hover:border-slate-500"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-[340px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-200/70 dark:bg-slate-900/60 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/70">
            <p className="text-sm text-slate-600 dark:text-zinc-400 mb-4">
              Unable to load projects right now.
            </p>
            <button
              type="button"
              onClick={loadProjects}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center py-20 text-sm text-slate-500 dark:text-zinc-400">
            No projects match this filter.
          </p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const cover =
                project.imageSrc && !project.imageSrc.includes("default.png")
                  ? project.imageSrc
                  : project.screenshots?.[0] || "/assets/logo.png";
              const topSkills = (project.skills ?? []).slice(0, 4);
              const remaining = Math.max((project.skills?.length ?? 0) - topSkills.length, 0);

              return (
                <li
                  key={project.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md overflow-hidden hover:border-indigo-500/50 transition"
                >
                  <Link href={`/3d/projects/${project.id}`} className="block relative aspect-video bg-slate-900 overflow-hidden">
                    <img
                      src={cover}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/assets/logo.png";
                      }}
                    />
                  </Link>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
                      {project.category}
                    </div>
                    <Link href={`/3d/projects/${project.id}`}>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-zinc-100 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                        {project.title}
                      </h2>
                    </Link>
                    <p className="mt-2 text-xs text-slate-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {topSkills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {topSkills.map((sk) => (
                          <span
                            key={sk}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-zinc-300"
                          >
                            {getSkillLabel(sk)}
                          </span>
                        ))}
                        {remaining > 0 && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-500 dark:text-zinc-500">
                            +{remaining}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800/70">
                      <Link
                        href={`/3d/projects/${project.id}`}
                        className="text-xs font-semibold text-slate-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      >
                        Case Study →
                      </Link>
                      {project.live && project.live !== "#" && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition"
                        >
                          Visit
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Classic3DSubpageShell>
  );
}
