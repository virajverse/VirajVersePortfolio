import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Wrench,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SKILL_MAP } from "@/data/skill-map";
import { config } from "@/data/config";
import { loadProjectBySlug } from "@/lib/public-projects";
import ProjectGallery from "@/components/v2/project-gallery";
import ArchitectureDiagram from "@/components/v2/architecture-diagram";
import SpectraMetricAudit from "@/components/v2/spectra-metric-audit";
import PageTransition from "@/components/v2/motion/page-transition";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await loadProjectBySlug(params.slug);
  if (!res)
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  const image =
    res.project.imageSrc && !res.project.imageSrc.includes("default.png")
      ? res.project.imageSrc
      : "/assets/seo/og-image.png";
  return {
    title: `${res.project.title} — Case Study`,
    description: res.project.description,
    alternates: { canonical: `/projects/${res.project.id}` },
    openGraph: {
      type: "article",
      title: `${res.project.title} | ${config.author}`,
      description: res.project.description,
      url: `${config.site}/projects/${res.project.id}`,
      images: [
        { url: image, width: 1200, height: 630, alt: res.project.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${res.project.title} | ${config.author}`,
      description: res.project.description,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const result = await loadProjectBySlug(params.slug);
  if (!result) notFound();

  const { project, prev, next, index, total } = result;
  const cover =
    project.imageSrc && !project.imageSrc.includes("default.png")
      ? project.imageSrc
      : null;
  const screenshots: string[] =
    Array.isArray(project.screenshots) && project.screenshots.length > 0
      ? project.screenshots
      : cover
        ? [cover]
        : [];
  const skills: string[] = Array.isArray(project.skills) ? project.skills : [];
  const hasLive = Boolean(project.live && project.live !== "#");
  const hasGithub = Boolean(project.isPublicRepo && project.github);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: project.category,
        operatingSystem: "Web",
        url: `${config.site}/projects/${project.id}`,
        author: { "@type": "Person", name: config.author, url: config.site },
        image: cover ?? `${config.site}/assets/seo/og-image.png`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: config.site },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${config.site}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${config.site}/projects/${project.id}`,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="bg-[var(--canvas)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTransition>
        <article className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
          {/* Breadcrumb */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white mb-8 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          {/* Hero Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono tabular-nums text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {String(index).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30">
                {project.category}
              </span>
              {project.timeline && (
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.08]">
                  {project.timeline}
                </span>
              )}
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-zinc-50 max-w-[28ch]">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-[70ch]">
              {project.description}
            </p>

            {/* Primary Actions: Live Demo + GitHub + Contact */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {hasLive && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition"
                >
                  {project.live.includes("github.com")
                    ? "View Repository / Docs"
                    : "Visit Live Demo"}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {hasGithub ? (
                <a
                  href={project.github!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.12] dark:border-white/[0.12] hover:border-indigo-500/60 text-zinc-900 dark:text-zinc-100 text-sm font-semibold transition"
                >
                  <FaGithub className="w-4 h-4" aria-hidden="true" />
                  GitHub Source
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] text-zinc-600 dark:text-zinc-400 text-xs font-mono">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Private Repository
                </span>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.12] dark:border-white/[0.12] hover:border-zinc-400 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition"
              >
                Discuss This Architecture
              </Link>
            </div>
          </header>

          {/* Interactive Screenshot Gallery */}
          {screenshots.length > 0 && (
            <section className="mb-14" aria-label={`${project.title} screenshots`}>
              <ProjectGallery images={screenshots} title={project.title} />
            </section>
          )}

          {/* Verified Key Results Strip (Quick Recruiter Scan) */}
          {project.results && project.results.length > 0 && (
            <section
              aria-label="Measurable results summary"
              className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {project.results.map((res) => (
                <div
                  key={res.label}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]"
                >
                  <p className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-indigo-700 dark:text-indigo-400">
                    {res.value}
                  </p>
                  <p className="font-display font-semibold text-sm text-zinc-950 dark:text-zinc-50 mt-1">
                    {res.label}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    {res.detail}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Content Grid: 6-Section MNC Case Study + Sticky Meta Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              {/* 01. Problem Statement */}
              {project.problemStatement && (
                <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                    01 · Problem Statement
                  </p>
                  <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-3">
                    What needed to be solved
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.problemStatement}
                  </p>
                </section>
              )}

              {/* 02. Architecture / System Design */}
              {(project.architectureSummary ||
                (project.architectureLayers &&
                  project.architectureLayers.length > 0)) && (
                <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                    02 · Architecture &amp; System Design
                  </p>
                  <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-3">
                    How the system fits together
                  </h2>
                  {project.architectureSummary && (
                    <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {project.architectureSummary}
                    </p>
                  )}
                  {project.architectureLayers &&
                    project.architectureLayers.length > 0 && (
                      <ArchitectureDiagram
                        title={project.title}
                        layers={project.architectureLayers}
                      />
                    )}
                </section>
              )}

              {/* SpectraBrowser 134 vs 46 Metric Audit Table */}
              {project.showSpectraMetricAudit && <SpectraMetricAudit />}

              {/* 03. Technology Stack */}
              {project.techStackGroups && project.techStackGroups.length > 0 && (
                <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                    03 · Technology Stack
                  </p>
                  <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-4">
                    Production tools &amp; frameworks
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.techStackGroups.map((tg) => (
                      <div
                        key={tg.group}
                        className="p-4 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/60 border border-black/[0.06] dark:border-white/[0.08]"
                      >
                        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-600 dark:text-zinc-300 mb-2">
                          {tg.group}
                        </h3>
                        <ul className="space-y-1 text-xs sm:text-[13px] text-zinc-800 dark:text-zinc-200">
                          {tg.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className="w-1 h-1 rounded-full bg-indigo-500 mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 04. Individual Contribution */}
              {project.individualContribution &&
                project.individualContribution.length > 0 && (
                  <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                      04 · Individual Contribution
                    </p>
                    <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-3">
                      What I personally designed &amp; shipped
                    </h2>
                    <ul className="space-y-2.5">
                      {project.individualContribution.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

              {/* 05. Engineering Challenges & Solutions */}
              {project.challengesAndSolutions &&
                project.challengesAndSolutions.length > 0 && (
                  <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                      05 · Engineering Challenges &amp; Solutions
                    </p>
                    <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-4">
                      Real-world constraints &amp; trade-offs
                    </h2>
                    <div className="space-y-3.5">
                      {project.challengesAndSolutions.map((cs, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-black/[0.07] dark:border-white/[0.08]"
                        >
                          <p className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-100 flex items-start gap-2">
                            <Wrench
                              className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mt-1 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Challenge: {cs.challenge}</span>
                          </p>
                          <p className="mt-2 pl-5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Solution:
                            </span>{" "}
                            {cs.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 06. Results & Measurable Performance */}
              {project.results && project.results.length > 0 && (
                <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                    06 · Results &amp; Performance
                  </p>
                  <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-4">
                    Key outcomes
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.results.map((r) => (
                      <div
                        key={r.label}
                        className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-500/25"
                      >
                        <p className="font-mono font-bold text-xl text-emerald-800 dark:text-emerald-300">
                          {r.value}
                        </p>
                        <p className="font-display font-semibold text-xs text-zinc-950 dark:text-zinc-100 mt-1">
                          {r.label}
                        </p>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                          {r.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Optional Legacy DB Highlights */}
              {Array.isArray(project.highlights) &&
                project.highlights.length > 0 &&
                project.highlights.map((h) => (
                  <section
                    key={h.heading}
                    className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]"
                  >
                    <h3 className="font-display font-semibold text-lg text-zinc-950 dark:text-zinc-50 mb-3">
                      {h.heading}
                    </h3>
                    <ul className="space-y-2.5">
                      {(h.points ?? []).map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
            </div>

            {/* Sticky Sidebar Metadata */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-4">
                  Project Snapshot
                </h2>
                <dl className="space-y-3 text-sm">
                  {project.role && (
                    <div className="pb-3 border-b border-black/[0.06] dark:border-white/[0.07]">
                      <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                        Role
                      </dt>
                      <dd className="font-medium text-zinc-950 dark:text-zinc-100">
                        {project.role}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.07]">
                    <dt className="text-zinc-500 dark:text-zinc-400">
                      Category
                    </dt>
                    <dd className="font-medium text-zinc-950 dark:text-zinc-100 text-right">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.07]">
                    <dt className="text-zinc-500 dark:text-zinc-400">
                      Source Code
                    </dt>
                    <dd className="font-mono text-xs font-medium text-zinc-950 dark:text-zinc-100">
                      {hasGithub ? "Public" : "Private"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500 dark:text-zinc-400">
                      Screenshots
                    </dt>
                    <dd className="font-mono tabular-nums font-medium text-zinc-950 dark:text-zinc-100">
                      {screenshots.length}
                    </dd>
                  </div>
                </dl>

                {skills.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.07]">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
                      Core Technologies
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((key) => {
                        const chip = SKILL_MAP[key];
                        return (
                          <span
                            key={key}
                            className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-[#FAFAFA] dark:bg-zinc-800 border border-black/[0.08] dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200"
                          >
                            <span
                              aria-hidden="true"
                              className="w-3.5 h-3.5 flex items-center justify-center opacity-80 [&>svg]:w-3.5 [&>svg]:h-3.5"
                            >
                              {chip?.icon}
                            </span>
                            <span>{chip?.title ?? key}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {/* Previous / Next Case Study */}
          {(prev || next) && (
            <nav
              aria-label="Adjacent projects"
              className="mt-16 pt-8 border-t border-black/[0.08] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prev ? (
                <Link
                  href={`/projects/${prev.id}`}
                  className="group p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous
                  </span>
                  <p className="font-display font-semibold text-base text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                    {prev.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={`/projects/${next.id}`}
                  className="group p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition sm:text-right"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 mb-1.5">
                    Next
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-display font-semibold text-base text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                    {next.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </article>
      </PageTransition>
    </main>
  );
}
