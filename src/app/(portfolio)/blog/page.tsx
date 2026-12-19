import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes on AI agents, MCP architectures, multi-tenant SaaS, and production systems.",
  alternates: { canonical: "/blog" },
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 pt-24 pb-16">
      <div className="max-w-lg w-full text-center p-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-5 text-indigo-500">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-display text-slate-900 dark:text-zinc-100">
          Engineering Notes Soon
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Deep-dive writeups on MCP browser bridges, multi-tenant RLS, and multi-provider AI pipelines are being prepared. In the meantime, explore the shipped case studies.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
          >
            Browse Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900 text-sm font-medium transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
