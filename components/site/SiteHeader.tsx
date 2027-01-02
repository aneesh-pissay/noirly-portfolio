"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeControl } from "./ThemeControl";

/** The name in columns 1 to 4, the links from column 5 (where every section's content starts), the controls right.
 *  The Work menu shows only when it is given projects (lib/site.ts). */
export function SiteHeader({
  name,
  projects,
  showBuilding,
  showProjects,
}: {
  name: string;
  projects: { slug: string; title: string }[];
  showBuilding: boolean;
  showProjects: boolean;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={open ? "header is-open" : "header"}>
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="wrap">
        <div className="header__bar">
          <a className="brand" href="/#top" onClick={close}>
            <img src="/logo.svg" alt="" width={28} height={28} />
            {name}
          </a>
          <nav className="nav" id="site-nav" aria-label="Main">
            {projects.length > 0 ? (
              <details className="nav__work">
                <summary className="nav__link">Work</summary>
                <ul>
                  {projects.map((p) => (
                    <li key={p.slug}><a href={`/work/${p.slug}`}>{p.title}</a></li>
                  ))}
                  <li><a href="/work">All projects</a></li>
                </ul>
              </details>
            ) : null}
            <a className="nav__link" href="/#experience" onClick={close}>Experience</a>
            {showProjects ? <a className="nav__link" href="/#projects" onClick={close}>Projects</a> : null}
            {showBuilding ? <a className="nav__link" href="/#building" onClick={close}>Building</a> : null}
            <a className="nav__link" href="/#stack" onClick={close}>Stack</a>
            <a className="nav__link" href="/#contact" onClick={close}>Contact</a>
          </nav>
          <div className="header__actions">
            <ThemeControl />
            <button
              ref={toggle}
              className="icon-button nav__toggle"
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d={open ? "M4 4l10 10M14 4L4 14" : "M2 5.5h14M2 12.5h14"} stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
