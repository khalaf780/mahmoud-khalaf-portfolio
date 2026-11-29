"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { COPY, t, type CopyKey, type Mode } from "@/lib/copy";

type Ctx = { mode: Mode; setMode: (m: Mode) => void };
const ModeCtx = createContext<Ctx>({ mode: "formal", setMode: () => {} });

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("formal");

  // Read the saved voice after mount so server and first client render match.
  useEffect(() => {
    const saved = localStorage.getItem("voice");
    if (saved === "masry" || saved === "formal") setModeState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    localStorage.setItem("voice", m);
  }, []);

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ModeCtx.Provider value={value}>{children}</ModeCtx.Provider>;
}

export const useMode = () => useContext(ModeCtx);

// <T k="hero.title" /> renders the copy in the active voice. Arabic text gets rtl direction automatically.
export function T({ k }: { k: CopyKey }) {
  const { mode } = useMode();
  const isAr = mode === "masry";
  return (
    <span lang={isAr ? "ar" : "en"} dir={isAr ? "rtl" : "ltr"} className={isAr ? "ar" : undefined}>
      {t(k, mode)}
    </span>
  );
}

export function useT() {
  const { mode } = useMode();
  return (k: CopyKey) => COPY[k][mode];
}
