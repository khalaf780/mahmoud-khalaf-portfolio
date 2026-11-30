import { NextResponse } from "next/server";

const RATE_BUCKETS = new Map<string, number[]>();
const MAX_TRACKED_KEYS = 4096;

/**
 * Blocks cross-origin POST/CSRF requests using Fetch Metadata & Origin headers.
 */
export function verifySameOrigin(req: Request): NextResponse | null {
  const secSite = req.headers.get("sec-fetch-site");
  if (secSite && secSite !== "same-origin" && secSite !== "none") {
    return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  }

  const origin = req.headers.get("origin");
  if (origin) {
    const rawHost = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
    const expectedHost = rawHost.split(",")[0]?.trim().toLowerCase();
    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (!expectedHost || originHost !== expectedHost) {
        return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
    }
  }

  return null;
}

/**
 * Enforces Content-Type: application/json and caps request body size before parsing
 * to prevent memory-exhaustion DoS attacks.
 */
export async function readSafeJson(
  req: Request,
  maxBytes = 16_384
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  const ct = (req.headers.get("content-type") ?? "").toLowerCase();
  if (!ct.includes("application/json")) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "unsupported_media_type" }, { status: 415 })
    };
  }

  const lenHeader = req.headers.get("content-length");
  if (lenHeader && Number(lenHeader) > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 })
    };
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "bad_body" }, { status: 400 })
    };
  }

  if (Buffer.byteLength(raw, "utf8") > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 })
    };
  }

  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 })
    };
  }
}

/**
 * Bounded sliding-window rate limiter protecting API routes before DB network calls.
 */
export function isRateLimited(bucket: string, ipHash: string, limit: number, windowMs = 3_600_000): boolean {
  const now = Date.now();
  const key = `${bucket}:${ipHash}`;
  const cutoff = now - windowMs;
  const prev = (RATE_BUCKETS.get(key) ?? []).filter((ts) => ts > cutoff);

  if (prev.length >= limit) {
    RATE_BUCKETS.set(key, prev);
    return true;
  }

  if (!RATE_BUCKETS.has(key) && RATE_BUCKETS.size >= MAX_TRACKED_KEYS) {
    const oldestKey = RATE_BUCKETS.keys().next().value;
    if (oldestKey) RATE_BUCKETS.delete(oldestKey);
  }

  prev.push(now);
  RATE_BUCKETS.set(key, prev);
  return false;
}
