"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ACCENTS, ACCENT_KEY, DEFAULT_ACCENT, MODE_KEY, type Mode } from "@/lib/themes";

const MODES: { id: Mode; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

const dark = () => window.matchMedia("(prefers-color-scheme: dark)");

function apply(mode: Mode, accent: string) {
  const d = document.documentElement;
  const resolved = mode === "system" ? (dark().matches ? "dark" : "light") : mode;
  d.dataset.mode = resolved;
  if (accent === DEFAULT_ACCENT) delete d.dataset.accent;
  else d.dataset.accent = accent;
}

function read(): { mode: Mode; accent: string } {
  try {
    const m = localStorage.getItem(MODE_KEY);
    const a = localStorage.getItem(ACCENT_KEY);
    return {
      mode: m === "light" || m === "dark" ? m : "system",
      accent: ACCENTS.some((x) => x.id === a) ? (a as string) : DEFAULT_ACCENT,
    };
  } catch {
    return { mode: "system", accent: DEFAULT_ACCENT };
  }
}

export function ThemeControl() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("system");
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    const s = read();
    // localStorage is only readable after hydration, so the saved choice arrives in one extra render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(s.mode);
    setAccent(s.accent);
  }, []);

  // "System" follows the operating system while the page is open
  useEffect(() => {
    if (mode !== "system") return;
    const mq = dark();
    const on = () => apply("system", accent);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [mode, accent]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("pointerdown", away);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  // the latest choice, read at click time: two quick clicks never undo each other
  const cur = useRef<{ mode: Mode; accent: string }>({ mode: "system", accent: DEFAULT_ACCENT });
  useEffect(() => {
    cur.current = { mode, accent };
  }, [mode, accent]);

  const choose = useCallback((next: { mode?: Mode; accent?: string }) => {
    const m = next.mode ?? cur.current.mode;
    const a = next.accent ?? cur.current.accent;
    cur.current = { mode: m, accent: a };
    setMode(m);
    setAccent(a);
    apply(m, a);
    try {
      localStorage.setItem(MODE_KEY, m);
      localStorage.setItem(ACCENT_KEY, a);
    } catch {
      /* private browsing: the choice lasts for this page only */
    }
  }, []);

  return (
    <div className="theme" ref={root}>
      <button
        ref={button}
        type="button"
        className="icon-button"
        aria-label="Theme and colour"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 2a7 7 0 0 1 0 14z" fill="currentColor" />
        </svg>
      </button>
      <div className="theme__panel" id={panelId} role="dialog" aria-label="Theme and colour" hidden={!open}>
        <p className="theme__label" id={`${panelId}-mode`}>Mode</p>
        <div className="theme__modes" role="radiogroup" aria-labelledby={`${panelId}-mode`}>
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              className="theme__mode"
              onClick={() => choose({ mode: m.id })}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="theme__label" id={`${panelId}-accent`}>Accent</p>
        <div className="theme__accents" role="radiogroup" aria-labelledby={`${panelId}-accent`}>
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={accent === a.id}
              aria-label={a.name}
              title={a.name}
              className="theme__swatch"
              style={{ ["--sw-l" as string]: a.light.accent, ["--sw-d" as string]: a.dark.accent }}
              onClick={() => choose({ accent: a.id })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
