"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { config } from "@/data/config";
import { useLocalClock } from "@/hooks/v2/use-local-clock";
import { useMotionUI } from "./motion/motion-provider";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const time = useLocalClock("Asia/Kolkata");
  const pathname = usePathname();
  const router = useRouter();
  const { replayIntro } = useMotionUI();

  const handleReplay = () => {
    if (pathname !== "/") {
      router.push("/?intro=1");
    } else {
      replayIntro();
    }
  };

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-mono tabular-nums">© {year} {config.author}</span>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">·</span>
          <span className="font-mono tabular-nums">
            Delhi, IN {time ? `· ${time} IST` : ""}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          <a
            href="/3d"
            className="hidden md:inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            3D view
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            <RotateCcw className="w-3 h-3" />
            Replay intro
          </button>
          <a
            href="https://jupsoft.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            Jupsoft Systems
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://taliyotechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            Taliyo Technologies
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/resume"
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition"
          >
            Resume
          </Link>
          <Link
            href="/projects"
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition"
          >
            Projects
          </Link>
          <Link
            href="/sitemap"
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition"
          >
            Sitemap
          </Link>
          <div className="flex items-center gap-1.5 pl-2 border-l border-black/10 dark:border-white/10">
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={config.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition"
            >
              <FaXTwitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
