import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FEATURED_REPOS } from "@/data/profile";
import { config } from "@/data/config";

export default function FeaturedRepos() {
  return (
    <section
      id="repositories"
      aria-labelledby="featured-repos-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-black/[0.07] dark:border-white/[0.08]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
            Open Source &amp; Code
          </p>
          <h2
            id="featured-repos-heading"
            className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50"
          >
            Best GitHub Repositories
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
            Direct links to production-oriented public codebases. Client/employer repositories under NDA are marked clearly on each case study.
          </p>
        </div>

        <a
          href={config.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition w-fit shrink-0"
        >
          <FaGithub className="w-4 h-4" aria-hidden="true" />
          View All on GitHub
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FEATURED_REPOS.map((repo) => (
          <article
            key={repo.fullSlug}
            className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/45 transition flex flex-col"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-sm text-zinc-950 dark:text-zinc-50 hover:text-indigo-600 dark:hover:text-indigo-400 transition break-all"
              >
                {repo.name}
              </a>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30 shrink-0">
                {repo.category}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
              {repo.description}
            </p>

            <div className="mt-4 pt-3.5 border-t border-black/[0.06] dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {repo.stack}
              </span>
              <div className="flex items-center gap-3 text-xs font-semibold">
                {repo.caseStudySlug && (
                  <Link
                    href={`/projects/${repo.caseStudySlug}`}
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Case Study
                  </Link>
                )}
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
                  Repo
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
