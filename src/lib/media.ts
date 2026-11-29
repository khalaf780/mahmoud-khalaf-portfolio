// Media lives in a public Supabase Storage bucket in production and in /public/media for local dev.
export function mediaUrl(file: string): string {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  return base ? `${base.replace(/\/$/, "")}/${file}` : `/media/${file}`;
}
