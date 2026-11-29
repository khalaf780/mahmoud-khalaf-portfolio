import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Anon (publishable) key + Row Level Security: the database itself decides what a visitor may do.
let client: SupabaseClient | null | undefined;

export function supabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return client;
}

export function hasSupabase(): boolean {
  return supabase() !== null;
}

// ---- Development fallback so the whole flow is testable without any account ----
type Row = Record<string, unknown> & { created_at: string };
const mem = { contact: [] as Row[], guest: [] as Row[] };

export const devStore = {
  enabled: () => process.env.NODE_ENV !== "production" && !hasSupabase(),
  addContact(row: Record<string, unknown>) {
    mem.contact.push({ ...row, created_at: new Date().toISOString() });
  },
  addGuest(row: Record<string, unknown>) {
    // in dev entries are auto-approved so the UI can be exercised end to end
    mem.guest.push({ ...row, approved: true, created_at: new Date().toISOString() });
  },
  guests(): Row[] {
    return [...mem.guest].reverse().slice(0, 30);
  },
  recent(table: "contact" | "guest", ipHash: string, minutes = 60): number {
    const since = Date.now() - minutes * 60_000;
    return mem[table].filter((r) => r.ip_hash === ipHash && Date.parse(r.created_at) > since).length;
  }
};
