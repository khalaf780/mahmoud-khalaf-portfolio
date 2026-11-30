import { createHash, randomBytes } from "node:crypto";

const EPHEMERAL_SALT = randomBytes(32).toString("hex");

// Hash the visitor IP with a server-only salt (or per-boot cryptographic ephemeral salt).
// The raw IP is never stored anywhere.
export function hashIp(ip: string, salt = process.env.IP_HASH_SALT || EPHEMERAL_SALT): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex"); // 64 hex chars (matches the DB CHECK)
}

export function clientIp(headers: Headers): string {
  const candidate =
    headers.get("x-vercel-forwarded-for")?.split(",")[0] ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0] ??
    "0.0.0.0";
  return candidate.replace(/[^\x20-\x7E]/g, "").trim().slice(0, 64) || "0.0.0.0";
}
