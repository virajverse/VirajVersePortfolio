"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SectionMeta, useSectionSpy } from "@/hooks/v2/use-section-spy";

const HOME_SECTIONS: SectionMeta[] = [
  { id: "hero", label: "INTRO", index: "01" },
  { id: "work", label: "WORK", index: "02" },
  { id: "stack", label: "STACK", index: "03" },
  { id: "experience", label: "EXP", index: "04" },
  { id: "contact", label: "CONTACT", index: "05" },
];

export default function SectionIndicator() {
  const pathname = usePathname();
  const activeId = useSectionSpy(HOME_SECTIONS);

  if (pathname !== "/") return null;
  const current = HOME_SECTIONS.find((s) => s.id === activeId) ?? HOME_SECTIONS[0];

  return (
    <div
      aria-hidden="true"
      className="hidden xl:flex fixed bottom-5 right-5 z-30 items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] shadow-sm text-[10px] font-mono tabular-nums text-zinc-600 dark:text-zinc-400 pointer-events-none"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
      <span className="font-semibold text-zinc-950 dark:text-zinc-100">
        {current.index}
      </span>
      <span>/</span>
      <span>{current.label}</span>
    </div>
  );
}
