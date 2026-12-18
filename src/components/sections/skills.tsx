import Link from "next/link";
import React from "react";
import { BoxReveal } from "../reveal-animations";
import { cn } from "@/lib/utils";

const CORE_GROUPS = [
  {
    label: "AI & Agents",
    items: ["MCP", "OpenAI", "NVIDIA NIM", "Gemini AI", "Groq", "Ollama", "ONNX", "MediaPipe"],
  },
  {
    label: "Backend & APIs",
    items: ["Python", "FastAPI", "TypeScript", "NestJS", "Node.js", "Express.js", "Fastify", "Prisma"],
  },
  {
    label: "Frontend & Mobile",
    items: ["Next.js", "React", "Vite", "Tailwind CSS", "Three.js", "Expo", "React Native"],
  },
  {
    label: "Data & Cloud",
    items: ["PostgreSQL", "Supabase", "Redis", "MongoDB", "SQLite", "AWS", "Docker", "Vercel"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="w-full min-h-screen md:h-[150dvh] px-4">
      <div className="top-[70px] md:sticky pt-16 md:pt-0 mb-12 md:mb-96">
        <Link href={"#skills"}>
          <BoxReveal width="100%">
            <h2
              className={cn(
                "bg-clip-text text-4xl font-display text-center text-transparent md:text-7xl",
                "bg-gradient-to-b from-black/80 to-black/50",
                "dark:bg-gradient-to-b dark:from-white/90 dark:to-white/25"
              )}
            >
              SKILLS
            </h2>
          </BoxReveal>
        </Link>
        <p className="mx-auto mt-3 max-w-3xl font-normal text-sm md:text-base text-center text-slate-600 dark:text-neutral-300">
          <span className="hidden md:inline">(hint: press a key on the 3D keyboard)</span>
          <span className="md:hidden">Core production stack across AI, backend, frontend, and cloud.</span>
        </p>

        {/* Accessible & mobile-friendly readable summary */}
        <div className="mx-auto mt-8 max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
          {CORE_GROUPS.map((group) => (
            <div
              key={group.label}
              className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/75 backdrop-blur-md"
            >
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Screen-reader & quick-scan pill bar on desktop (compact, never blocks 3D keyboard) */}
        <div className="sr-only md:not-sr-only hidden md:flex flex-wrap justify-center gap-1.5 max-w-4xl mx-auto mt-4">
          {CORE_GROUPS.flatMap((g) => g.items.slice(0, 4)).map((item) => (
            <span
              key={item}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/60 dark:bg-zinc-900/60 border border-slate-300/60 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
