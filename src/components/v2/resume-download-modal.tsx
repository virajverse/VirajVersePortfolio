"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Sparkles,
  X,
} from "lucide-react";
import { config } from "@/data/config";

export const OPEN_RESUME_MODAL_EVENT = "vv:open-resume-modal";

export function openResumeDownloadModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_RESUME_MODAL_EVENT));
  }
}

export default function ResumeDownloadModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_RESUME_MODAL_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_RESUME_MODAL_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const { ats, fancy } = config.resumeFiles;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-950 border border-black/[0.08] dark:border-white/[0.12] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
              Choose PDF Format
            </p>
            <h2
              id="resume-modal-title"
              className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-zinc-950 dark:text-zinc-50 mt-0.5"
            >
              Download Resume
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Pick the version that fits where you are sharing it.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close download modal"
            className="w-9 h-9 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 shrink-0 transition"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Option 1: ATS-Friendly CV */}
          <div className="flex flex-col rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-[#FAFAFA] dark:bg-zinc-900/70 p-4 hover:border-emerald-500/50 transition">
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-white border border-black/[0.08] shadow-sm mb-3.5">
              <Image
                src={ats.preview}
                alt="ATS-Friendly CV preview"
                fill
                sizes="(max-width: 640px) 90vw, 280px"
                className="object-cover object-top"
              />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-600 text-white shadow-sm">
                <FileCheck2 className="w-3 h-3" aria-hidden="true" />
                ATS-Friendly
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-zinc-50">
                {ats.label}
              </h3>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {ats.pages} · {ats.size}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed flex-1">
              {ats.bestFor}
            </p>

            <div className="mt-4 flex gap-2">
              <a
                href={ats.url}
                download={ats.filename}
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download ATS PDF
              </a>
              <a
                href={ats.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ATS PDF in new tab"
                className="w-10 h-10 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-zinc-900 hover:border-emerald-500/60 flex items-center justify-center text-zinc-700 dark:text-zinc-200 transition shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Option 2: Fancy / Designed Resume */}
          <div className="flex flex-col rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-[#FAFAFA] dark:bg-zinc-900/70 p-4 hover:border-indigo-500/50 transition">
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-950 border border-black/[0.08] shadow-sm mb-3.5">
              <Image
                src={fancy.preview}
                alt="Fancy designed resume preview"
                fill
                sizes="(max-width: 640px) 90vw, 280px"
                className="object-cover object-top"
              />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-600 text-white shadow-sm">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Designed
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-zinc-50">
                {fancy.label}
              </h3>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {fancy.pages} · {fancy.size}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed flex-1">
              {fancy.bestFor}
            </p>

            <div className="mt-4 flex gap-2">
              <a
                href={fancy.url}
                download={fancy.filename}
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download Fancy PDF
              </a>
              <a
                href={fancy.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Fancy PDF in new tab"
                className="w-10 h-10 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-zinc-900 hover:border-indigo-500/60 flex items-center justify-center text-zinc-700 dark:text-zinc-200 transition shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-900/50 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Both files are ready to share directly as PDFs.
          </span>
          <Link
            href="/resume"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Inspect full framed previews
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
