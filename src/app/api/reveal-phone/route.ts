import { NextRequest } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

const rateCache = new Map<string, number[]>();
const RATE_WINDOW_MS = 60 * 1000;
const MAX_ATTEMPTS = 12;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateCache.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) {
    rateCache.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateCache.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = req.headers.get("cf-connecting-ip")?.trim() || forwarded || "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many verification attempts. Try again shortly." },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  let body: { token?: unknown };
  try {
    body = (await req.json()) as { token?: unknown };
  } catch {
    return Response.json(
      { ok: false, error: "Verification failed" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const verified = await verifyTurnstileToken(body?.token, "reveal-phone", req);
  if (!verified) {
    return Response.json(
      { ok: false, error: "Verification failed" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const phone = process.env.CONTACT_PHONE?.trim();
  if (!phone) {
    return Response.json(
      { ok: false, error: "Phone number is not configured" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  return Response.json(
    { ok: true, phone },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
