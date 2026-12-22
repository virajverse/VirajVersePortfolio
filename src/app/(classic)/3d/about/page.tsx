"use client";
import React, { useEffect, useState } from "react";
import { DiMongodb, DiNginx, DiNpm, DiPostgresql } from "react-icons/di";
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import {
  RiFirebaseFill,
  RiNextjsFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiExpress,
  SiFastapi,
  SiJavascript,
  SiNestjs,
  SiPrisma,
  SiRedis,
  SiSupabase,
  SiTypescript,
  SiVercel,
  SiVisualstudiocode,
} from "react-icons/si";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { config } from "@/data/config";
import Classic3DSubpageShell from "@/components/v2/classic-3d-subpage-shell";
import ProtectedPhone from "@/components/v2/protected-phone";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: config.email,
    href: `mailto:${config.email}`,
    icon: <FaEnvelope className="w-5 h-5" />,
    external: false,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    content: config.social.linkedin.substring(config.social.linkedin.indexOf("/in")),
    icon: <FaLinkedin className="w-5 h-5" />,
    external: true,
  },
  {
    name: "GitHub",
    href: config.social.github,
    content: config.social.github.substring(config.social.github.indexOf(".com/") + 4),
    icon: <FaGithub className="w-5 h-5" />,
    external: true,
  },
];

const TOOLS = [
  { name: "Python", icon: <FaPython size={42} color="#3776ab" /> },
  { name: "TypeScript", icon: <SiTypescript size={42} color="#3178c6" /> },
  { name: "JavaScript", icon: <SiJavascript size={42} color="#f0db4f" /> },
  { name: "Next.js", icon: <RiNextjsFill size={42} /> },
  { name: "React", icon: <FaReact size={42} color="#61dafb" /> },
  { name: "FastAPI", icon: <SiFastapi size={42} color="#009688" /> },
  { name: "NestJS", icon: <SiNestjs size={42} color="#e0234e" /> },
  { name: "Node.js", icon: <FaNodeJs size={42} color="#6cc24a" /> },
  { name: "Express.js", icon: <SiExpress size={42} /> },
  { name: "Supabase", icon: <SiSupabase size={42} color="#3ecf8e" /> },
  { name: "PostgreSQL", icon: <DiPostgresql size={42} color="#336791" /> },
  { name: "Redis", icon: <SiRedis size={42} color="#dc382d" /> },
  { name: "MongoDB", icon: <DiMongodb size={42} color="#4db33d" /> },
  { name: "Prisma", icon: <SiPrisma size={42} /> },
  { name: "Tailwind CSS", icon: <RiTailwindCssFill size={42} color="#38bdf8" /> },
  { name: "Docker", icon: <FaDocker size={42} color="#2496ed" /> },
  { name: "Nginx", icon: <DiNginx size={42} color="#009639" /> },
  { name: "AWS", icon: <FaAws size={42} color="#ff9900" /> },
  { name: "Vercel", icon: <SiVercel size={42} /> },
  { name: "Firebase", icon: <RiFirebaseFill size={42} color="#ffca28" /> },
  { name: "Linux", icon: <FaLinux size={42} /> },
  { name: "Git", icon: <FaGit size={42} color="#f05032" /> },
  { name: "GitHub", icon: <FaGithub size={42} /> },
  { name: "HTML5", icon: <FaHtml5 size={42} color="#e34c26" /> },
  { name: "CSS3", icon: <FaCss3 size={42} color="#264de4" /> },
  { name: "npm", icon: <DiNpm size={42} color="#cb3837" /> },
  { name: "VS Code", icon: <SiVisualstudiocode size={42} color="#007acc" /> },
];

export default function Classic3DAboutPage() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);

  return (
    <Classic3DSubpageShell>
      <div className="container mx-auto px-4 md:px-10 xl:px-28 text-slate-800 dark:text-zinc-300 pt-24 pb-20">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="w-full lg:w-[300px] shrink-0">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/75 backdrop-blur-md lg:sticky lg:top-24">
              <div className="flex flex-row lg:flex-col items-center gap-4">
                <div className="flex justify-center items-center w-20 h-20 lg:w-44 lg:h-44 rounded-full lg:rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/60 shrink-0">
                  <img
                    className="w-full h-full object-cover"
                    alt={config.author}
                    src="/assets/logo.png"
                  />
                </div>
                <div className="flex flex-col gap-2 lg:items-center">
                  <p className="lg:text-center text-xl font-semibold text-slate-900 dark:text-zinc-100">
                    {config.author}
                  </p>
                  <div className="text-xs font-medium bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 w-fit px-3 py-1 rounded-full">
                    Full-Stack &amp; AI Systems
                  </div>
                </div>
              </div>

              <hr className="my-6 border-slate-200 dark:border-slate-800" />
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <li>
                  <ProtectedPhone variant="sidebar" />
                </li>
                {CONTACT_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="flex items-center px-3 py-2.5 gap-3 w-full border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 hover:border-indigo-500/60 border rounded-lg transition"
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <div className="text-indigo-600 dark:text-indigo-400 shrink-0">
                        {link.icon}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                          {link.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="p-6 md:p-10 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white/80 dark:bg-slate-950/75 backdrop-blur-md">
              <h1 className="text-3xl md:text-4xl font-display mb-6 text-slate-900 dark:text-zinc-100">
                About Me
              </h1>
              <div className="space-y-4 max-w-[68ch] text-sm md:text-base leading-relaxed">
                <p>
                  Hi, I&apos;m {config.author}, Full Stack Developer at{" "}
                  <strong className="text-slate-900 dark:text-zinc-100">
                    <a
                      href="https://jupsoft.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 font-medium"
                    >
                      Jupsoft Systems
                    </a>{" "}
                    (Full-time, Sep 2026 – Present)
                  </strong>{" "}
                  and Lead Full-Stack Developer at{" "}
                  <a
                    href="https://www.taliyotechnologies.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 font-medium"
                  >
                    Taliyo Technologies
                  </a>{" "}
                  (Part-time, May 2025 – Present; Full-time May 2025 – Sep 2026). Previously delivered 10+ client projects as an independent freelance developer (2023 – May 2025).
                </p>
                <p>
                  My work spans multi-tenant SaaS backends, Model Context Protocol (MCP) browser/scraping runtimes, LLM orchestration pipelines with automated fallbacks, and real-time React/Next.js products using TypeScript, Python, FastAPI, NestJS, PostgreSQL, Redis, Supabase, and AWS.
                </p>
                <p>
                  I own products end-to-end: from database schema and security boundaries to UI/UX systems, deployment pipelines, and performance tuning.
                </p>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold mb-4 mt-10 text-slate-900 dark:text-zinc-100">
                What I Build
              </h2>
              <ul className="mb-8 space-y-2.5 text-sm md:text-base max-w-[68ch]">
                <li>• Autonomous AI agents, MCP tool servers, and multi-provider LLM routers</li>
                <li>• Multi-tenant SaaS platforms with Row-Level Security, RBAC, and caching</li>
                <li>• High-throughput APIs and full-stack web apps with Next.js, FastAPI, and NestJS</li>
                <li>• Clean, accessible interfaces designed for speed and clarity</li>
                <li>• End-to-end CI/CD, Docker, Nginx, PM2, and cloud infrastructure on AWS &amp; Vercel</li>
              </ul>

              <h2 className="text-xl md:text-2xl font-semibold mb-4 mt-10 text-slate-900 dark:text-zinc-100">
                Focus Areas
              </h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Agentic AI & MCP",
                  "Multi-Tenant SaaS",
                  "Full-Stack Architecture",
                  "LLM Orchestration",
                  "Database & RLS Design",
                  "UI/UX Systems",
                  "Cloud & DevOps",
                  "Product Engineering",
                ].map((interest) => (
                  <span
                    key={interest}
                    className="text-xs font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full text-slate-800 dark:text-zinc-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <h2 className="text-2xl font-display mb-6 text-slate-900 dark:text-zinc-100">
                Core Stack &amp; Tools
              </h2>
              <div className="mb-2">
                {!toolsLoaded ? (
                  <div className="h-[88px] rounded-xl bg-slate-100 dark:bg-slate-900 animate-pulse" />
                ) : (
                  <Splide
                    options={{
                      type: "loop",
                      interval: 2200,
                      autoplay: true,
                      pauseOnHover: true,
                      pagination: false,
                      speed: 1000,
                      perPage: 6,
                      breakpoints: {
                        640: { perPage: 3 },
                        1024: { perPage: 4 },
                      },
                      perMove: 1,
                      rewind: true,
                      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                      arrows: false,
                    }}
                    aria-label="Core technologies and tools"
                  >
                    {TOOLS.map((tool) => (
                      <SplideSlide key={tool.name}>
                        <div
                          title={tool.name}
                          className="flex flex-col items-center justify-center gap-1.5 mx-1.5 p-3 border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 rounded-xl"
                        >
                          {React.cloneElement(
                            tool.icon as React.ReactElement<React.SVGAttributes<SVGElement>>,
                            { role: undefined, "aria-hidden": true }
                          )}
                          <span className="text-[10px] font-medium text-slate-600 dark:text-zinc-400 truncate max-w-full">
                            {tool.name}
                          </span>
                        </div>
                      </SplideSlide>
                    ))}
                  </Splide>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </Classic3DSubpageShell>
  );
}
