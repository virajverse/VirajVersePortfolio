import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";
import { getSkillLabel } from "@/data/skill-map";
import { config } from "@/data/config";
import Classic3DSubpageShell from "@/components/v2/classic-3d-subpage-shell";

export const dynamic = "force-dynamic";

type Highlight = { heading: string; points: string[] };

async function getProject(slug: string) {
  const { data, error } = await supabaseAdmin
    .from("projects")
    .select("*")
    .eq("id", slug)
    .single();
  if (error || !data) return null;
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) {
    return { title: `Project Not Found | ${config.author}` };
  }
  return {
    title: `${project.title} | ${config.author}`,
    description: project.description,
    robots: { index: false, follow: true },
  };
}

export default async function Classic3DProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProject(params.slug);
  if (!project) notFound();

  const cover =
    project.imageSrc && !project.imageSrc.includes("default.png")
      ? project.imageSrc
      : null;
  const screenshots: string[] = Array.isArray(project.screenshots)
    ? project.screenshots
    : cover
      ? [cover]
      : [];
  const skills: string[] = Array.isArray(project.skills) ? project.skills : [];
  const highlights: Highlight[] = Array.isArray(project.highlights)
    ? project.highlights
    : [];

  return (
    <Classic3DSubpageShell>
      <article className="min-h-screen pt-28 pb-24 px-4 max-w-5xl mx-auto">
        <Link
          href="/3d/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <header className="mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 mb-4">
            {project.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-display tracking-tight text-slate-900 dark:text-zinc-100 leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-[68ch]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-black text-sm font-semibold hover:opacity-85 transition"
              >
                Visit Live Product
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <Link
              href="/3d/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-zinc-200 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 transition"
            >
              Discuss a Similar Build
            </Link>
          </div>
        </header>

        {skills.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
              Technology Stack ({skills.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((key) => (
                <span
                  key={key}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-zinc-200"
                >
                  {getSkillLabel(key)}
                </span>
              ))}
            </div>
          </section>
        )}

        {screenshots.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-4">
              Product Visuals ({screenshots.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {screenshots.map((src, idx) => (
                <a
                  key={`${src}-${idx}`}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    idx === 0
                      ? "md:col-span-2 block rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950"
                      : "block rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950"
                  }
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-[1.02] transition duration-300"
                  />
                </a>
              ))}
            </div>
          </section>
        )}

        {highlights.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-display text-slate-900 dark:text-zinc-100">
              Architecture &amp; Key Highlights
            </h2>
            <div className="grid grid-cols-1 gap-5">
              {highlights.map((h) => (
                <div
                  key={h.heading}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/75 backdrop-blur-md"
                >
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-zinc-100 mb-3">
                    {h.heading}
                  </h3>
                  <ul className="list-disc ml-5 space-y-2">
                    {(h.points ?? []).map((pt, i) => (
                      <li
                        key={i}
                        className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-zinc-300"
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </Classic3DSubpageShell>
  );
}
