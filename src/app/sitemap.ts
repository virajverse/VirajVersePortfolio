import type { MetadataRoute } from "next";
import { config } from "@/data/config";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: config.site, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${config.site}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${config.site}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${config.site}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  try {
    const { data } = await supabaseAdmin
      .from("projects")
      .select("id, createdAt");

    const projectRoutes: MetadataRoute.Sitemap = (data ?? []).map((p) => ({
      url: `${config.site}/projects/${p.id}`,
      lastModified: p.createdAt ? new Date(p.createdAt) : new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...projectRoutes];
  } catch {
    return staticRoutes;
  }
}
