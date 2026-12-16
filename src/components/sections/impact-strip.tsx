"use client";

import React from "react";
import { Cpu, Layers, ShieldCheck, Server } from "lucide-react";

const METRICS = [
  {
    value: "10 Systems",
    label: "Flagship Production Stack",
    sub: "AI Agents, EdTech, CMS, Links & News",
    icon: Layers,
  },
  {
    value: "7-App Monorepo",
    label: "Multi-Subdomain & SSO",
    sub: "PostgreSQL RLS + Cross-Domain Auth",
    icon: Server,
  },
  {
    value: "27+ LLM Routing",
    label: "Nemotron & RAG Pipelines",
    sub: "Intent Scoping, Failover & Humanizers",
    icon: Cpu,
  },
  {
    value: "500 MB Survival",
    label: "Hardened VPS Engineering",
    sub: "Nginx, PM2, Redis & SSRF Guardrails",
    icon: ShieldCheck,
  },
];

export default function ImpactStrip() {
  return (
    <section
      aria-label="Production Engineering Impact"
      className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-16"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.value}
              className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md p-5 flex items-start gap-3.5 shadow-sm hover:border-violet-500/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-600 dark:text-violet-400 flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 mt-0.5">
                  {item.label}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                  {item.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
