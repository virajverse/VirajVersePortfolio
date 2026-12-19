"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMotionUI } from "./motion-provider";
import { config } from "@/data/config";

export default function OpeningCurtain() {
  const { showCurtain, introRunId, finishIntro } = useMotionUI();
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!showCurtain || !rootRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const proxy = { val: 0, curve: 120 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow || "";
          finishIntro();
        },
      });
      tlRef.current = tl;

      gsap.set(rootRef.current, { yPercent: 0, display: "flex" });
      gsap.set([nameRef.current, subRef.current], { yPercent: 115 });
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });

      // 0.00 - 0.55: Masked wordmark reveal
      tl.to(
        nameRef.current,
        { yPercent: 0, duration: 0.55, ease: "power4.out" },
        0
      ).to(
        subRef.current,
        { yPercent: 0, duration: 0.45, ease: "power3.out" },
        0.12
      );

      // 0.05 - 0.70: Direct-DOM counter 00 -> 100 + hairline fill
      tl.to(
        proxy,
        {
          val: 100,
          duration: 0.65,
          ease: "power3.inOut",
          onUpdate: () => {
            if (countRef.current) {
              countRef.current.textContent = String(Math.round(proxy.val)).padStart(
                2,
                "0"
              );
            }
          },
        },
        0.05
      ).to(
        barRef.current,
        { scaleX: 1, duration: 0.65, ease: "power3.inOut" },
        0.05
      );

      // 0.72 - 1.20: Curved upward wipe revealing Light canvas beneath
      tl.to(
        [nameRef.current, subRef.current],
        { yPercent: -115, duration: 0.32, ease: "power3.in" },
        0.66
      )
        .to(
          rootRef.current,
          { yPercent: -102, duration: 0.52, ease: "power4.inOut" },
          0.72
        )
        .to(
          proxy,
          {
            curve: 0,
            duration: 0.52,
            ease: "power4.inOut",
            onUpdate: () => {
              if (curveRef.current) {
                curveRef.current.setAttribute(
                  "d",
                  `M0,0 L1440,0 L1440,0 Q720,${proxy.curve} 0,0 Z`
                );
              }
            },
          },
          0.72
        );
    }, rootRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tlRef.current?.progress(1);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow || "";
      ctx.revert();
    };
  }, [showCurtain, introRunId, finishIntro]);

  if (!showCurtain) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading portfolio"
      onClick={() => tlRef.current?.progress(1)}
      className="fixed inset-0 z-[100] bg-[#09090B] text-white flex flex-col items-center justify-center px-6 cursor-pointer select-none will-change-transform"
    >
      <div className="max-w-lg w-full text-center">
        <div className="overflow-hidden">
          <span
            ref={nameRef}
            className="block font-display font-bold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.08]"
          >
            {config.author}
          </span>
        </div>

        <div className="overflow-hidden mt-3">
          <span
            ref={subRef}
            className="block font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-400"
          >
            AI Systems · Full-Stack
          </span>
        </div>

        <div className="mt-8 w-full max-w-xs mx-auto">
          <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
            <div
              ref={barRef}
              className="h-full w-full bg-indigo-500 rounded-full"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Skip (click / Esc)</span>
            <span ref={countRef} className="tabular-nums text-zinc-300">
              00
            </span>
          </div>
        </div>
      </div>

      {/* Curved bottom morph edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 right-0 top-[calc(100%-1px)] w-full h-[64px] sm:h-[96px]"
      >
        <path
          ref={curveRef}
          fill="#09090B"
          d="M0,0 L1440,0 L1440,0 Q720,120 0,0 Z"
        />
      </svg>
    </div>
  );
}
