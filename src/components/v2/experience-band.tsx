"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Building2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";
import SpotlightCard from "./motion/spotlight-card";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TaliyoMonogram = () => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className="w-6 h-6"
  >
    <path
      d="M7 10.5H29M18 10.5V27.5M14.5 14V25.5L18 28L21.5 25.5V14"
      stroke="#7C6BB2"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ROLES = [
  {
    org: "Taliyo Technologies",
    role: "Lead Full Stack Developer · Full-time",
    tag: "6-App SaaS Ecosystem",
    icon: "taliyo" as const,
    summary:
      "Lead engineering across the Taliyo ecosystem: agency storefront, operations admin, digital store, store admin, centralized SSO, and accounts dashboard, plus internal AI automation tools.",
    highlights: [
      "Cross-app Supabase Auth SSO, MFA aal2 guards, and Upstash Redis",
      "Multi-provider LLM pooling across NVIDIA NIM, Groq, OpenAI, Gemini, and OpenRouter",
    ],
  },
  {
    org: "Jupsoft Systems",
    role: "Full-Stack & AI Systems Engineer",
    tag: "Production Platforms",
    icon: "jupsoft" as const,
    summary:
      "Built and shipped multi-tenant SaaS products including Blogary CMS, Shortly link telemetry, EzyAdmission EdTech marketplace, PopWave AI newsroom, and LeadHunt AI CRM.",
    highlights: [
      "NestJS, Next.js, FastAPI, Prisma, PostgreSQL, Redis, and MongoDB",
      "AWS S3, SES, CloudWatch, Docker, Nginx, PM2, and GitHub Actions CI/CD",
    ],
  },
];

export default function ExperienceBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            ease: "power3.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.batch("[data-exp-card]", {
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
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16"
    >
      <div
        ref={lineRef}
        className="h-px w-full bg-black/[0.08] dark:bg-white/[0.08] mb-12"
      />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
            Experience
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
            Where I Work
          </h2>
        </div>

        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition w-fit"
        >
          Read Full Story
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROLES.map((item) => (
          <SpotlightCard
            key={item.org}
            data-exp-card
            className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] flex flex-col"
          >
            <div className="relative z-20 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-4 mb-5">
                {item.icon === "taliyo" ? (
                  <div className="w-11 h-11 rounded-xl bg-[#18181B] border border-white/10 flex items-center justify-center shrink-0">
                    <TaliyoMonogram />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-zinc-900 dark:text-zinc-100 shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                )}
                <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50">
                {item.org}
              </h3>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                {item.role}
              </p>

              <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {item.summary}
              </p>

              <ul className="mt-auto pt-5 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
