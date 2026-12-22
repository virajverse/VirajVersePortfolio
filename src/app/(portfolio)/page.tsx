import React from "react";
import Hero from "@/components/v2/hero";
import WorkShowcase from "@/components/v2/work-showcase";
import CapabilitiesBento from "@/components/v2/capabilities-bento";
import ExperienceBand from "@/components/v2/experience-band";
import ContactCta from "@/components/v2/contact-cta";
import { loadPublicProjects } from "@/lib/public-projects";

export const revalidate = 60;

export default async function HomePage() {
  const projects = await loadPublicProjects();

  return (
    <main id="main-content" className="bg-[var(--canvas)]">
      <Hero projectCount={projects.length} />
      <WorkShowcase projects={projects} />
      <CapabilitiesBento />
      <ExperienceBand />
      <ContactCta />
    </main>
  );
}
