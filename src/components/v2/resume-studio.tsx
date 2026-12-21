"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Columns2,
  Download,
  ExternalLink,
  FileCheck2,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";
import { openResumeDownloadModal } from "./resume-download-modal";

type ViewMode = "fancy" | "ats" | "compare";

type ResumeVariant = {
  key: "fancy" | "ats";
  label: string;
  badge: string;
  filename: string;
  url: string;
  preview: string;
  width: number;
  height: number;
  pages: string;
  size: string;
  formatNote: string;
  bestFor: string;
};

export default function ResumeStudio() {
  const [view, setView] = useState<ViewMode>("fancy");
  const [zoomed, setZoomed] = useState<ResumeVariant | null>(null);

  const variants: Record<"fancy" | "ats", ResumeVariant> = {
    fancy: {
      key: "fancy",
      ...config.resumeFiles.fancy,
      badge: "Designed",
      width: 1200,
      height: 1697,
      formatNote: "Two-column visual layout",
    },
    ats: {
      key: "ats",
      ...config.resumeFiles.ats,
      badge: "ATS-Friendly",
      width: 1200,
      height: 1600,
      formatNote: "Selectable plain text PDF",
    },
  };

  useEffect(() => {
    if (!zoomed) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  const visibleList: ResumeVariant[] =
    view === "compare" ? [variants.fancy, variants.ats] : [variants[view]];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white mb-6 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Portfolio
      </Link>

      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
            Resume &amp; CV
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-zinc-50">
            Two formats, one engineering story.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[60ch] leading-relaxed">
            Preview the framed designed resume for direct outreach or switch to the clean ATS-friendly CV built for job portals and automated parsers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openResumeDownloadModal}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition shadow-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download PDF
          </button>
          <a
            href={variants.ats.url}
            download={variants.ats.filename}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-500/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold transition"
          >
            <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
            ATS PDF
          </a>
          <a
            href={variants.fancy.url}
            download={variants.fancy.filename}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 hover:border-indigo-500/60 text-indigo-800 dark:text-indigo-300 text-xs font-semibold transition"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Fancy PDF
          </a>
        </div>
      </header>

      {/* Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div
          role="tablist"
          aria-label="Resume view mode"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.1] shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "fancy"}
            onClick={() => setView("fancy")}
            className={cn(
              "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition",
              view === "fancy"
                ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Fancy (1 Page)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "ats"}
            onClick={() => setView("ats")}
            className={cn(
              "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition",
              view === "ats"
                ? "bg-emerald-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            )}
          >
            <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
            ATS-Friendly (2 Pages)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "compare"}
            onClick={() => setView("compare")}
            className={cn(
              "hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition",
              view === "compare"
                ? "bg-indigo-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            )}
          >
            <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
            Side by Side
          </button>
        </div>

        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          Click any frame to zoom full size
        </span>
      </div>

      {/* Framed Preview Stage */}
      <div
        className={cn(
          "grid gap-8",
          view === "compare" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 max-w-3xl mx-auto"
        )}
      >
        {visibleList.map((item) => {
          const isAts = item.key === "ats";
          return (
            <figure
              key={item.key}
              className="rounded-3xl bg-gradient-to-b from-zinc-100 via-zinc-100/80 to-zinc-200/70 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 border border-black/[0.08] dark:border-white/[0.1] p-3.5 sm:p-6 shadow-[0_24px_60px_-28px_rgba(9,9,11,0.22)]"
            >
              {/* Frame Top Chrome */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/[0.07] dark:border-white/[0.08]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                    {item.filename}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
                      isAts
                        ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30"
                        : "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30"
                    )}
                  >
                    {item.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomed(item)}
                    aria-label={`Zoom ${item.label}`}
                    className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-800 border border-black/[0.08] dark:border-white/[0.1] hover:border-indigo-500/60 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inner Matte Paper Frame */}
              <button
                type="button"
                onClick={() => setZoomed(item)}
                aria-label={`Open full preview of ${item.label}`}
                className="group relative block w-full rounded-2xl overflow-hidden bg-white p-1.5 sm:p-2 border border-black/[0.09] shadow-[0_14px_38px_-14px_rgba(15,23,42,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <div className="relative w-full overflow-hidden rounded-xl bg-zinc-50">
                  <Image
                    src={item.preview}
                    alt={`${item.label} full page preview`}
                    width={item.width}
                    height={item.height}
                    priority={item.key === "fancy"}
                    sizes={view === "compare" ? "(max-width: 768px) 92vw, 520px" : "(max-width: 768px) 92vw, 720px"}
                    className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
              </button>

              {/* Frame Caption & Actions */}
              <figcaption className="mt-4 pt-3 border-t border-black/[0.07] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-zinc-950 dark:text-zinc-50">
                    {item.label}{" "}
                    <span className="font-mono font-normal text-xs text-zinc-500 dark:text-zinc-400">
                      · {item.pages} · {item.size}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                    {item.formatNote} · {item.bestFor}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-white dark:bg-zinc-800 border border-black/[0.1] dark:border-white/[0.12] hover:border-indigo-500/60 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition"
                  >
                    Open PDF
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={item.url}
                    download={item.filename}
                    className={cn(
                      "inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl text-white text-xs font-semibold transition",
                      isAts
                        ? "bg-emerald-600 hover:bg-emerald-700"
                        : "bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:text-zinc-950 dark:hover:text-white"
                    )}
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download
                  </a>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Format Guide */}
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] p-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1.5">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            When to download ATS-Friendly CV
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Use this 2-page selectable text PDF when applying on Workday, Greenhouse, Lever, LinkedIn Easy Apply, or Naukri where automated parsers read single-column text cleanly.
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] p-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-1.5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            When to download Fancy Resume
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Use this 1-page visual layout when sending directly to founders, hiring managers, recruiters over email, or LinkedIn DMs for a quick high-signal scan.
          </p>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomed.label} zoomed preview`}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-[95] bg-zinc-950/88 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto flex flex-col items-center"
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between gap-3 mb-4 sticky top-0 z-10 bg-zinc-900/90 border border-white/10 rounded-2xl px-4 py-2.5 text-white backdrop-blur-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-display font-semibold text-sm truncate">{zoomed.label}</p>
              <p className="text-[11px] font-mono text-zinc-400 truncate">
                {zoomed.filename} · {zoomed.pages} · {zoomed.size}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={zoomed.url}
                download={zoomed.filename}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close zoomed preview"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="w-full max-w-4xl rounded-2xl overflow-hidden bg-white shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={zoomed.preview}
              alt={`${zoomed.label} zoomed view`}
              width={zoomed.width}
              height={zoomed.height}
              sizes="(max-width: 1024px) 96vw, 896px"
              className="w-full h-auto block rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
