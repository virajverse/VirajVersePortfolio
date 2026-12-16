"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import staticProjects from "@/data/projects.json";
import { ExternalLink, Github, Sparkles } from "lucide-react";

function Page() {
  const [projects, setProjects] = useState<any[]>(staticProjects);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProjects(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="container mx-auto px-4 md:px-12 xl:px-24 text-zinc-900 dark:text-zinc-200 min-h-screen pb-24">
      <div className="pt-28 pb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Flagship Systems Archive
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
          {projects.length} production software systems, AI agents, and SaaS platforms.
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                filter === cat
                  ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white"
                  : "border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-zinc-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-24">
          <div className="w-8 h-8 border-2 border-zinc-600 border-t-white rounded-full animate-spin" />
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((project) => (
            <li
              key={project.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="aspect-video bg-zinc-900 relative overflow-hidden">
                  <img
                    src={project.imageSrc || "/assets/me.jpg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/assets/me.jpg";
                    }}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      {project.category}
                    </span>
                    {project.impact && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                        <Sparkles className="w-3 h-3" />
                        {project.impact}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold">{project.title}</h2>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                  >
                    <span>Visit</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Page;
