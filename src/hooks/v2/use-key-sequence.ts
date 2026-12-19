"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const SHORTCUTS: Record<string, string> = {
  gh: "/",
  gp: "/projects",
  ga: "/about",
  gc: "/contact",
};

export function useKeySequence() {
  const router = useRouter();
  const bufferRef = useRef<{ key: string; ts: number } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const k = e.key.toLowerCase();
      if (k.length !== 1) return;

      const now = Date.now();
      const prev = bufferRef.current;
      if (prev && now - prev.ts < 850) {
        const combo = prev.key + k;
        const route = SHORTCUTS[combo];
        if (route) {
          e.preventDefault();
          bufferRef.current = null;
          router.push(route);
          return;
        }
      }
      bufferRef.current = { key: k, ts: now };
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);
}
