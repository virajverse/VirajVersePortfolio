import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";

const STORAGE_BUCKET = "media";
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"]);

async function ensurePublicMediaBucket(): Promise<void> {
  const { data: buckets, error: listErr } = await supabaseAdmin.storage.listBuckets();
  if (!listErr && buckets?.some((b) => b.name === STORAGE_BUCKET)) {
    return;
  }
  const { error: createErr } = await supabaseAdmin.storage.createBucket(STORAGE_BUCKET, {
    public: true,
    fileSizeLimit: MAX_UPLOAD_BYTES,
  });
  if (createErr && !createErr.message.toLowerCase().includes("already exists")) {
    throw new Error(`Storage bucket setup failed: ${createErr.message}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isAdminAuthorized(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const rawProjectId = String(formData.get("projectId") || "general");
    const safeProjectId = rawProjectId
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .slice(0, 60) || "general";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ error: "Only JPG, PNG, WEBP, GIF images are allowed" }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: "Image exceeds 10 MB maximum size" }, { status: 400 });
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "png";
    const safeName = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()
      .slice(0, 40) || "asset";
    const objectPath = `${safeProjectId}/${safeName}-${Date.now()}.${ext}`;

    await ensurePublicMediaBucket();

    const buffer = Buffer.from(await file.arrayBuffer());
    const { error: uploadError } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, buffer, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: `Supabase upload error: ${uploadError.message}` }, { status: 500 });
    }

    const { data: pub } = supabaseAdmin.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
    return NextResponse.json({
      success: true,
      path: pub.publicUrl,
      storage: "supabase",
      objectPath,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    console.error("Upload error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
