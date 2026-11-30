import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validate";
import { clientIp, hashIp } from "@/lib/ip";
import { isRateLimited, readSafeJson, verifySameOrigin } from "@/lib/request-guard";
import { devStore, supabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const csrfErr = verifySameOrigin(req);
  if (csrfErr) return csrfErr;

  const body = await readSafeJson(req, 16_384);
  if (!body.ok) return body.response;

  const parsed = contactSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: pretend success, store nothing

  const ip_hash = hashIp(clientIp(req.headers));
  if (isRateLimited("contact", ip_hash, 5)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const row = { ...data, ip_hash };

  const db = supabase();
  if (db) {
    const { error } = await db.from("contact_messages").insert(row); // RLS insert-only, trigger rate-limits
    if (error) {
      const limited = error.message.includes("rate_limit_exceeded");
      return NextResponse.json({ ok: false, error: limited ? "rate_limited" : "db_error" }, { status: limited ? 429 : 502 });
    }
    return NextResponse.json({ ok: true });
  }

  if (devStore.enabled()) {
    devStore.addContact(row);
    return NextResponse.json({ ok: true, dev: true });
  }

  return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
}
