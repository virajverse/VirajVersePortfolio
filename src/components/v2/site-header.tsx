"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";
import { useMotionUI } from "./motion/motion-provider";
import { openResumeDownloadModal } from "./resume-download-modal";
import { SectionMeta, useSectionSpy } from "@/hooks/v2/use-section-spy";

const NAV_LINKS = [
  { label: "Work", href: "/projects", sectionId: "work" },
  { label: "Stack", href: "/#stack", sectionId: "stack" },
  { label: "About", href: "/about", sectionId: "experience" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
];

const HOME_SPY: SectionMeta[] = [
  { id: "hero", label: "Intro", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "stack", label: "Stack", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { togglePalette } = useMotionUI();
  const spyId = useSectionSpy(HOME_SPY);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isDark = resolvedTheme === "dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "bg-[var(--canvas)]/88 backdrop-blur-md border-b border-black/[0.07] dark:border-white/[0.08]"
          : "bg-[var(--canvas)]/70 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-lg"
        >
          <Image
            src="/assets/logo-sm.webp"
            alt={config.author}
            width={32}
            height={32}
            priority
            className="w-8 h-8 rounded-full object-cover border border-black/10 dark:border-white/15 group-hover:scale-105 transition"
          />
          <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-zinc-950 dark:text-zinc-50">
            {config.author}
          </span>
        </Link>

        {/* Desktop Nav with Active Scroll-Spy */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 bg-white/85 dark:bg-zinc-900/75 border border-black/[0.07] dark:border-white/[0.08] rounded-full p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === "/"
                ? spyId === item.sectionId
                : item.href !== "/#stack" && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={togglePalette}
            aria-label="Ctrl K, open command palette"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-3 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 transition"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.08]">
              Ctrl K
            </kbd>
          </button>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-200 transition"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden w-10 h-10 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-900 dark:text-zinc-100"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-black/[0.07] dark:border-white/[0.08] bg-[var(--surface)] px-4 pt-3 pb-5 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between h-11 px-3 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              togglePalette();
            }}
            className="w-full flex items-center justify-between h-11 px-3 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <span>Quick Search</span>
            <Search className="w-4 h-4 text-zinc-400" />
          </button>
          <Link
            href="/resume"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between h-11 px-3 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <span>Resume Preview</span>
            <ArrowUpRight className="w-4 h-4 text-zinc-400" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openResumeDownloadModal();
            }}
            className="mt-2 w-full flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-sm font-semibold"
          >
            Download Resume
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
