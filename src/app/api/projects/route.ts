import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthorized, isSameOriginRequest } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const ArchitectureLayerSchema = z.object({
  label: z.string().trim().min(1).max(120),
  items: z.array(z.string().trim().min(1).max(160)).max(20),
  accent: z.enum(["indigo", "emerald", "amber", "zinc"]).optional(),
});

const TechGroupSchema = z.object({
  group: z.string().trim().min(1).max(120),
  items: z.array(z.string().trim().min(1).max(160)).max(30),
});

const ChallengeSolutionSchema = z.object({
  challenge: z.string().trim().min(1).max(1000),
  solution: z.string().trim().min(1).max(1200),
});

const MetricResultSchema = z.object({
  value: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(120),
  detail: z.string().trim().max(400),
});

const HighlightSchema = z.object({
  heading: z.string().trim().max(200),
  points: z.array(z.string().trim().max(1000)).max(30),
});

function sanitizeStringArray(input: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(input)) return [];
  return input
    .map((item) => String(item ?? "").trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeOptionalText(input: unknown, maxLen: number): string | null {
  if (input === null || input === undefined) return null;
  const trimmed = String(input).trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : null;
}

function isSafeHttpOrRelativeUrl(value: string): boolean {
  const v = value.trim();
  if (!v) return true;
  if (v.startsWith("/") && !v.startsWith("//")) return true;
  try {
    const parsed = new URL(v);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("projects")
      .select("*")
      .order("order", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const enriched = (data ?? []).map((row) => ({
      ...row,
      impact: row.highlights?.[0]?.heading ?? row.category,
    }));
    return NextResponse.json(enriched);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load projects";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const id = String(body.id || "").trim();
  const title = String(body.title || "").trim();
  const live = String(body.live || "").trim();

  if (!id || !title) {
    return NextResponse.json({ error: "Project ID and Title are required." }, { status: 400 });
  }
  if (!live) {
    return NextResponse.json(
      { error: "Live or Demo/Repo URL is required (database constraint: live not null)." },
      { status: 400 }
    );
  }

  const rawLive = String(body.live || "").trim();
  const rawGithub = body.github ? String(body.github).trim() : "";
  const rawImageSrc = String(body.imageSrc || "").trim();
  if (
    !isSafeHttpOrRelativeUrl(rawLive) ||
    !isSafeHttpOrRelativeUrl(rawGithub) ||
    !isSafeHttpOrRelativeUrl(rawImageSrc)
  ) {
    return NextResponse.json(
      { error: "URLs must use http://, https://, or a relative / path." },
      { status: 400 }
    );
  }

  const safeScreenshots = Array.isArray(body.screenshots)
    ? body.screenshots
        .map((s: unknown) => String(s ?? "").trim())
        .filter((s: string) => s && isSafeHttpOrRelativeUrl(s))
    : [];

  const safeHighlights = Array.isArray(body.highlights)
    ? body.highlights
        .map((h: unknown) => {
          const parsed = HighlightSchema.safeParse(h);
          if (!parsed.success) return null;
          const points = parsed.data.points.filter(Boolean);
          if (!parsed.data.heading && points.length === 0) return null;
          return { heading: parsed.data.heading, points };
        })
        .filter((item: { heading: string; points: string[] } | null): item is { heading: string; points: string[] } => item !== null)
    : [];

  const safeArchitectureLayers = Array.isArray(body.architectureLayers)
    ? body.architectureLayers
        .map((raw: unknown) => {
          const candidate =
            raw && typeof raw === "object"
              ? {
                  label: String((raw as Record<string, unknown>).label ?? "").trim(),
                  items: sanitizeStringArray((raw as Record<string, unknown>).items, 20, 160),
                  accent: (raw as Record<string, unknown>).accent,
                }
              : raw;
          const parsed = ArchitectureLayerSchema.safeParse(candidate);
          return parsed.success ? parsed.data : null;
        })
        .filter((item: z.infer<typeof ArchitectureLayerSchema> | null): item is z.infer<typeof ArchitectureLayerSchema> => item !== null)
    : [];

  const safeTechStackGroups = Array.isArray(body.techStackGroups)
    ? body.techStackGroups
        .map((raw: unknown) => {
          const candidate =
            raw && typeof raw === "object"
              ? {
                  group: String((raw as Record<string, unknown>).group ?? "").trim(),
                  items: sanitizeStringArray((raw as Record<string, unknown>).items, 30, 160),
                }
              : raw;
          const parsed = TechGroupSchema.safeParse(candidate);
          return parsed.success ? parsed.data : null;
        })
        .filter((item: z.infer<typeof TechGroupSchema> | null): item is z.infer<typeof TechGroupSchema> => item !== null)
    : [];

  const safeChallengesAndSolutions = Array.isArray(body.challengesAndSolutions)
    ? body.challengesAndSolutions
        .map((raw: unknown) => {
          const parsed = ChallengeSolutionSchema.safeParse(raw);
          return parsed.success ? parsed.data : null;
        })
        .filter((item: z.infer<typeof ChallengeSolutionSchema> | null): item is z.infer<typeof ChallengeSolutionSchema> => item !== null)
    : [];

  const safeResults = Array.isArray(body.results)
    ? body.results
        .map((raw: unknown) => {
          const parsed = MetricResultSchema.safeParse(raw);
          return parsed.success ? parsed.data : null;
        })
        .filter((item: z.infer<typeof MetricResultSchema> | null): item is z.infer<typeof MetricResultSchema> => item !== null)
    : [];

  const payload = {
    id,
    title,
    category: String(body.category || "AI & Agents").trim(),
    description: String(body.description || "").trim(),
    live: rawLive,
    github: rawGithub || null,
    imageSrc: rawImageSrc,
    screenshots: safeScreenshots,
    skills: sanitizeStringArray(body.skills, 60, 80),
    highlights: safeHighlights,
    order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
    role: sanitizeOptionalText(body.role, 180),
    timeline: sanitizeOptionalText(body.timeline, 100),
    specs: sanitizeStringArray(body.specs, 3, 60),
    problemStatement: sanitizeOptionalText(body.problemStatement, 4000),
    architectureSummary: sanitizeOptionalText(body.architectureSummary, 4000),
    architectureLayers: safeArchitectureLayers,
    techStackGroups: safeTechStackGroups,
    individualContribution: sanitizeStringArray(body.individualContribution, 20, 1000),
    challengesAndSolutions: safeChallengesAndSolutions,
    results: safeResults,
    showSpectraMetricAudit: Boolean(body.showSpectraMetricAudit),
    isPublicRepo: Boolean(body.isPublicRepo),
  };

  const { data, error } = await supabaseAdmin
    .from("projects")
    .upsert(payload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  revalidateTag("projects");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${id}`);
  revalidatePath("/sitemap");
  return NextResponse.json({ success: true, project: data });
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { error } = await supabaseAdmin.from("projects").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  revalidateTag("projects");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${id}`);
  revalidatePath("/sitemap");
  return NextResponse.json({ success: true });
}
