import type { Metadata } from "next";
import WorkShowcase from "@/components/v2/work-showcase";
import PageTransition from "@/components/v2/motion/page-transition";
import { PortfolioProject } from "@/components/v2/types";
import { supabaseAdmin } from "@/lib/supabase";
import { config } from "@/data/config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore production AI systems, multi-tenant SaaS platforms, MCP servers, and engineering case studies built by Viraj Srivastav.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects | ${config.author}`,
    description:
      "10 shipped systems across AI agents, multi-tenant SaaS, telemetry, EdTech, and computer vision.",
    url: `${config.site}/projects`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${config.author}`,
    description:
      "10 shipped systems across AI agents, multi-tenant SaaS, telemetry, EdTech, and computer vision.",
    images: ["/assets/seo/og-image.png"],
  },
};

async function loadProjects(): Promise<PortfolioProject[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("projects")
      .select("id,title,category,description,live,github,imageSrc,screenshots,skills,order")
      .order("order", { ascending: true });
    if (error || !data) return [];
    return data as PortfolioProject[];
  } catch {
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await loadProjects();

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects | ${config.author}`,
    url: `${config.site}/projects`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${config.site}/projects/${p.id}`,
      })),
    },
  };

  return (
    <main className="bg-[var(--canvas)] min-h-[80vh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />
      <PageTransition>
        <WorkShowcase
          projects={projects}
          showSearch
          heading="All Projects"
          subheading="Filter by category or search across titles, architectures, and verified technologies."
        />
      </PageTransition>
    </main>
  );
}
