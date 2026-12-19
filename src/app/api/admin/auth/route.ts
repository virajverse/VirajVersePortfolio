import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminSessionCookie,
  clearAdminSessionCookie,
  isAdminAuthorized,
  isSameOriginRequest,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { authenticated: false, error: "Forbidden origin" },
        { status: 403, headers: NO_STORE }
      );
    }

    const ip = getClientIp(req);
    if (!checkRateLimit(`admin-login:${ip}`, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS)) {
      return NextResponse.json(
        {
          authenticated: false,
          error: "Too many sign-in attempts. Please wait 15 minutes.",
        },
        { status: 429, headers: NO_STORE }
      );
    }

    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { authenticated: false, error: "Server ADMIN_PASSWORD is not configured" },
        { status: 500, headers: NO_STORE }
      );
    }

    let body: { password?: unknown; turnstileToken?: unknown };
    try {
      body = (await req.json()) as { password?: unknown; turnstileToken?: unknown };
    } catch {
      return NextResponse.json(
        { authenticated: false, error: "Invalid request payload" },
        { status: 400, headers: NO_STORE }
      );
    }

    const humanVerified = await verifyTurnstileToken(
      body?.turnstileToken,
      "admin-login",
      req
    );
    if (!humanVerified) {
      return NextResponse.json(
        { authenticated: false, error: "Security verification failed. Please retry." },
        { status: 403, headers: NO_STORE }
      );
    }

    if (!verifyAdminPassword(String(body?.password ?? ""))) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid password" },
        { status: 401, headers: NO_STORE }
      );
    }

    const res = NextResponse.json({ authenticated: true }, { headers: NO_STORE });
    attachAdminSessionCookie(res);
    return res;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Authentication failed" },
      { status: 500, headers: NO_STORE }
    );
  }
}

export async function GET(req: NextRequest) {
  if (isAdminAuthorized(req)) {
    return NextResponse.json({ authenticated: true }, { headers: NO_STORE });
  }
  return NextResponse.json({ authenticated: false }, { status: 401, headers: NO_STORE });
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403, headers: NO_STORE });
  }
  const res = NextResponse.json(
    { authenticated: false, loggedOut: true },
    { headers: NO_STORE }
  );
  clearAdminSessionCookie(res);
  return res;
}
