import { NextRequest } from "next/server";
import { z } from "zod";
import { isAdminAuthorized, isSameOriginRequest } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase";

const MessageSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(5).max(5000),
});

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  const { data, error } = await supabaseAdmin
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data, { headers: { "Cache-Control": "no-store" } });
}

const RATE_LIMIT_WINDOW = 5 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return Response.json({ error: "Forbidden origin" }, { status: 403 });
    }

    const ip = getClientIp(req);
    if (!checkRateLimit(`contact-msg:${ip}`, MAX_REQUESTS, RATE_LIMIT_WINDOW)) {
      return Response.json(
        { error: "Too many messages sent. Please wait 5 minutes before trying again." },
        { status: 429 }
      );
    }

    const raw = await req.json();
    const parsed = MessageSchema.safeParse(raw);
    if (!parsed.success) {
      return Response.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin.from("contact_messages").insert([
      {
        full_name: parsed.data.fullName,
        email: parsed.data.email,
        message: parsed.data.message,
      },
    ]);

    if (error) return Response.json({ error: "Failed to save message." }, { status: 500 });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return Response.json({ error: "Forbidden origin" }, { status: 403 });
  }
  if (!isAdminAuthorized(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return Response.json({ error: "id is required" }, { status: 400 });

  const { error } = await supabaseAdmin
    .from("contact_messages")
    .delete()
    .eq("id", id);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ success: true });
}
