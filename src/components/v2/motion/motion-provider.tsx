"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useReducedMotion } from "@/hooks/v2/use-reduced-motion";
import { useKeySequence } from "@/hooks/v2/use-key-sequence";
import { useCommandPalette } from "@/hooks/v2/use-command-palette";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

type MotionContextValue = {
  introDone: boolean;
  showCurtain: boolean;
  introRunId: number;
  finishIntro: () => void;
  replayIntro: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  togglePalette: () => void;
};

const MotionContext = createContext<MotionContextValue>({
  introDone: true,
  showCurtain: false,
  introRunId: 0,
  finishIntro: () => {},
  replayIntro: () => {},
  paletteOpen: false,
  setPaletteOpen: () => {},
  togglePalette: () => {},
});

export function useMotionUI() {
  return useContext(MotionContext);
}

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [showCurtain, setShowCurtain] = useState(false);
  const [introDone, setIntroDone] = useState(true);
  const [introRunId, setIntroRunId] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useKeySequence();

  const togglePalette = useCallback(() => {
    setPaletteOpen((v) => !v);
  }, []);

  useCommandPalette(togglePalette);

  const finishIntro = useCallback(() => {
    setShowCurtain(false);
    setIntroDone(true);
  }, []);

  const replayIntro = useCallback(() => {
    if (reduced) return;
    try {
      sessionStorage.removeItem("vv_v2_intro");
    } catch {}
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setIntroDone(false);
    setShowCurtain(true);
    setIntroRunId((n) => n + 1);
  }, [reduced]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname !== "/" || reduced) {
      setShowCurtain(false);
      setIntroDone(true);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get("intro") === "1";

    let seen = false;
    try {
      seen = sessionStorage.getItem("vv_v2_intro") === "1";
    } catch {}

    if (forceReplay || !seen) {
      try {
        sessionStorage.setItem("vv_v2_intro", "1");
      } catch {}
      setIntroDone(false);
      setShowCurtain(true);
      setIntroRunId((n) => n + 1);
    } else {
      setShowCurtain(false);
      setIntroDone(true);
    }
  }, [pathname, reduced]);

  return (
    <MotionContext.Provider
      value={{
        introDone,
        showCurtain,
        introRunId,
        finishIntro,
        replayIntro,
        paletteOpen,
        setPaletteOpen,
        togglePalette,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}
