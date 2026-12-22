import React from "react";
import { Info } from "lucide-react";
import { SPECTRA_TOOL_AUDIT } from "@/data/profile";

export default function SpectraMetricAudit() {
  return (
    <section
      id="metric-audit"
      aria-labelledby="metric-audit-heading"
      className="p-6 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-500/30"
    >
      <div className="flex items-start gap-2.5 mb-3">
        <Info
          className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-1 shrink-0"
          aria-hidden="true"
        />
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-700 dark:text-indigo-300">
            Metric Verification · 134 vs 46 Tools Explained
          </p>
          <h3
            id="metric-audit-heading"
            className="font-display font-semibold text-lg text-zinc-950 dark:text-zinc-50 mt-0.5"
          >
            MCP Tool Count Evolution (Git-Verified)
          </h3>
        </div>
      </div>

      <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
        {SPECTRA_TOOL_AUDIT.summary}
      </p>

      <div className="overflow-x-auto rounded-xl border border-indigo-200/70 dark:border-indigo-500/25 bg-white dark:bg-zinc-900">
        <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
          <thead>
            <tr className="border-b border-black/[0.08] dark:border-white/[0.08] bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-300 font-mono text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-3.5 font-semibold">Period</th>
              <th className="py-2.5 px-3.5 font-semibold">Component / Release</th>
              <th className="py-2.5 px-3.5 font-semibold">Count</th>
              <th className="py-2.5 px-3.5 font-semibold">What Changed</th>
            </tr>
          </thead>
          <tbody>
            {SPECTRA_TOOL_AUDIT.versions.map((row) => {
              const isCombined = row.date === "Combined";
              return (
                <tr
                  key={`${row.date}-${row.component}`}
                  className={
                    isCombined
                      ? "bg-indigo-50/70 dark:bg-indigo-500/15 font-medium"
                      : "border-b border-black/[0.06] dark:border-white/[0.06] last:border-b-0"
                  }
                >
                  <td className="py-2.5 px-3.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-2.5 px-3.5 text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                    {row.component}
                  </td>
                  <td className="py-2.5 px-3.5 font-mono font-semibold text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                    {row.count}
                  </td>
                  <td className="py-2.5 px-3.5 text-zinc-600 dark:text-zinc-300 text-xs leading-relaxed">
                    {row.note}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
