"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail, Search } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";
import { useLocalClock } from "@/hooks/v2/use-local-clock";
import { useCopyToClipboard } from "@/hooks/v2/use-copy-to-clipboard";
import { useScrambleText } from "@/hooks/v2/use-scramble-text";
import { useMotionUI } from "./motion/motion-provider";
import Magnetic from "./motion/magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type HeroProps = {
  projectCount: number;
};

export default function Hero({ projectCount }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stat0Ref = useRef<HTMLSpanElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);
  const { introDone, togglePalette } = useMotionUI();
  const reduced = useReducedMotion();
  const istTime = useLocalClock("Asia/Kolkata");
  const { copied, copy } = useCopyToClipboard();
  const { display: badgeText, trigger: triggerBadge } = useScrambleText(
    "Open to AI Systems & Full-Stack Roles",
    introDone,
    420
  );

  const count = projectCount || 10;

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      if (introDone) {
        // Masked headline lines slide up
        gsap.fromTo(
          "[data-hero-line]",
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power4.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          "[data-hero-fade]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );

        if (cardRef.current) {
          gsap.fromTo(
            cardRef.current,
            { scale: 0.96, y: 20, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: 0.14,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        // Direct-DOM tabular counter animation (zero React re-renders)
        const counters = [
          { el: stat0Ref.current, end: count, suffix: "" },
          { el: stat1Ref.current, end: 134, suffix: "" },
          { el: stat2Ref.current, end: 425, suffix: "" },
        ];
        counters.forEach(({ el, end, suffix }, i) => {
          if (!el) return;
          const proxy = { n: 0 };
          gsap.to(proxy, {
            n: end,
            duration: 0.75,
            delay: 0.18 + i * 0.06,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(proxy.n)}${suffix}`;
            },
          });
        });
      }

      // Subtle desktop-only scroll parallax on right identity card
      mm.add("(min-width: 1024px)", () => {
        if (!cardRef.current || !sectionRef.current) return;
        gsap.to(cardRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, reduced, count]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 bg-editorial-dots [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_80%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 md:pt-24 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-8">
            <button
              type="button"
              data-hero-fade
              onMouseEnter={triggerBadge}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.1] shadow-[0_1px_2px_rgba(0,0,0,0.03)] mb-6 text-left"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300">
                {badgeText}
              </span>
            </button>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.4rem] tracking-[-0.035em] leading-[1.03] text-zinc-950 dark:text-zinc-50">
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  Viraj Srivastav
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-4 text-lg sm:text-2xl font-medium tracking-[-0.015em] text-zinc-700 dark:text-zinc-300 max-w-[38ch] leading-snug"
            >
              Full-Stack &amp; AI Systems Engineer shipping{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                multi-tenant SaaS, MCP agents,
              </span>{" "}
              and production web platforms.
            </p>

            <p
              data-hero-fade
              className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[60ch] leading-relaxed"
            >
              Full Stack Developer at{" "}
              <a
                href="https://jupsoft.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-900 dark:text-zinc-100 font-semibold underline decoration-indigo-500/50 underline-offset-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Jupsoft Systems
              </a>{" "}
              (Full-time, Sep 2026–Present) and Lead Full-Stack Developer at{" "}
              <a
                href="https://taliyotechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-900 dark:text-zinc-100 font-semibold underline decoration-indigo-500/50 underline-offset-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Taliyo Technologies
              </a>{" "}
              (Part-time, May 2025–Present). Working across PostgreSQL RLS, APIs, LLM routing, and React/Next.js UI.
            </p>

            {/* Primary Actions */}
            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition shadow-sm"
                >
                  Explore Work
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/resume"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.12] dark:border-white/[0.12] hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition"
                >
                  Resume
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Magnetic>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.1] dark:border-white/[0.1] hover:border-indigo-500/60 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href={config.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.1] dark:border-white/[0.1] hover:border-indigo-500/60 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  aria-label="Contact"
                  className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.1] dark:border-white/[0.1] hover:border-indigo-500/60 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition"
                >
                  <Mail className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Live System Identity Card */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div
              ref={cardRef}
              className="w-full max-w-[330px] rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.1] p-5 shadow-[0_12px_36px_-16px_rgba(9,9,11,0.12)]"
            >
              <div className="flex items-center gap-3.5 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                <Image
                  src="/assets/logo-sm.webp"
                  alt={config.author}
                  width={56}
                  height={56}
                  priority
                  className="w-14 h-14 rounded-xl object-cover border border-black/10 dark:border-white/15 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-base text-zinc-950 dark:text-zinc-50 truncate">
                    {config.author}
                  </p>
                  <p className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    Delhi, IN {istTime ? `· ${istTime} IST` : ""}
                  </p>
                </div>
              </div>

              <div className="pt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 dark:text-zinc-400">Primary</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">Jupsoft · Full-time</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 dark:text-zinc-400">Secondary</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">Taliyo · Part-time</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 dark:text-zinc-400">Core Stack</span>
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">Next · FastAPI · PG</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={togglePalette}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 text-[11px] font-medium text-zinc-800 dark:text-zinc-200 transition"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Jump (Ctrl K)</span>
                </button>
                <button
                  type="button"
                  onClick={() => copy(config.email)}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 text-[11px] font-medium text-zinc-800 dark:text-zinc-200 transition"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stat Proof Strip */}
        <div
          data-hero-fade
          className="mt-12 sm:mt-14 pt-8 border-t border-black/[0.07] dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6"
        >
          <div>
            <div className="font-mono tabular-nums font-medium text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-zinc-50">
              <span ref={stat0Ref}>{count}</span>
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Case Studies
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums font-medium text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-zinc-50">
              <span ref={stat1Ref}>134</span>
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              MCP Tools (100+34)
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums font-medium text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-zinc-50">
              <span ref={stat2Ref}>425</span>
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              EzyAdmission APIs
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums font-medium text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-zinc-50">
              6-App
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Taliyo SaaS Suite
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
