"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import Particles from "@/components/Particles";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";

/**
 * Shared dark-navy classic v1 shell for /3d/about, /3d/projects, /3d/contact.
 * Keeps visitors inside the 3D theme while offering a 1-click return to v2.
 */
export default function Classic3DSubpageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Particles
        className="fixed inset-0 -z-10 animate-fade-in"
        quantity={80}
      />
      <TooltipProvider>
        <Header />
        <div className="min-h-screen">{children}</div>
        <Footer />
      </TooltipProvider>
      <Toaster />

      <a
        href="/"
        aria-label="Switch back to clean light-theme portfolio"
        className="hidden md:inline-flex fixed bottom-5 left-5 z-50 items-center gap-2 h-10 px-4 rounded-full bg-slate-900/90 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md text-xs font-semibold shadow-lg transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Clean View (v2)
      </a>
    </>
  );
}
