"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, Monitor } from "lucide-react";
import Particles from "@/components/Particles";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Preloader from "@/components/preloader";
import EasterEggs from "@/components/easter-eggs";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SocketContextProvider from "@/contexts/socketio";
import RemoteCursors from "@/components/realtime/remote-cursors";
import ElasticCursor from "@/components/ui/ElasticCursor";
import SmoothScroll from "@/components/smooth-scroll";
import AnimatedBackground from "@/components/animated-background";
import HeroSection from "@/components/sections/hero";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import { cn } from "@/lib/utils";

/**
 * Isolated client shell for the classic interactive 3D Spline keyboard version.
 * Never loads Spline, Particles, or SocketIO on mobile (< 768px).
 */
export default function Classic3DGuard() {
  const [viewport, setViewport] = useState<"checking" | "mobile" | "desktop">(
    "checking"
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setViewport(mq.matches ? "desktop" : "mobile");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (viewport === "checking") {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
          Loading interactive 3D view...
        </p>
      </div>
    );
  }

  if (viewport === "mobile") {
    return (
      <main className="min-h-screen bg-[#fafafa] text-zinc-950 flex items-center justify-center px-5">
        <div className="max-w-sm w-full rounded-2xl bg-white border border-black/[0.08] p-7 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center mb-4">
            <Monitor className="w-6 h-6" />
          </div>
          <h1 className="font-semibold text-lg tracking-tight text-zinc-950">
            Desktop &amp; Tablet Only
          </h1>
          <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
            The interactive 3D Spline version is built for larger screens. Use the fast mobile-ready portfolio instead.
          </p>
          <a
            href="/"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 text-white text-sm font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Open Clean Portfolio
          </a>
        </div>
      </main>
    );
  }

  return (
    <>
      <Particles
        className="fixed inset-0 -z-10 animate-fade-in"
        quantity={100}
      />
      <Preloader disabled>
        <SocketContextProvider>
          <RemoteCursors />
          <ElasticCursor />
          <TooltipProvider>
            <Header />
            <SmoothScroll>
              <main className={cn("bg-slate-100 dark:bg-transparent")}>
                <div className="top-0 z-0 fixed w-full h-screen">
                  <AnimatedBackground />
                </div>
                <HeroSection />
                <SkillsSection />
                <ProjectsSection />
                <ContactSection />
              </main>
            </SmoothScroll>
            <Footer />
          </TooltipProvider>
        </SocketContextProvider>
        <Toaster />
        <EasterEggs />
      </Preloader>

      {/* Switch back to clean v2 light-theme portfolio */}
      <a
        href="/"
        aria-label="Switch back to clean light-theme portfolio"
        className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 h-10 px-4 rounded-full bg-zinc-950/90 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md text-xs font-semibold shadow-lg transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Clean View (v2)
      </a>
    </>
  );
}
