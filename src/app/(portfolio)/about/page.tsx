import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";
import ExperienceBand from "@/components/v2/experience-band";
import PageTransition from "@/components/v2/motion/page-transition";
import ProtectedPhone from "@/components/v2/protected-phone";
import ResumeDownloadButton from "@/components/v2/resume-download-button";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Viraj Srivastav, Lead Full Stack Developer at Taliyo Technologies and AI Systems Engineer building production SaaS and web platforms.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${config.author}`,
    description:
      "Lead Full Stack Developer at Taliyo Technologies and engineer at Jupsoft Systems.",
    url: `${config.site}/about`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${config.author}`,
    description:
      "Lead Full Stack Developer at Taliyo Technologies and engineer at Jupsoft Systems.",
    images: ["/assets/seo/og-image.png"],
  },
};

const CONTACT_LINKS = [
  {
    name: "Email",
    content: config.email,
    href: `mailto:${config.email}`,
    icon: Mail,
    external: false,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    content: "in/viraj-srivastav",
    icon: FaLinkedin,
    external: true,
  },
  {
    name: "GitHub",
    href: config.social.github,
    content: "virajverse",
    icon: FaGithub,
    external: true,
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[var(--canvas)] min-h-screen">
      <PageTransition>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Profile Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                <div className="flex flex-row lg:flex-col items-center gap-4">
                  <img
                    src="/assets/logo.png"
                    alt={config.author}
                    className="w-20 h-20 lg:w-32 lg:h-32 rounded-2xl object-cover border border-black/10 dark:border-white/10 shrink-0"
                  />
                  <div className="lg:text-center">
                    <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50">
                      {config.author}
                    </h2>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                      Lead Full Stack Developer · AI Systems
                    </p>
                    <p className="text-xs font-mono text-zinc-500 mt-1">
                      Delhi, India · IST
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <ResumeDownloadButton
                    label="Download Resume"
                    className="w-full"
                  />
                  <Link
                    href="/resume"
                    className="w-full inline-flex items-center justify-center gap-1 h-9 rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-[#FAFAFA] dark:bg-zinc-800/70 hover:border-indigo-500/50 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition"
                  >
                    Preview Framed Resume
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <ul className="mt-6 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2">
                  <li>
                    <ProtectedPhone variant="sidebar" />
                  </li>
                  {CONTACT_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          {...(link.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/70 border border-black/[0.06] dark:border-white/[0.08] hover:border-indigo-500/50 transition"
                        >
                          <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                              {link.name}
                            </div>
                            <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                              {link.content}
                            </div>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Editorial Story */}
            <article className="lg:col-span-8 p-6 sm:p-10 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
                About
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 mb-6">
                Building production software from database schema to user interface.
              </h1>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-[65ch]">
                <p>
                  Hi, I&apos;m {config.author}, Lead Full Stack Developer at{" "}
                  <a
                    href="https://taliyotechnologies.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 font-medium underline underline-offset-2"
                  >
                    Taliyo Technologies
                  </a>{" "}
                  and AI Systems Engineer. I build software that stays fast, secure, and readable under real production traffic.
                </p>
                <p>
                  Across my work at Taliyo Technologies and Jupsoft Systems, I have built multi-tenant SaaS platforms, Model Context Protocol (MCP) browser and scraping runtimes, multi-provider LLM pipelines with automatic fallback, link telemetry services, and EdTech marketplaces.
                </p>
                <p>
                  I focus on practical engineering: strict RBAC and Row-Level Security boundaries, verified dependencies, clean interfaces, and fast load times on every device including budget phones.
                </p>
              </div>

              <h2 className="font-display font-semibold text-xl text-zinc-950 dark:text-zinc-50 mt-10 mb-4">
                Core Focus Areas
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "Agentic AI & MCP Servers",
                  "Multi-Tenant SaaS Architecture",
                  "LLM Routing & Fallbacks",
                  "PostgreSQL RLS & Redis",
                  "Next.js / React / TypeScript",
                  "Python / FastAPI / NestJS",
                  "Cloud, Docker & CI/CD",
                  "UI/UX Engineering",
                ].map((focus) => (
                  <span
                    key={focus}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-black/[0.06] dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200"
                  >
                    {focus}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition"
                >
                  Explore 10 Case Studies
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-black/[0.12] dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  Get in Touch
                </Link>
              </div>
            </article>
          </div>
        </div>

        <ExperienceBand />
      </PageTransition>
    </main>
  );
}
