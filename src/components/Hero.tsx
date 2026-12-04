"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/media";
import { T } from "./ModeProvider";

const CAPTIONS = ["hero.caption.1", "hero.caption.2", "hero.caption.3"] as const;

const TRACKS = [
  { id: "V1", label: "Video & Edit", kind: "video", href: "#work", clips: [["Premiere & CapCut Ads", 28], ["9:16 UGC · USA", 24], ["AI Drama", 26], ["3D / 2D", 22]] },
  { id: "C1", label: "Systems & Auto", kind: "code", href: "#code", clips: [["Nabd Masr", 26], ["Sallahly", 22], ["Mithaq", 24], ["Automation & Bots", 28]] },
  { id: "M1", label: "AI & Vision", kind: "ml", href: "#code", clips: [["ScamShield AI", 34], ["PlantVillage PyTorch", 38], ["NeuroScan MRI", 28]] }
] as const;

function tc(sec: number) {
  const s = Math.floor(sec);
  const f = Math.floor((sec - s) * 24);
  const p = (n: number) => String(n).padStart(2, "0");
  return `00:00:${p(s)}:${p(f)}`;
}

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [pos, setPos] = useState(0);
  const [time, setTime] = useState(0);
  const [cap, setCap] = useState(0);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const on = () => {
      const d = v.duration || 9;
      setPos(Math.min(100, (v.currentTime / d) * 100));
      setTime(v.currentTime);
      setCap(Math.min(CAPTIONS.length - 1, Math.floor((v.currentTime / d) * CAPTIONS.length)));
    };
    v.addEventListener("timeupdate", on);
    return () => v.removeEventListener("timeupdate", on);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1><T k="hero.title" /></h1>
        <p className="hero-sub"><T k="hero.sub" /></p>
        <div className="hero-actions">
          <a className="btn primary" href="#work"><T k="hero.cta.reel" /></a>
          <a className="btn" href="#code"><T k="hero.cta.code" /></a>
          <a className="btn ghost" href="#contact"><T k="hero.cta.hire" /></a>
        </div>
      </div>

      <div className="monitor" aria-label="Showreel">
        <div className="screen">
          <video
            ref={video}
            src={asset("/hero-loop.mp4")}
            poster={asset("/posters/poster-automotive.jpg")}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
            aria-hidden="true"
          />
          <div className="burned"><T k={CAPTIONS[cap]} /></div>
          <span className="tc" aria-hidden="true">{tc(time)}</span>
        </div>
        <div className="timeline" role="group" aria-label="Skills timeline">
          <div className="ruler" aria-hidden="true">
            {Array.from({ length: 11 }, (_, i) => <i key={i} />)}
          </div>
          {TRACKS.map((tr) => (
            <div className="track" key={tr.id}>
              <span className="tlabel" title={tr.label}>{tr.id}</span>
              <div className="clips">
                {tr.clips.map(([name, w]) => (
                  <a key={name} className={`clip ${tr.kind}`} style={{ flexBasis: `${w}%` }} href={tr.href}>{name}</a>
                ))}
              </div>
            </div>
          ))}
          <div className="playhead" style={{ left: `calc(2.6rem + (100% - 2.6rem) * ${pos / 100})` }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
