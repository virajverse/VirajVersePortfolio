import React from "react";
import { ArrowDown } from "lucide-react";
import type { ArchitectureLayer } from "./types";
import { cn } from "@/lib/utils";

const ACCENT_STYLES: Record<NonNullable<ArchitectureLayer["accent"]>, string> = {
  indigo:
    "bg-indigo-50/80 dark:bg-indigo-500/10 border-indigo-200/80 dark:border-indigo-500/30 text-indigo-800 dark:text-indigo-200",
  emerald:
    "bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200",
  amber:
    "bg-amber-50/80 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-500/30 text-amber-900 dark:text-amber-200",
  zinc: "bg-zinc-100/90 dark:bg-zinc-800/80 border-zinc-300/70 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200",
};

const LABEL_COLORS: Record<NonNullable<ArchitectureLayer["accent"]>, string> = {
  indigo: "text-indigo-700 dark:text-indigo-300",
  emerald: "text-emerald-700 dark:text-emerald-300",
  amber: "text-amber-800 dark:text-amber-300",
  zinc: "text-zinc-700 dark:text-zinc-300",
};

export default function ArchitectureDiagram({
  title,
  layers,
}: {
  title: string;
  layers: ArchitectureLayer[];
}) {
  if (!layers || layers.length === 0) return null;

  return (
    <div
      role="img"
      aria-label={`System architecture diagram for ${title}`}
      className="mt-5 p-4 sm:p-5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-950 border border-black/[0.08] dark:border-white/[0.09] overflow-x-auto"
    >
      <div className="flex items-center justify-between gap-2 mb-4 pb-2.5 border-b border-black/[0.06] dark:border-white/[0.07]">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          System Architecture Flow
        </span>
        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
          {layers.length} Layers
        </span>
      </div>

      <div className="space-y-2 min-w-[280px]">
        {layers.map((layer, idx) => {
          const accent = layer.accent ?? "zinc";
          return (
            <React.Fragment key={layer.label}>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-center">
                <div className="sm:col-span-3">
                  <span
                    className={cn(
                      "font-mono text-[11px] font-semibold uppercase tracking-[0.06em]",
                      LABEL_COLORS[accent]
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")} · {layer.label}
                  </span>
                </div>
                <div className="sm:col-span-9 flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className={cn(
                        "flex-1 min-w-[130px] text-center px-3 py-2 rounded-lg border text-xs font-medium leading-snug shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
                        ACCENT_STYLES[accent]
                      )}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              {idx < layers.length - 1 && (
                <div className="flex justify-center sm:pl-[25%] py-0.5" aria-hidden="true">
                  <ArrowDown className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-600" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
