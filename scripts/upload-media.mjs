// Uploads the videos in public/media to the public Supabase Storage bucket "portfolio-media".
// Run on YOUR machine only:   npm run media:upload
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local (the service key never goes to Vercel or git).
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

function loadEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnv(".env.local");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = "portfolio-media";
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.");
  process.exit(1);
}

const dir = path.join("public", "media");
const files = readdirSync(dir).filter((f) => f.endsWith(".mp4"));
if (!files.length) {
  console.error("No .mp4 files in public/media.");
  process.exit(1);
}

for (const f of files) {
  const body = readFileSync(path.join(dir, f));
  const res = await fetch(`${url}/storage/v1/object/${bucket}/${f}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "video/mp4", "x-upsert": "true", "cache-control": "max-age=31536000" },
    body
  });
  console.log(res.ok ? "uploaded" : `FAILED (${res.status})`, f, `${(body.length / 1048576).toFixed(1)} MB`);
  if (!res.ok) console.log(await res.text());
}
console.log(`\nSet NEXT_PUBLIC_MEDIA_BASE_URL=${url}/storage/v1/object/public/${bucket}`);
