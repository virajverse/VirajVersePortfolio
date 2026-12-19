"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Tracks smoothed scroll velocity without triggering React re-renders.
 * Writes directly to a ref and optional CSS variable / callback.
 */
export function useScrollVelocity(
  onVelocity?: (velocity: number) => void
) {
  const reduced = useReducedMotion();
  const velocityRef = useRef(0);

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let rafId = 0;
    let decayId = 0;

    const decay = () => {
      velocityRef.current *= 0.86;
      if (Math.abs(velocityRef.current) < 0.05) {
        velocityRef.current = 0;
        onVelocity?.(0);
        return;
      }
      onVelocity?.(velocityRef.current);
      decayId = requestAnimationFrame(decay);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const now = performance.now();
        const y = window.scrollY;
        const dt = Math.max(now - lastT, 16);
        const raw = (y - lastY) / dt; // px per ms
        velocityRef.current = Math.max(-4, Math.min(4, raw));
        lastY = y;
        lastT = now;
        onVelocity?.(velocityRef.current);
        cancelAnimationFrame(decayId);
        decayId = requestAnimationFrame(decay);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(decayId);
    };
  }, [reduced, onVelocity]);

  return velocityRef;
}
