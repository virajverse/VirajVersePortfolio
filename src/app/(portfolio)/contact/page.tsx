import type { Metadata } from "next";
import ContactCta from "@/components/v2/contact-cta";
import ProtectedPhone from "@/components/v2/protected-phone";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Viraj Srivastav for AI systems engineering, SaaS architecture, and full-stack product builds.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${config.author}`,
    description:
      "Open to AI systems roles, full-stack product engineering, and technical collaborations.",
    url: `${config.site}/contact`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${config.author}`,
    description:
      "Open to AI systems roles, full-stack product engineering, and technical collaborations.",
    images: ["/assets/seo/og-image.png"],
  },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-[var(--canvas)] min-h-[82vh]">
      <ContactCta />
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={`mailto:${config.email}`}
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-zinc-500">Email</div>
              <div className="text-sm font-medium text-zinc-950 dark:text-zinc-100 truncate">
                {config.email}
              </div>
            </div>
          </a>
          <ProtectedPhone variant="card" />
          <a
            href={config.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition"
          >
            <FaLinkedin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] font-mono text-zinc-500">LinkedIn</div>
              <div className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                in/viraj-srivastav
              </div>
            </div>
          </a>
          <a
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition"
          >
            <FaGithub className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] font-mono text-zinc-500">GitHub</div>
              <div className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                @virajverse
              </div>
            </div>
          </a>
        </div>
      </section>
    </main>
  );
}
