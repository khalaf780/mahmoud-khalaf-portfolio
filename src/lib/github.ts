const GITHUB_USER_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

export function safeGithubUser(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  return GITHUB_USER_RE.test(trimmed) ? trimmed : null;
}

export type RepoStats = {
  name: string;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  url: string;
};

// Server-side fetch with ISR: GitHub is called at most once an hour, never from the browser.
export async function getRepoStats(): Promise<Record<string, RepoStats>> {
  const user = safeGithubUser(process.env.GITHUB_USERNAME);
  if (!user) return {};
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "mahmoud-portfolio" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, {
      headers,
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 }
    });
    if (!res.ok) return {};
    const list = (await res.json()) as Array<{
      name: string; stargazers_count: number; forks_count: number; language: string | null; pushed_at: string; html_url: string; fork: boolean;
    }>;
    const out: Record<string, RepoStats> = {};
    for (const r of list) {
      if (r.fork) continue;
      out[r.name] = { name: r.name, stars: r.stargazers_count, forks: r.forks_count, language: r.language, pushedAt: r.pushed_at, url: r.html_url };
    }
    return out;
  } catch {
    return {};
  }
}

export function demoUrl(repo: string): string | null {
  const user = safeGithubUser(process.env.GITHUB_USERNAME);
  return user ? `https://${user.toLowerCase()}.github.io/${encodeURIComponent(repo)}/` : null;
}

export function repoUrl(repo: string): string | null {
  const user = safeGithubUser(process.env.GITHUB_USERNAME);
  return user ? `https://github.com/${encodeURIComponent(user)}/${encodeURIComponent(repo)}` : null;
}
