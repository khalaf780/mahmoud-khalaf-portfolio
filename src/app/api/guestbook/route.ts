import { NextResponse } from "next/server";
import { guestbookSchema } from "@/lib/validate";
import { clientIp, hashIp } from "@/lib/ip";
import { isRateLimited, readSafeJson, verifySameOrigin } from "@/lib/request-guard";
import { devStore, supabase } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const db = supabase();
  if (db) {
    const { data, error } = await db
      .from("guestbook_entries")
      .select("id, created_at, display_name, message")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) return NextResponse.json({ entries: [] });
    return NextResponse.json({ entries: data });
  }
  if (devStore.enabled()) return NextResponse.json({ entries: devStore.guests() });
  return NextResponse.json({ entries: [] });
}

export async function POST(req: Request) {
  const csrfErr = verifySameOrigin(req);
  if (csrfErr) return csrfErr;

  const body = await readSafeJson(req, 8_192);
  if (!body.ok) return body.response;

  const parsed = guestbookSchema.safeParse(body.data);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true });

  const ip_hash = hashIp(clientIp(req.headers));
  if (isRateLimited("guest", ip_hash, 3)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const row = { ...data, ip_hash, approved: false };

  const db = supabase();
  if (db) {
    const { error } = await db.from("guestbook_entries").insert(row);
    if (error) {
      const limited = error.message.includes("rate_limit_exceeded");
      return NextResponse.json({ ok: false, error: limited ? "rate_limited" : "db_error" }, { status: limited ? 429 : 502 });
    }
    return NextResponse.json({ ok: true, pending: true });
  }
  if (devStore.enabled()) {
    devStore.addGuest(row);
    return NextResponse.json({ ok: true, pending: false, dev: true });
  }
  return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
}
