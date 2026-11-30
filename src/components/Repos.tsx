"use client";

import { useMemo, useState } from "react";
import { PROJECTS, PROJECT_FILTERS, type Project } from "@/data/projects";
import type { RepoStats } from "@/lib/github";
import { asset } from "@/lib/media";
import { T } from "./ModeProvider";

type Props = {
  stats: Record<string, RepoStats>;
  user: string | null;
};

type Overlay = { kind: "demo"; p: Project; url: string } | { kind: "shots"; p: Project } | null;

function ago(iso: string) {
  const d = Math.max(0, Date.now() - Date.parse(iso));
  const days = Math.floor(d / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  const m = Math.floor(days / 30);
  return m < 12 ? `${m}mo ago` : `${Math.floor(m / 12)}y ago`;
}

export function Repos({ stats, user }: Props) {
  const [filter, setFilter] = useState<string>("all");
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [shot, setShot] = useState(0);

  const list = useMemo(() => PROJECTS.filter((p) => filter === "all" || p.track === filter), [filter]);
  const demo = (p: Project) => (p.demoPath ? asset(p.demoPath) : null);
  const source = (p: Project) => (user ? `https://github.com/${user}/${p.repo}` : null);

  return (
    <section className="section" id="code" aria-labelledby="code-h">
      <header className="sec-head">
        <h2 id="code-h"><T k="code.title" /></h2>
        <p><T k="code.sub" /></p>
      </header>

      <div className="bin-filters wide" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>

      <div className="repo-grid">
        {list.map((p) => {
          const s = stats[p.repo];
          const d = demo(p);
          const src = source(p);
          return (
            <article className={`repo${p.featured ? " featured" : ""}`} key={p.repo}>
              {p.shots?.length ? (
                <button type="button" className="repo-shot" onClick={() => { setShot(0); setOverlay({ kind: "shots", p }); }} aria-label={`Open screenshots of ${p.title}`}>
                  <img src={asset(`/shots/${p.shots[0]}`)} alt="" loading="lazy" />
                  {p.shots.length > 1 && <span className="shot-count">{p.shots.length}</span>}
                </button>
              ) : null}
              <div className="repo-body">
                <p className="status">{p.status}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="feat">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <ul className="tags">{p.stack.map((x) => <li key={x}>{x}</li>)}</ul>
                {s && (
                  <p className="live" aria-label="Live GitHub stats">
                    <span title="Stars">★ {s.stars}</span>
                    {s.language && <span>{s.language}</span>}
                    <span>updated {ago(s.pushedAt)}</span>
                  </p>
                )}
                <div className="repo-actions">
                  {d && (
                    <button type="button" className="btn primary" onClick={() => setOverlay({ kind: "demo", p, url: d })}><T k="code.demo" /></button>
                  )}
                  {p.shots?.length ? (
                    <button type="button" className="btn ghost" onClick={() => { setShot(0); setOverlay({ kind: "shots", p }); }}><T k="code.shots" /> ({p.shots.length})</button>
                  ) : null}
                  {src ? <a className="btn" href={src} target="_blank" rel="noopener noreferrer"><T k="code.source" /></a> : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {overlay && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={overlay.p.title} onClick={(e) => e.target === e.currentTarget && setOverlay(null)}>
          <div className="overlay-box">
            <div className="overlay-bar">
              <strong>{overlay.p.title}</strong>
              {overlay.kind === "demo" && <a href={overlay.url} target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a>}
              <button type="button" onClick={() => setOverlay(null)} aria-label="Close">Close</button>
            </div>
            {overlay.kind === "demo" ? (
              <iframe src={overlay.url} title={`${overlay.p.title} live demo`} sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals" />
            ) : (
              <div className="shots">
                <img src={asset(`/shots/${overlay.p.shots![shot]}`)} alt={`${overlay.p.title} screenshot ${shot + 1}`} />
                {overlay.p.shots!.length > 1 && (
                  <div className="shot-nav">
                    <button type="button" onClick={() => setShot((shot - 1 + overlay.p.shots!.length) % overlay.p.shots!.length)} aria-label="Previous screenshot">Previous</button>
                    <span>{shot + 1} / {overlay.p.shots!.length}</span>
                    <button type="button" onClick={() => setShot((shot + 1) % overlay.p.shots!.length)} aria-label="Next screenshot">Next</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
