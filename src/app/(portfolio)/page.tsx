import React from "react";
import Hero from "@/components/v2/hero";
import WorkShowcase from "@/components/v2/work-showcase";
import CapabilitiesBento from "@/components/v2/capabilities-bento";
import ExperienceBand from "@/components/v2/experience-band";
import ContactCta from "@/components/v2/contact-cta";
import { PortfolioProject } from "@/components/v2/types";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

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

export default async function HomePage() {
  const projects = await loadProjects();

  return (
    <main className="bg-[var(--canvas)]">
      <Hero projectCount={projects.length} />
      <WorkShowcase projects={projects} />
      <CapabilitiesBento />
      <ExperienceBand />
      <ContactCta />
    </main>
  );
}
