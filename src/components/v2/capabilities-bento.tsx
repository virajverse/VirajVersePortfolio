"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Cloud, Code2, Database } from "lucide-react";
import { SKILL_MAP } from "@/data/skill-map";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";
import SpotlightCard from "./motion/spotlight-card";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const GROUPS = [
  {
    id: "ai",
    title: "AI, Agents & MCP",
    subtitle: "Multi-provider LLM routing, MCP tool servers, OCR, and computer vision.",
    icon: Bot,
    keys: ["mcp", "openai", "nvidia", "gemini", "groq", "ollama", "onnx", "mediapipe"],
  },
  {
    id: "fullstack",
    title: "Full-Stack & APIs",
    subtitle: "High-throughput web apps, typed REST services, and mobile clients.",
    icon: Code2,
    keys: ["next", "react", "ts", "python", "fastapi", "nestjs", "node", "express"],
  },
  {
    id: "data",
    title: "Data & Architecture",
    subtitle: "Multi-tenant Row-Level Security, caching buses, and local-first storage.",
    icon: Database,
    keys: ["postgres", "supabase", "redis", "upstash", "mongo", "sqlite", "prisma", "sqlalchemy"],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & QA",
    subtitle: "Production Linux deployments, CI/CD, observability, and test suites.",
    icon: Cloud,
    keys: ["aws", "awsS3", "awsSes", "docker", "nginx", "pm2", "vercel", "githubActions"],
  },
];

export default function CapabilitiesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-cap-card]", {
        once: true,
        start: "top 86%",
        onEnter: (els) => {
          gsap.fromTo(
            els,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  const filterBySkill = (key: string) => {
    window.dispatchEvent(new CustomEvent("vv:filter-skill", { detail: key }));
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="border-y border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-zinc-950/60 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
            Core Capabilities
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
            Production Stack
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Every tool below is used in a shipped codebase listed on this site. Click any chip to filter matching projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <SpotlightCard
                key={group.id}
                data-cap-card
                className="p-6 bg-[#FAFAFA] dark:bg-zinc-900 border border-black/[0.07] dark:border-white/[0.09] hover:border-indigo-500/35 transition-colors"
              >
                <div className="relative z-20">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-zinc-950 dark:text-zinc-50">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {group.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.keys.map((key) => {
                      const chip = SKILL_MAP[key];
                      const label = chip?.title ?? key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => filterBySkill(key)}
                          title={`Show projects built with ${label}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800/90 border border-black/[0.08] dark:border-white/[0.08] hover:border-indigo-500/60 hover:text-indigo-700 dark:hover:text-indigo-300 text-zinc-800 dark:text-zinc-200 transition"
                        >
                          <span className="w-3.5 h-3.5 flex items-center justify-center opacity-80 [&>svg]:w-3.5 [&>svg]:h-3.5">
                            {chip?.icon}
                          </span>
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
