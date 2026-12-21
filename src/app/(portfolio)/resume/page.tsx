import type { Metadata } from "next";
import PageTransition from "@/components/v2/motion/page-transition";
import ResumeStudio from "@/components/v2/resume-studio";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Preview and download Viraj Srivastav's resume in two formats: ATS-Friendly CV (2-page selectable text PDF) or Fancy Designed Resume (1-page visual PDF).",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Resume | ${config.author}`,
    description:
      "Framed live previews with instant downloads for both the ATS-Friendly CV and Designed Resume PDF.",
    url: `${config.site}/resume`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume | ${config.author}`,
    description:
      "Download Viraj Srivastav's ATS-Friendly CV or Designed Resume PDF.",
    images: ["/assets/seo/og-image.png"],
  },
};

export default function ResumePage() {
  return (
    <main className="bg-[var(--canvas)] min-h-screen">
      <PageTransition>
        <ResumeStudio />
      </PageTransition>
    </main>
  );
}
