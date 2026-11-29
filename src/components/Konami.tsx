"use client";

import { useEffect, useState } from "react";
import { useT } from "./ModeProvider";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

// Easter egg for people who read source code: the Konami code.
export function Konami() {
  const t = useT();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let i = 0;
    const on = (e: KeyboardEvent) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        setShown(true);
        window.setTimeout(() => setShown(false), 4500);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  return shown ? <div className="toast" role="status">{t("toast.konami")}</div> : null;
}
