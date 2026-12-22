import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import MotionProvider from "@/components/v2/motion/motion-provider";
import OpeningCurtain from "@/components/v2/motion/opening-curtain";
import ScrollProgress from "@/components/v2/motion/scroll-progress";
import CommandPalette from "@/components/v2/command-palette";
import SectionIndicator from "@/components/v2/section-indicator";
import PortfolioVersionSwitcher from "@/components/v2/portfolio-version-switcher";
import ResumeDownloadModal from "@/components/v2/resume-download-modal";
import SiteHeader from "@/components/v2/site-header";
import SiteFooter from "@/components/v2/site-footer";
import { config } from "@/data/config";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: {
    default: `${config.author} | Full-Stack & AI Systems Engineer`,
    template: `%s | ${config.author}`,
  },
  description: config.description.long,
  keywords: config.keywords,
  applicationName: "VirajVerse Portfolio",
  authors: [{ name: config.author, url: config.site }],
  creator: config.author,
  publisher: config.author,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: config.site,
    siteName: "VirajVerse Portfolio",
    title: `${config.author} | Full-Stack & AI Systems Engineer`,
    description: config.description.short,
    images: [
      {
        url: "/assets/seo/og-image.png",
        width: 1200,
        height: 630,
        alt: "Viraj Srivastav — Full-Stack & AI Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@fearless_devx",
    title: `${config.author} | Full-Stack & AI Systems Engineer`,
    description: config.description.short,
    images: ["/assets/seo/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: "Q9OWA222XCXGIXpxBySFscrdZg8dJHFg1O_ogmKbxTY",
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${config.site}/#person`,
      name: config.author,
      url: config.site,
      image: `${config.site}/assets/logo.png`,
      email: `mailto:${config.email}`,
      jobTitle: "Full-Stack & AI Systems Engineer",
      homeLocation: {
        "@type": "Place",
        name: "Delhi, India",
      },
      worksFor: [
        {
          "@type": "Organization",
          name: "Jupsoft Systems",
          url: "https://jupsoft.com",
        },
        {
          "@type": "Organization",
          name: "Taliyo Technologies",
          url: "https://taliyotechnologies.com",
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "School of Open Learning, University of Delhi",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
        "NestJS",
        "PostgreSQL",
        "Supabase",
        "Redis",
        "Multi-Tenant SaaS",
        "Model Context Protocol (MCP)",
        "AI Agents",
        "Docker",
        "AWS",
      ],
      sameAs: [
        config.social.github,
        config.social.linkedin,
        config.social.twitter,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${config.site}/#website`,
      url: config.site,
      name: "VirajVerse Portfolio",
      description: config.description.short,
      publisher: { "@id": `${config.site}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${config.site}/#profilepage`,
      url: config.site,
      name: `${config.author} | Portfolio`,
      mainEntity: { "@id": `${config.site}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)] selection:bg-indigo-600/15 selection:text-indigo-700 dark:selection:bg-indigo-400/25 dark:selection:text-indigo-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-950 focus:text-white dark:focus:bg-white dark:focus:text-zinc-950 focus:text-xs focus:font-semibold focus:shadow-lg"
            >
              Skip to main content
            </a>
            <ScrollProgress />
            <OpeningCurtain />
            <CommandPalette />
            <TooltipProvider>
              <SiteHeader />
              <div className="flex-1">{children}</div>
              <SiteFooter />
            </TooltipProvider>
            <SectionIndicator />
            <PortfolioVersionSwitcher />
            <ResumeDownloadModal />
          </MotionProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
