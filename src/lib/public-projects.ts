import { createClient } from "@supabase/supabase-js";
import type { PortfolioProject } from "@/components/v2/types";
import {
  mergeWithVerifiedProject,
  VERIFIED_PROJECTS,
} from "@/data/verified-projects";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Dedicated server-only cached reader for public portfolio catalog pages.
// Supabase (Admin Panel) is ALWAYS the source of truth for order, title, cover image, screenshots,
// description, live URL, github URL, skills, and highlights.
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

    // Preserve exact Supabase Admin Panel order & every admin-editable field!
    return data
      .filter((row) => Boolean(row?.id))
      .map((row) => mergeWithVerifiedProject(row as PortfolioProject));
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
  if (idx !== -1) {
    return {
      project: list[idx],
      prev: idx > 0 ? list[idx - 1] : null,
      next: idx < list.length - 1 ? list[idx + 1] : null,
      index: idx + 1,
      total: list.length,
    };
  }

  // Fallback for direct links like /projects/infinity-scraper if not a separate row in Supabase
  const fallback = VERIFIED_PROJECTS.find((p) => p.id === slug);
  if (!fallback) return null;
  return {
    project: fallback,
    prev: null,
    next: null,
    index: 1,
    total: 1,
  };
}
