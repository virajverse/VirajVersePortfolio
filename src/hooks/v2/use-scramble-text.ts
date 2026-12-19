"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#";

export function useScrambleText(target: string, active = true, durationMs = 380) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(target);
  const rafRef = useRef<number | null>(null);

  const trigger = useCallback(() => {
    if (reduced || typeof window === "undefined") {
      setDisplay(target);
      return;
    }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const locked = Math.floor(progress * target.length);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === " " || ch === "·" || ch === "&" || i < locked) {
          out += ch;
        } else {
          out += GLYPHS[(i * 7 + Math.floor(now / 35)) % GLYPHS.length];
        }
      }
      setDisplay(out);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [target, durationMs, reduced]);

  useEffect(() => {
    if (active) trigger();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, trigger]);

  return { display, trigger };
}
