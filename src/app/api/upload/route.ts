import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { isAdminAuthorized, isSameOriginRequest } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";

const STORAGE_BUCKET = "media";
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const MAX_IMAGE_WIDTH = 1600;
const WEBP_QUALITY = 80;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/jpg",
]);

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

async function optimizeImageToWebp(
  input: Buffer,
  mimeType: string
): Promise<{ buffer: Buffer; ext: string; contentType: string }> {
  // Keep multi-frame animated GIFs intact so animation is not frozen
  if (mimeType === "image/gif") {
    const meta = await sharp(input, { animated: true }).metadata();
    if ((meta.pages ?? 1) > 1) {
      return { buffer: input, ext: "gif", contentType: "image/gif" };
    }
  }

  const webpBuffer = await sharp(input)
    .rotate()
    .resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toBuffer();

  return { buffer: webpBuffer, ext: "webp", contentType: "image/webp" };
}

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
    }
    if (!isAdminAuthorized(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const rawProjectId = String(formData.get("projectId") || "general");
    const safeProjectId =
      rawProjectId
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, "-")
        .slice(0, 60) || "general";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, GIF images are allowed" },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 10 MB maximum size" },
        { status: 400 }
      );
    }

    const safeName =
      file.name
        .replace(/\.[^/.]+$/, "")
        .replace(/[^a-z0-9]/gi, "-")
        .toLowerCase()
        .slice(0, 40) || "asset";

    const rawBuffer = Buffer.from(await file.arrayBuffer());
    const optimized = await optimizeImageToWebp(rawBuffer, file.type);
    const objectPath = `${safeProjectId}/${safeName}-${Date.now()}.${optimized.ext}`;

    await ensurePublicMediaBucket();

    const { error: uploadError } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, optimized.buffer, {
        contentType: optimized.contentType,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Supabase upload error: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const { data: pub } = supabaseAdmin.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
    return NextResponse.json({
      success: true,
      path: pub.publicUrl,
      storage: "supabase",
      objectPath,
      format: optimized.ext,
      originalBytes: rawBuffer.byteLength,
      optimizedBytes: optimized.buffer.byteLength,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    console.error("Upload error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
