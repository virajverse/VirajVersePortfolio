import { createClient } from "@supabase/supabase-js";
import type { PortfolioProject } from "@/components/v2/types";
import {
  mergeWithVerifiedProject,
  VERIFIED_PROJECTS,
} from "@/data/verified-projects";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Dedicated server-only cached reader for public portfolio catalog pages.
// Always enriches with VERIFIED_PROJECTS and falls back cleanly when Supabase env vars are absent.
const supabasePublicRead =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          fetch: (input, init) =>
            fetch(input, { ...init, next: { revalidate: 60, tags: ["projects"] } }),
        },
      })
    : null;

export async function loadPublicProjects(): Promise<PortfolioProject[]> {
  if (!supabasePublicRead) {
    return VERIFIED_PROJECTS;
  }
  try {
    const { data, error } = await supabasePublicRead
      .from("projects")
      .select("id,title,category,description,live,github,imageSrc,screenshots,skills,highlights,order")
      .order("order", { ascending: true });

    if (error || !data || data.length === 0) {
      return VERIFIED_PROJECTS;
    }

    const dbMap = new Map<string, Partial<PortfolioProject> & { id: string }>();
    for (const row of data) {
      if (row?.id) dbMap.set(row.id, row as PortfolioProject);
    }

    // Preserve verified order first, enriching with any DB screenshots/highlights
    const merged: PortfolioProject[] = VERIFIED_PROJECTS.map((vp) => {
      const dbRow = dbMap.get(vp.id);
      if (dbRow) {
        dbMap.delete(vp.id);
        return mergeWithVerifiedProject(dbRow);
      }
      return vp;
    });

    // Append any extra custom projects stored only in Supabase
    for (const extra of Array.from(dbMap.values())) {
      merged.push(mergeWithVerifiedProject(extra));
    }

    return merged;
  } catch {
    return VERIFIED_PROJECTS;
  }
}

export async function loadProjectBySlug(slug: string): Promise<{
  project: PortfolioProject;
  prev: PortfolioProject | null;
  next: PortfolioProject | null;
  index: number;
  total: number;
} | null> {
  const list = await loadPublicProjects();
  const idx = list.findIndex((p) => p.id === slug);
  if (idx === -1) return null;

  return {
    project: list[idx],
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
    index: idx + 1,
    total: list.length,
  };
}
