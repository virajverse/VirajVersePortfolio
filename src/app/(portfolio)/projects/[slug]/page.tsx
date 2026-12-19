import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";
import { SKILL_MAP } from "@/data/skill-map";
import { config } from "@/data/config";
import ProjectGallery from "@/components/v2/project-gallery";
import PageTransition from "@/components/v2/motion/page-transition";
import { ProjectHighlight } from "@/components/v2/types";

export const dynamic = "force-dynamic";

async function getProjectWithNeighbors(slug: string) {
  const { data: all } = await supabaseAdmin
    .from("projects")
    .select("*")
    .order("order", { ascending: true });

  const list = all ?? [];
  const idx = list.findIndex((p) => p.id === slug);
  if (idx === -1) return null;

  return {
    project: list[idx],
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
    index: idx + 1,
    total: list.length,
  };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getProjectWithNeighbors(params.slug);
  if (!res) return { title: "Project Not Found", robots: { index: false, follow: false } };
  const image =
    res.project.imageSrc && !res.project.imageSrc.includes("default.png")
      ? res.project.imageSrc
      : "/assets/seo/og-image.png";
  return {
    title: res.project.title,
    description: res.project.description,
    alternates: { canonical: `/projects/${res.project.id}` },
    openGraph: {
      type: "article",
      title: `${res.project.title} | ${config.author}`,
      description: res.project.description,
      url: `${config.site}/projects/${res.project.id}`,
      images: [{ url: image, width: 1200, height: 630, alt: res.project.title }],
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
  const result = await getProjectWithNeighbors(params.slug);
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
  const highlights: ProjectHighlight[] = Array.isArray(project.highlights)
    ? project.highlights
    : [];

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
          { "@type": "ListItem", position: 2, name: "Projects", item: `${config.site}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${config.site}/projects/${project.id}` },
        ],
      },
    ],
  };

  return (
    <main className="bg-[var(--canvas)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTransition>
        <article className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
        {/* Breadcrumb */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white mb-8 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to All Projects
        </Link>

        {/* Hero Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="font-mono tabular-nums text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30">
              {project.category}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-zinc-50 max-w-[26ch]">
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-[68ch]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition"
              >
                Visit Live Product
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.12] dark:border-white/[0.12] hover:border-zinc-400 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition"
            >
              Discuss a Similar Build
            </Link>
          </div>
        </header>

        {/* Interactive Gallery */}
        {screenshots.length > 0 && (
          <section className="mb-14">
            <ProjectGallery images={screenshots} title={project.title} />
          </section>
        )}

        {/* Content Grid: Highlights + Sticky Meta Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Architecture & Case Study Sections */}
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display font-bold text-2xl tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
              Architecture &amp; Engineering Highlights
            </h2>

            {highlights.map((h) => (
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
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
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
                <div className="flex justify-between gap-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.07]">
                  <dt className="text-zinc-500 dark:text-zinc-400">Category</dt>
                  <dd className="font-medium text-zinc-950 dark:text-zinc-100 text-right">
                    {project.category}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.07]">
                  <dt className="text-zinc-500 dark:text-zinc-400">Screenshots</dt>
                  <dd className="font-mono tabular-nums font-medium text-zinc-950 dark:text-zinc-100">
                    {screenshots.length}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400">Verified Stack</dt>
                  <dd className="font-mono tabular-nums font-medium text-zinc-950 dark:text-zinc-100">
                    {skills.length} tags
                  </dd>
                </div>
              </dl>

              {skills.length > 0 && (
                <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.07]">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((key) => {
                      const chip = SKILL_MAP[key];
                      return (
                        <span
                          key={key}
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-[#FAFAFA] dark:bg-zinc-800 border border-black/[0.08] dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200"
                        >
                          <span className="w-3.5 h-3.5 flex items-center justify-center opacity-80 [&>svg]:w-3.5 [&>svg]:h-3.5">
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
                  <ArrowLeft className="w-3.5 h-3.5" />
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
                  <ArrowRight className="w-3.5 h-3.5" />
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
