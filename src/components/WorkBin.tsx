"use client";

import { useMemo, useRef, useState } from "react";
import { WORKS, WORK_FILTERS, type Work } from "@/data/works";
import { T } from "./ModeProvider";

export function WorkBin({ mediaBase }: { mediaBase: string }) {
  const [filter, setFilter] = useState<string>("all");
  const [current, setCurrent] = useState<Work>(WORKS[0]);
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const list = useMemo(() => WORKS.filter((w) => filter === "all" || w.cat === filter), [filter]);
  const src = (w: Work) => (mediaBase ? `${mediaBase.replace(/\/$/, "")}/${w.file}` : `/media/${w.file}`);

  function pick(w: Work) {
    setCurrent(w);
    setStarted(true);
    // let React swap the src, then play (user gesture is still active)
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  }

  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <header className="sec-head">
        <h2 id="work-h"><T k="work.title" /></h2>
        <p><T k="work.sub" /></p>
      </header>

      <div className="bin-layout">
        <div className="program">
          <div className={`program-screen${current.portrait ? " portrait" : ""}`}>
            {started ? (
              <video
                ref={video}
                key={current.id}
                src={src(current)}
                poster={`/posters/${current.poster}`}
                controls
                playsInline
                autoPlay
                preload="metadata"
                {...(current.confidential
                  ? { controlsList: "nodownload noremoteplayback", disablePictureInPicture: true, onContextMenu: (e: React.MouseEvent) => e.preventDefault() }
                  : {})}
              />
            ) : (
              <button type="button" className="poster-btn" onClick={() => pick(current)} aria-label={`Play ${current.title}`}>
                <img src={`/posters/${current.poster}`} alt="" />
                <span className="play-badge" aria-hidden="true">▶</span>
              </button>
            )}
            {current.confidential && started && (
              <div className="wm" aria-hidden="true">
                CONFIDENTIAL · Ministry of Awqaf AI Center
                <small>Viewing only. Not authorized for publication, download or redistribution.</small>
              </div>
            )}
          </div>
          <div className="program-info">
            <h3>{current.title}</h3>
            <p className="meta">{current.catLabel} · {current.year} · {current.duration}</p>
            <p>{current.blurb}</p>
            <ul className="tags">{current.tools.map((x) => <li key={x}>{x}</li>)}</ul>
            {current.confidential && (
              <p className="conf-note" role="note">
                <strong><T k="work.conf.title" />.</strong> <T k="work.conf.body" />
              </p>
            )}
          </div>
        </div>

        <aside className="bin" aria-label="Clip bin">
          <div className="bin-filters" role="group" aria-label="Filter work">
            {WORK_FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
          <ul className="bin-list">
            {list.map((w) => (
              <li key={w.id}>
                <button type="button" className={`bin-item${current.id === w.id ? " on" : ""}`} aria-current={current.id === w.id} onClick={() => pick(w)} aria-label={w.title}>
                  <img src={`/posters/${w.poster}`} alt="" loading="lazy" />
                  <span className="bin-text">
                    <b>{w.title}</b>
                    <small>{w.catLabel} · {w.duration}{w.confidential ? " · Confidential" : ""}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

