import type { Metadata } from "next";
import WorkShowcase from "@/components/v2/work-showcase";
import FeaturedRepos from "@/components/v2/featured-repos";
import PageTransition from "@/components/v2/motion/page-transition";
import { loadPublicProjects } from "@/lib/public-projects";
import { config } from "@/data/config";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore 10+ MNC-level engineering case studies spanning multi-tenant SaaS, Model Context Protocol (MCP) servers, AI agents, EdTech marketplaces, and computer vision built by Viraj Srivastav.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects & Case Studies | ${config.author}`,
    description:
      "Problem statements, system architecture diagrams, engineering challenges, and verified codebase metrics.",
    url: `${config.site}/projects`,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects & Case Studies | ${config.author}`,
    description:
      "Problem statements, system architecture diagrams, engineering challenges, and verified codebase metrics.",
    images: ["/assets/seo/og-image.png"],
  },
};

export default async function ProjectsPage() {
  const projects = await loadPublicProjects();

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
    <main id="main-content" className="bg-[var(--canvas)] min-h-[80vh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />
      <PageTransition>
        <WorkShowcase
          projects={projects}
          showSearch
          heading="All Case Studies"
          subheading="Each project includes problem statement, architecture diagram, stack breakdown, individual contribution, challenges & solutions, and verified metrics."
        />
        <FeaturedRepos />
      </PageTransition>
    </main>
  );
}
