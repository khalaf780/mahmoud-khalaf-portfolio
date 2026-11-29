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
  const user = process.env.GITHUB_USERNAME;
  if (!user) return {};
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "mahmoud-portfolio" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, {
      headers,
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
  const user = process.env.GITHUB_USERNAME;
  return user ? `https://${user.toLowerCase()}.github.io/${repo}/` : null;
}

export function repoUrl(repo: string): string | null {
  const user = process.env.GITHUB_USERNAME;
  return user ? `https://github.com/${user}/${repo}` : null;
}
