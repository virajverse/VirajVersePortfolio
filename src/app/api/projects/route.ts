import { NextRequest, NextResponse } from "next/server";
import staticProjects from "@/data/projects.json";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";

const STATIC_META_MAP = new Map(staticProjects.map((p) => [p.id, p]));

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("projects")
      .select("*")
      .order("order", { ascending: true });

    if (error || !data || data.length === 0) {
      return NextResponse.json(staticProjects);
    }

    // Enrich Supabase rows cleanly with local fallback metadata (e.g. impact badges)
    const enriched = data.map((row) => {
      const localMeta = STATIC_META_MAP.get(row.id);
      return {
        ...row,
        impact: localMeta?.impact ?? row.highlights?.[0]?.heading ?? row.category,
      };
    });
    return NextResponse.json(enriched);
  } catch {
    return NextResponse.json(staticProjects);
  }
}

export async function POST(req: NextRequest) {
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

  const payload = {
    id,
    title,
    category: String(body.category || "AI & Agents").trim(),
    description: String(body.description || "").trim(),
    live,
    github: body.github ? String(body.github).trim() : null,
    imageSrc: String(body.imageSrc || "").trim(),
    screenshots: Array.isArray(body.screenshots) ? body.screenshots : [],
    skills: Array.isArray(body.skills) ? body.skills : [],
    highlights: Array.isArray(body.highlights) ? body.highlights : [],
    order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
  };

  const { data, error } = await supabaseAdmin
    .from("projects")
    .upsert(payload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true, project: data });
}

export async function DELETE(req: NextRequest) {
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
  return NextResponse.json({ success: true });
}
