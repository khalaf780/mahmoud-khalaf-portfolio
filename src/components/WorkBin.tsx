"use client";

import { useMemo, useRef, useState } from "react";
import { WORKS, WORK_FILTERS, type Work } from "@/data/works";
import { asset } from "@/lib/media";
import { T } from "./ModeProvider";

export function WorkBin({ mediaBase }: { mediaBase: string }) {
  const [filter, setFilter] = useState<string>("all");
  const [current, setCurrent] = useState<Work>(WORKS[0]);
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const list = useMemo(() => WORKS.filter((w) => filter === "all" || w.cat === filter), [filter]);
  const isLocked = (w: Work) => Boolean(w.confidential || !w.file);
  const src = (w: Work) => {
    if (!w.file) return "";
    return mediaBase ? `${mediaBase.replace(/\/$/, "")}/${w.file}` : asset(`/media/${w.file}`);
  };

  function pick(w: Work) {
    setCurrent(w);
    if (isLocked(w)) {
      setStarted(false);
      return;
    }
    setStarted(true);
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
          <div className={`program-stage${current.portrait ? " is-portrait" : ""}`}>
            <div className={`program-screen${current.portrait ? " portrait" : ""}`}>
              {isLocked(current) ? (
                <div className="nda-stage">
                  <img className="nda-poster" src={asset(`/posters/${current.poster}`)} alt="" />
                  <div className="nda-lock">
                    <span className="nda-badge">🔒 <T k="work.nda.badge" /></span>
                    <h4><T k="work.nda.heading" /></h4>
                    <p><T k="work.nda.desc" /></p>
                    <a className="btn primary" href="#contact"><T k="work.nda.cta" /></a>
                  </div>
                </div>
              ) : started ? (
                <>
                  <video
                    ref={video}
                    key={current.id}
                    src={src(current)}
                    poster={asset(`/posters/${current.poster}`)}
                    controls
                    playsInline
                    autoPlay
                    preload="metadata"
                    controlsList="nodownload noremoteplayback"
                    disablePictureInPicture
                    onContextMenu={(e: React.MouseEvent) => e.preventDefault()}
                  />
                  <div className="wm-corner" aria-hidden="true">Mahmoud Khalaf · khalaf780.github.io</div>
                </>
              ) : (
                <button type="button" className="poster-btn" onClick={() => pick(current)} aria-label={`Play ${current.title}`}>
                  <img src={asset(`/posters/${current.poster}`)} alt="" />
                  <span className="play-badge" aria-hidden="true">▶</span>
                </button>
              )}
            </div>
          </div>
          <div className="program-info">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h3>{current.title}</h3>
              {current.portrait && <span className="ratio-pill">9:16 Vertical Reel</span>}
            </div>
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
                <button type="button" className={`bin-item${current.id === w.id ? " on" : ""}${w.portrait ? " portrait-item" : ""}`} aria-current={current.id === w.id} onClick={() => pick(w)} aria-label={w.title}>
                  <span className={`bin-thumb${w.portrait ? " portrait" : ""}`}>
                    <img src={asset(`/posters/${w.poster}`)} alt="" loading="lazy" />
                    {w.portrait && <em>9:16</em>}
                  </span>
                  <span className="bin-text">
                    <b>{w.title}</b>
                    <small>{w.catLabel} · {w.duration}{w.confidential ? " · 🔒 Interview Preview Only" : ""}</small>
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
