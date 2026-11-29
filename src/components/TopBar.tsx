"use client";

import { useEffect, useState } from "react";
import { T, useMode } from "./ModeProvider";

export function TopBar() {
  const { mode, setMode } = useMode();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`topbar${solid ? " solid" : ""}`}>
      <a className="logo" href="#top" aria-label="Mahmoud Khalaf, home">
        <svg viewBox="0 0 100 100" width="32" height="32" aria-hidden="true">
          <defs>
            <linearGradient id="mkSky" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <polygon points="50,4 91,27 91,73 50,96 9,73 9,27" fill="#0B162F" stroke="url(#mkSky)" strokeWidth="4.5" />
          <polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="none" stroke="#D4A373" strokeWidth="1.4" opacity="0.75" />
          <path d="M25 69V32H33.5L46 50.5L58.5 32H66.5V69H58.5V45.5L46 63.5L33.5 45.5V69H25Z" fill="#F1F5F9" />
          <path d="M62 50L77 32H85L69.5 50.5L85.5 69H76.5L62 50Z" fill="url(#mkSky)" />
          <circle cx="50" cy="21" r="3" fill="#D4A373" />
        </svg>
        <span>Mahmoud Khalaf</span>
      </a>
      <nav aria-label="Main" className="topnav">
        <a href="#work"><T k="nav.work" /></a>
        <a href="#code"><T k="nav.code" /></a>
        <a href="#journey"><T k="nav.journey" /></a>
        <a href="#skills"><T k="nav.skills" /></a>
      </nav>
      <div className="topright">
        <div className="voice" role="group" aria-label="Voice">
          <button type="button" aria-pressed={mode === "formal"} onClick={() => setMode("formal")}>Formal</button>
          <button type="button" aria-pressed={mode === "masry"} onClick={() => setMode("masry")} lang="ar">مصري</button>
        </div>
        <a className="btn solid-btn" href="#contact"><T k="nav.contact" /></a>
      </div>
    </header>
  );
}
