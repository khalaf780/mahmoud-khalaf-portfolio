export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${cleanPath}`;
}

// Media lives in a public release/storage bucket in production and in /public/media for local dev.
export function mediaUrl(file: string): string {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  return base ? `${base.replace(/\/$/, "")}/${file}` : asset(`/media/${file}`);
}
