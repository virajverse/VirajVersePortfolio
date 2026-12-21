"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Home,
  Layers,
  Mail,
  Moon,
  RotateCcw,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { config } from "@/data/config";
import { useMotionUI } from "./motion/motion-provider";
import { openResumeDownloadModal } from "./resume-download-modal";
import { useCopyToClipboard } from "@/hooks/v2/use-copy-to-clipboard";
import { PortfolioProject } from "./types";

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
};

export default function CommandPalette() {
  const router = useRouter();
  const { paletteOpen, setPaletteOpen, replayIntro } = useMotionUI();
  const { resolvedTheme, setTheme } = useTheme();
  const { copied, copy } = useCopyToClipboard();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!paletteOpen) return;
    setQuery("");
    setActiveIdx(0);
    setTimeout(() => inputRef.current?.focus(), 10);

    if (projects.length === 0) {
      fetch("/api/projects")
        .then((r) => (r.ok ? r.json() : []))
        .then((data) => {
          if (Array.isArray(data)) setProjects(data);
        })
        .catch(() => {});
    }
  }, [paletteOpen, projects.length]);

  const items = useMemo<PaletteItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setPaletteOpen(false);
      fn();
    };

    const nav: PaletteItem[] = [
      {
        id: "nav-home",
        group: "Navigate",
        label: "Home",
        hint: "g h",
        icon: <Home className="w-4 h-4" />,
        action: closeAnd(() => router.push("/")),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "All Projects",
        hint: "g p",
        icon: <Layers className="w-4 h-4" />,
        action: closeAnd(() => router.push("/projects")),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Experience",
        hint: "g a",
        icon: <User className="w-4 h-4" />,
        action: closeAnd(() => router.push("/about")),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact",
        hint: "g c",
        icon: <Mail className="w-4 h-4" />,
        action: closeAnd(() => router.push("/contact")),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.title,
      hint: p.category,
      icon: <Code2 className="w-4 h-4" />,
      action: closeAnd(() => router.push(`/projects/${p.id}`)),
    }));

    const isDark = resolvedTheme === "dark";
    const actions: PaletteItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied" : `Copy Email (${config.email})`,
        icon: copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />,
        action: () => {
          copy(config.email);
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume Preview",
        icon: <FileText className="w-4 h-4" />,
        action: closeAnd(() => router.push("/resume")),
      },
      {
        id: "act-resume-download",
        group: "Actions",
        label: "Download Resume (ATS or Fancy PDF)",
        icon: <FileText className="w-4 h-4" />,
        action: closeAnd(() => openResumeDownloadModal()),
      },
      {
        id: "act-theme",
        group: "Actions",
        label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
        icon: isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        action: closeAnd(() => setTheme(isDark ? "light" : "dark")),
      },
      {
        id: "act-intro",
        group: "Actions",
        label: "Replay Opening Animation",
        icon: <RotateCcw className="w-4 h-4" />,
        action: closeAnd(() => {
          if (window.location.pathname !== "/") {
            router.push("/?intro=1");
          } else {
            replayIntro();
          }
        }),
      },
    ];

    return [...actions, ...nav, ...projectItems];
  }, [projects, resolvedTheme, copied, copy, router, setPaletteOpen, setTheme, replayIntro]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!paletteOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPaletteOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, filtered, activeIdx, setPaletteOpen]);

  if (!paletteOpen) return null;

  const grouped = new Map<string, { item: PaletteItem; flatIdx: number }[]>();
  filtered.forEach((item, flatIdx) => {
    const list = grouped.get(item.group) ?? [];
    list.push({ item, flatIdx });
    grouped.set(item.group, list);
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setPaletteOpen(false)}
      className="fixed inset-0 z-[90] bg-black/45 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/15 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-black/[0.08] dark:border-white/[0.09]">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, page, or action..."
            className="flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={() => setPaletteOpen(false)}
            className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-800 dark:hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-xs text-zinc-500">
              No matches for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            Array.from(grouped.entries()).map(([group, rows]) => (
              <div key={group}>
                <div className="px-2.5 pb-1 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                  {group}
                </div>
                {rows.map(({ item, flatIdx }) => {
                  const active = flatIdx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(flatIdx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition ${
                        active
                          ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200"
                          : "text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-zinc-400 shrink-0">{item.icon}</span>
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {item.hint && (
                          <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline">
                            {item.hint}
                          </span>
                        )}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-black/[0.06] dark:border-white/[0.08] bg-zinc-50 dark:bg-zinc-900/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
