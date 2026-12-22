import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  GraduationCap,
  Mail,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";
import {
  CERTIFICATIONS,
  EDUCATION,
  FREELANCE_EXPERIENCE,
  PROFESSIONAL_EMPLOYMENT,
  SELF_TAUGHT_JOURNEY,
} from "@/data/profile";
import FeaturedRepos from "@/components/v2/featured-repos";
import PageTransition from "@/components/v2/motion/page-transition";
import ProtectedPhone from "@/components/v2/protected-phone";
import ResumeDownloadButton from "@/components/v2/resume-download-button";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Viraj Srivastav — Full Stack Developer at Jupsoft Systems (Full-time, Sep 2026–Present) and Lead Full-Stack Developer at Taliyo Technologies (Part-time, May 2025–Present). Clear separation of employment, freelance, self-taught learning, and education.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${config.author}`,
    description:
      "Full Stack Developer at Jupsoft Systems (Full-time) and Lead Full-Stack Developer at Taliyo Technologies (Part-time).",
    url: `${config.site}/about`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${config.author}`,
    description:
      "Full Stack Developer at Jupsoft Systems (Full-time) and Lead Full-Stack Developer at Taliyo Technologies (Part-time).",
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
    content: "github.com/virajverse",
    icon: FaGithub,
    external: true,
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-[var(--canvas)] min-h-screen">
      <PageTransition>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Profile Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                <div className="flex flex-row lg:flex-col items-center gap-4">
                  <img
                    src="/assets/logo.png"
                    alt={`Portrait of ${config.author}`}
                    className="w-20 h-20 lg:w-32 lg:h-32 rounded-2xl object-cover border border-black/10 dark:border-white/10 shrink-0"
                  />
                  <div className="lg:text-center">
                    <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50">
                      {config.author}
                    </h2>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                      Full-Stack &amp; AI Systems Engineer
                    </p>
                    <p className="text-xs font-mono text-zinc-500 mt-1">
                      Delhi, India · IST
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <ResumeDownloadButton
                    label="Download ATS CV / Resume"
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
                          <Icon
                            className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
                            aria-hidden="true"
                          />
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

            {/* Editorial Story + Clearly Separated Tracks */}
            <div className="lg:col-span-8 space-y-8">
              <article className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
                  About
                </p>
                <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 mb-6">
                  Building production software from database schema to user interface.
                </h1>

                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-[66ch]">
                  <p>
                    I&apos;m {config.author}, a{" "}
                    <strong className="text-zinc-950 dark:text-zinc-100">
                      Full Stack Developer at{" "}
                      <a
                        href="https://jupsoft.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2"
                      >
                        Jupsoft Systems
                      </a>{" "}
                      (Full-time, Sep 2026 – Present)
                    </strong>{" "}
                    and{" "}
                    <strong className="text-zinc-950 dark:text-zinc-100">
                      Lead Full-Stack Developer at{" "}
                      <a
                        href="https://taliyotechnologies.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2"
                      >
                        Taliyo Technologies
                      </a>{" "}
                      (Part-time, May 2025 – Present; Full-time May 2025 – Sep 2026)
                    </strong>
                    .
                  </p>
                  <p>
                    For recruiter clarity, my background is presented across three separate tracks below: <strong className="text-zinc-950 dark:text-zinc-100">professional team employment</strong>, <strong className="text-zinc-950 dark:text-zinc-100">independent freelance client work</strong>, and my <strong className="text-zinc-950 dark:text-zinc-100">self-taught engineering journey alongside formal university education</strong>.
                  </p>
                  <p>
                    I focus on practical engineering: strict RBAC and PostgreSQL Row-Level Security boundaries, verified test suites, multi-provider LLM fallback routing, clean accessible interfaces, and fast load times across devices.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-sm font-semibold transition"
                  >
                    Explore Case Studies
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-black/[0.12] dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                  >
                    Get in Touch
                  </Link>
                </div>
              </article>

              {/* Track 1: Professional Employment */}
              <section
                id="employment"
                aria-labelledby="employment-heading"
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-2">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  Track 01 · Professional Employment
                </div>
                <h2
                  id="employment-heading"
                  className="font-display font-bold text-2xl tracking-[-0.02em] text-zinc-950 dark:text-zinc-50 mb-5"
                >
                  Salaried &amp; Team Roles
                </h2>

                <div className="space-y-5">
                  {PROFESSIONAL_EMPLOYMENT.map((role) => (
                    <div
                      key={role.id}
                      className="p-5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-black/[0.06] dark:border-white/[0.08]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-zinc-50">
                            {role.link ? (
                              <a
                                href={role.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                              >
                                {role.org}
                                <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                              </a>
                            ) : (
                              role.org
                            )}
                          </h3>
                          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                            {role.role} · {role.employmentType}
                          </p>
                          {role.priorPhase && (
                            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                              {role.priorPhase}
                            </p>
                          )}
                        </div>
                        <span className="inline-flex w-fit items-center text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30 shrink-0">
                          {role.dates}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {role.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400">
                        {role.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Track 2: Freelance Client Delivery */}
              <section
                id="freelance"
                aria-labelledby="freelance-heading"
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400 mb-2">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  Track 02 · Independent Freelance
                </div>
                <h2
                  id="freelance-heading"
                  className="font-display font-bold text-2xl tracking-[-0.02em] text-zinc-950 dark:text-zinc-50 mb-5"
                >
                  Client SaaS &amp; Web Products
                </h2>

                {FREELANCE_EXPERIENCE.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-500/25"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-zinc-50">
                          {item.org}
                        </h3>
                        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                          {item.role}
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 shrink-0">
                        {item.dates}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* Track 3: Self-Taught Track & Formal Education */}
              <section
                id="education"
                aria-labelledby="education-heading"
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] space-y-7"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400 mb-2">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Track 03 · Self-Taught Engineering
                  </div>
                  <h2 className="font-display font-bold text-2xl tracking-[-0.02em] text-zinc-950 dark:text-zinc-50 mb-3">
                    {SELF_TAUGHT_JOURNEY.title}
                  </h2>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                    <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 mr-2">
                      {SELF_TAUGHT_JOURNEY.period}
                    </span>
                    {SELF_TAUGHT_JOURNEY.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SELF_TAUGHT_JOURNEY.areas.map((area) => (
                      <div
                        key={area}
                        className="px-3.5 py-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-500/25 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        {area}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-black/[0.06] dark:border-white/[0.08]">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-2">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    Formal Education
                  </div>
                  <h2
                    id="education-heading"
                    className="font-display font-bold text-xl text-zinc-950 dark:text-zinc-50 mb-4"
                  >
                    Academic Background
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.degree}
                        className="p-4 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-black/[0.06] dark:border-white/[0.08]"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                            {edu.status}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                            {edu.period}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-sm text-zinc-950 dark:text-zinc-50 mt-2">
                          {edu.degree}
                        </h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          {edu.institution}
                        </p>
                        {edu.note && (
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                            {edu.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-black/[0.06] dark:border-white/[0.08]">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-400 mb-3">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    Verified Certifications
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.title}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-black/[0.06] dark:border-white/[0.08]"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {cert.title}
                          </p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                            {cert.issuer}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
                          {cert.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <FeaturedRepos />
      </PageTransition>
    </main>
  );
}
