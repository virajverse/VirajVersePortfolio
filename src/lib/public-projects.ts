import { createClient } from "@supabase/supabase-js";
import type { PortfolioProject } from "@/components/v2/types";
import { VERIFIED_PROJECTS } from "@/data/verified-projects";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const PROJECT_SELECT_COLUMNS = [
  "id",
  "title",
  "category",
  "description",
  "live",
  "github",
  "imageSrc",
  "screenshots",
  "skills",
  "highlights",
  "order",
  "role",
  "timeline",
  "specs",
  "problemStatement",
  "architectureSummary",
  "architectureLayers",
  "techStackGroups",
  "individualContribution",
  "challengesAndSolutions",
  "results",
  "showSpectraMetricAudit",
  "isPublicRepo",
].join(",");

// Dedicated server-only cached reader for public portfolio catalog pages.
// Supabase (Admin Panel) is the sole source of truth when connected and populated.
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

function normalizeDbProject(row: Record<string, unknown>): PortfolioProject {
  const rawGithub = typeof row.github === "string" && row.github.trim() ? row.github.trim() : null;
  const isPublicRepo = Boolean(row.isPublicRepo);
  const publicGithub = isPublicRepo && rawGithub ? rawGithub : null;

  return {
    id: String(row.id ?? ""),
    title: String(row.title ?? row.id ?? ""),
    category: String(row.category ?? "Project"),
    description: String(row.description ?? ""),
    live: String(row.live ?? "#"),
    github: publicGithub,
    isPublicRepo,
    repoVisibility: publicGithub ? "public" : "private",
    imageSrc: typeof row.imageSrc === "string" && row.imageSrc.trim() ? row.imageSrc.trim() : null,
    screenshots: Array.isArray(row.screenshots) ? (row.screenshots as string[]) : [],
    skills: Array.isArray(row.skills) ? (row.skills as string[]) : [],
    specs: Array.isArray(row.specs) ? (row.specs as string[]) : [],
    highlights: Array.isArray(row.highlights) ? (row.highlights as PortfolioProject["highlights"]) : [],
    order: typeof row.order === "number" ? row.order : 99,
    role: typeof row.role === "string" && row.role.trim() ? row.role.trim() : undefined,
    timeline: typeof row.timeline === "string" && row.timeline.trim() ? row.timeline.trim() : undefined,
    problemStatement:
      typeof row.problemStatement === "string" && row.problemStatement.trim()
        ? row.problemStatement.trim()
        : undefined,
    architectureSummary:
      typeof row.architectureSummary === "string" && row.architectureSummary.trim()
        ? row.architectureSummary.trim()
        : undefined,
    architectureLayers: Array.isArray(row.architectureLayers)
      ? (row.architectureLayers as PortfolioProject["architectureLayers"])
      : [],
    techStackGroups: Array.isArray(row.techStackGroups)
      ? (row.techStackGroups as PortfolioProject["techStackGroups"])
      : [],
    individualContribution: Array.isArray(row.individualContribution)
      ? (row.individualContribution as string[])
      : [],
    challengesAndSolutions: Array.isArray(row.challengesAndSolutions)
      ? (row.challengesAndSolutions as PortfolioProject["challengesAndSolutions"])
      : [],
    results: Array.isArray(row.results) ? (row.results as PortfolioProject["results"]) : [],
    showSpectraMetricAudit: Boolean(row.showSpectraMetricAudit),
  };
}

export async function loadPublicProjects(): Promise<PortfolioProject[]> {
  if (!supabasePublicRead) {
    return VERIFIED_PROJECTS;
  }
  try {
    const { data, error } = await supabasePublicRead
      .from("projects")
      .select(PROJECT_SELECT_COLUMNS)
      .order("order", { ascending: true });

    if (error || !data || data.length === 0) {
      return VERIFIED_PROJECTS;
    }

    return (data as unknown as Record<string, unknown>[])
      .filter((row) => Boolean(row?.id))
      .map(normalizeDbProject);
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
