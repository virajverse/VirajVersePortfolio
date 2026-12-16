import { NextRequest, NextResponse } from "next/server";
import staticProjects from "@/data/projects.json";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * Syncs the confirmed 10 flagship records from src/data/projects.json directly into Supabase,
 * optionally pruning stale legacy entries not belonging to the confirmed lineup.
 */
export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const pruneLegacy = body?.pruneLegacy !== false;
    const validIds = new Set(staticProjects.map((p) => p.id));

    if (pruneLegacy) {
      const { data: existingRows, error: fetchErr } = await supabaseAdmin
        .from("projects")
        .select("id");
      if (fetchErr) {
        return NextResponse.json({ error: fetchErr.message }, { status: 500 });
      }
      const staleIds = (existingRows ?? []).map((r) => r.id).filter((id) => !validIds.has(id));
      if (staleIds.length > 0) {
        const { error: delErr } = await supabaseAdmin
          .from("projects")
          .delete()
          .in("id", staleIds);
        if (delErr) {
          return NextResponse.json({ error: delErr.message }, { status: 500 });
        }
      }
    }

    const dbPayloads = staticProjects.map((p, idx) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      description: p.description,
      live: p.live,
      github: p.github || null,
      imageSrc: p.imageSrc || "",
      screenshots: Array.isArray(p.screenshots) ? p.screenshots : [],
      skills: Array.isArray(p.skills) ? p.skills : [],
      highlights: Array.isArray(p.highlights) ? p.highlights : [],
      order: typeof p.order === "number" ? p.order : idx + 1,
    }));

    const { data, error } = await supabaseAdmin
      .from("projects")
      .upsert(dbPayloads)
      .select()
      .order("order", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      syncedCount: data?.length ?? dbPayloads.length,
      projects: data,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Sync failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
