"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { config } from "@/data/config";
import { useCopyToClipboard } from "@/hooks/v2/use-copy-to-clipboard";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactCta() {
  const { copied, copy } = useCopyToClipboard();
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.92;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-item]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          ...(alreadyInView
            ? {}
            : {
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 85%",
                  once: true,
                },
              }),
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-zinc-950/60 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy */}
          <div data-contact-item className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
              Contact
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 leading-tight">
              Working on something interesting? Send a note.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[46ch]">
              Open to senior AI systems roles, full-stack product engineering, and technical collaborations.
            </p>

            <div className="mt-7 flex flex-col gap-3 max-w-sm">
              <button
                type="button"
                onClick={() => copy(config.email)}
                className="flex items-center justify-between gap-3 h-12 px-4 rounded-xl bg-[#FAFAFA] dark:bg-zinc-900 border border-black/[0.09] dark:border-white/[0.1] hover:border-indigo-500/60 transition text-left"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="truncate">{config.email}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 px-1">
                Typical reply within 24 hours · Delhi, India (IST)
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div
            data-contact-item
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]"
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
