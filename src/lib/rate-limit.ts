import type { NextRequest } from "next/server";

type Bucket = number[];
const buckets = new Map<string, Bucket>();
const MAX_KEYS = 500;

export function getClientIp(req: NextRequest | Request): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstHop = forwarded.split(",")[0]?.trim();
    if (firstHop) return firstHop;
  }

  return "unknown";
}

function pruneBuckets(now: number, maxWindowMs: number): void {
  if (buckets.size < MAX_KEYS) return;
  buckets.forEach((timestamps, key) => {
    const active = timestamps.filter((t) => now - t < maxWindowMs);
    if (active.length === 0) {
      buckets.delete(key);
    } else {
      buckets.set(key, active);
    }
  });
}

/**
 * Sliding-window in-memory rate limiter with bounded bucket pruning.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  pruneBuckets(now, windowMs);

  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= maxRequests) {
    buckets.set(key, recent);
    return false;
  }
  recent.push(now);
  buckets.set(key, recent);
  return true;
}
