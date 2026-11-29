import { createHash } from "node:crypto";

// Hash the visitor IP with a server-only salt. The raw IP is never stored.
export function hashIp(ip: string, salt = process.env.IP_HASH_SALT ?? "dev-salt"): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex"); // 64 hex chars (matches the DB CHECK)
}

export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "0.0.0.0";
}
