"use client";

import React from "react";
import { ArrowUpRight, Box } from "lucide-react";

/**
 * Shown strictly on desktop and tablet viewports (>= 768px / md:).
 * Hidden on mobile so smaller devices stay lightweight and uncluttered.
 * Uses a standard <a> navigation because /3d uses an isolated root layout.
 */
export default function PortfolioVersionSwitcher() {
  return (
    <a
      href="/3d"
      aria-label="Switch to interactive 3D version of portfolio"
      className="hidden md:inline-flex fixed bottom-5 left-5 z-30 items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-full bg-white/92 dark:bg-zinc-900/92 backdrop-blur-md border border-black/[0.09] dark:border-white/[0.12] shadow-[0_8px_28px_rgba(15,23,42,0.10)] hover:border-indigo-500/60 hover:-translate-y-0.5 transition-all group"
    >
      <span className="w-8 h-8 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 dark:group-hover:text-white transition-colors">
        <Box className="w-3.5 h-3.5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
          Want another view?
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
          Open 3D Resume
          <ArrowUpRight className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
        </span>
      </span>
    </a>
  );
}
