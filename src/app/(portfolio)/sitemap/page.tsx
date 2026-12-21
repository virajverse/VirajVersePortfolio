import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileCode2 } from "lucide-react";
import { config } from "@/data/config";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete directory of pages and engineering case studies on VirajVerse Portfolio.",
  alternates: { canonical: "/sitemap" },
};

type SitemapRow = {
  path: string;
  label: string;
  type: "Core Page" | "Case Study";
  priority: string;
  freq: string;
  updated: string;
};

export default async function HtmlSitemapPage() {
  const today = new Date().toISOString().slice(0, 10);
  const coreRows: SitemapRow[] = [
    { path: "/", label: "Home", type: "Core Page", priority: "1.0", freq: "Weekly", updated: today },
    { path: "/projects", label: "All Projects", type: "Core Page", priority: "0.9", freq: "Weekly", updated: today },
    { path: "/resume", label: "Resume & CV", type: "Core Page", priority: "0.9", freq: "Monthly", updated: today },
    { path: "/about", label: "About & Experience", type: "Core Page", priority: "0.8", freq: "Monthly", updated: today },
    { path: "/contact", label: "Contact", type: "Core Page", priority: "0.7", freq: "Monthly", updated: today },
  ];

  let projectRows: SitemapRow[] = [];
  try {
    const { data } = await supabaseAdmin
      .from("projects")
      .select("id, title, createdAt")
      .order("order", { ascending: true });

    projectRows = (data ?? [])
      .filter((p) => Boolean(p?.id))
      .map((p) => ({
        path: `/projects/${p.id}`,
        label: p.title || p.id,
        type: "Case Study",
        priority: "0.8",
        freq: "Monthly",
        updated: p.createdAt ? new Date(p.createdAt).toISOString().slice(0, 10) : today,
      }));
  } catch {
    projectRows = [];
  }

  const allRows = [...coreRows, ...projectRows];

  return (
    <main className="bg-[var(--canvas)] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3.5">
            <img
              src="/icon-192.png"
              alt="VirajVerse"
              className="w-11 h-11 rounded-xl border border-black/[0.08] dark:border-white/[0.1] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
                  Sitemap
                </h1>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                  Live Index
                </span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                Every core page and published engineering case study.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-zinc-900 hover:border-indigo-500/50 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition"
            >
              <FileCode2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Raw XML
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Portfolio
            </Link>
          </div>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] p-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-zinc-500">
              Total URLs
            </p>
            <p className="font-display font-bold text-3xl text-indigo-600 dark:text-indigo-400 mt-1 tabular-nums">
              {allRows.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] p-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-zinc-500">
              Core Pages
            </p>
            <p className="font-display font-bold text-3xl text-zinc-950 dark:text-zinc-50 mt-1 tabular-nums">
              {coreRows.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] p-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-zinc-500">
              Case Studies
            </p>
            <p className="font-display font-bold text-3xl text-zinc-950 dark:text-zinc-50 mt-1 tabular-nums">
              {projectRows.length}
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-black/[0.07] dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-[0.07em] text-zinc-500">
                  <th className="py-3 px-4 sm:px-5">Page &amp; URL</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Frequency</th>
                  <th className="py-3 px-4 sm:px-5">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                {allRows.map((row) => {
                  const pct = Math.round(Number(row.priority) * 100);
                  const fullUrl = `${config.site}${row.path === "/" ? "" : row.path}`;
                  return (
                    <tr
                      key={row.path}
                      className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-4 sm:px-5">
                        <Link
                          href={row.path}
                          className="group inline-flex flex-col gap-0.5"
                        >
                          <span className="font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 inline-flex items-center gap-1 transition">
                            {row.label}
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                          </span>
                          <span className="text-xs font-mono text-zinc-500 break-all">
                            {fullUrl}
                          </span>
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={
                            row.type === "Core Page"
                              ? "inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30"
                              : "inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30"
                          }
                        >
                          {row.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          <div className="w-12 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          {row.priority}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                        {row.freq}
                      </td>
                      <td className="py-3.5 px-4 sm:px-5 font-mono text-xs text-zinc-500 whitespace-nowrap">
                        {row.updated}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-5 text-xs text-zinc-500 flex flex-wrap justify-between gap-2 px-1">
          <span>Works in every browser without extensions or XSLT.</span>
          <span className="font-mono">Google Search Console URL: {config.site}/sitemap.xml</span>
        </p>
      </div>
    </main>
  );
}
