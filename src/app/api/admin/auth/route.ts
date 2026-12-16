import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminSessionCookie,
  clearAdminSessionCookie,
  isAdminAuthorized,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { authenticated: false, error: "Server ADMIN_PASSWORD is not configured" },
        { status: 500 }
      );
    }

    const { password } = await req.json();
    if (!verifyAdminPassword(String(password ?? ""))) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid password" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authenticated: true });
    attachAdminSessionCookie(res);
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Authentication failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  if (isAdminAuthorized(req)) {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false, loggedOut: true });
  clearAdminSessionCookie(res);
  return res;
}
