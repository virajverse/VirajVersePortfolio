import type { NextRequest } from "next/server";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;

type SiteverifyResponse = {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

function getExpectedHostnames(): Set<string> {
  return new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((host) => host.trim())
      .filter(Boolean)
  );
}

function getClientIp(req: NextRequest): string | undefined {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwardedFor = req.headers.get("x-forwarded-for");
  if (!forwardedFor) return undefined;

  const firstHop = forwardedFor.split(",")[0]?.trim();
  return firstHop || undefined;
}

export async function verifyTurnstileToken(
  token: unknown,
  expectedAction: string,
  req: NextRequest
): Promise<boolean> {
  if (
    typeof token !== "string" ||
    token.length < 1 ||
    token.length > MAX_TOKEN_LENGTH
  ) {
    return false;
  }

  if (!expectedAction) {
    return false;
  }

  const secret = process.env.TURNSTILE_SECRET?.trim();
  const expectedHostnames = getExpectedHostnames();

  if (!secret || expectedHostnames.size === 0) {
    return false;
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  const remoteip = getClientIp(req);
  if (remoteip) {
    body.set("remoteip", remoteip);
  }

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      return false;
    }

    const result = (await res.json()) as SiteverifyResponse;

    if (
      result?.success !== true ||
      result?.action !== expectedAction ||
      typeof result?.hostname !== "string" ||
      !expectedHostnames.has(result.hostname)
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
