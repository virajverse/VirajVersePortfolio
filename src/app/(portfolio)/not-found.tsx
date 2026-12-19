import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="bg-[var(--canvas)] min-h-[76vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] shadow-sm">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-3">
          404 · Not Found
        </p>
        <h1 className="font-display font-bold text-3xl tracking-tight text-zinc-950 dark:text-zinc-50">
          This page does not exist.
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          The URL may have moved or been mistyped. Head back home or browse the shipped project case studies.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-black/[0.12] dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <Layers className="w-3.5 h-3.5" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
