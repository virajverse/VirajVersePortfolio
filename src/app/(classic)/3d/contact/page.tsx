import type { Metadata } from "next";
import React from "react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/data/config";
import Classic3DSubpageShell from "@/components/v2/classic-3d-subpage-shell";
import ProtectedPhone from "@/components/v2/protected-phone";

export const metadata: Metadata = {
  title: `Contact | ${config.author}`,
  description:
    "Get in touch with Viraj Srivastav for AI systems engineering, SaaS architecture, and full-stack product builds.",
  robots: { index: false, follow: true },
};

export default function Classic3DContactPage() {
  return (
    <Classic3DSubpageShell>
      <section className="min-h-screen pt-28 pb-20 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-display tracking-tight text-slate-900 dark:text-zinc-100">
            Let&apos;s Work Together
          </h1>
          <p className="mt-3 text-sm md:text-base text-slate-600 dark:text-zinc-400 max-w-xl mx-auto">
            Available for AI agent systems, multi-tenant SaaS architecture, and full-stack product engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Message</CardTitle>
              <CardDescription>
                Messages are saved directly to my inbox, or email{" "}
                <a
                  href={`mailto:${config.email}`}
                  className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {config.email}
                </a>
                .
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-slate-200 dark:border-slate-800 h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Direct Channels</CardTitle>
              <CardDescription>Reach me fastest on these links.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition"
              >
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="truncate">{config.email}</span>
              </a>
              <ProtectedPhone variant="sidebar" />
              <a
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition"
              >
                <FaLinkedin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={config.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition"
              >
                <FaGithub className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>GitHub</span>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </Classic3DSubpageShell>
  );
}
