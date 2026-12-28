"use client";

import { useEffect } from "react";

/* The kit's scripts (public/assets, tasteskill 2.5.1): nav, forms, effects, moments, hovers, the hero's
   loop and the diagram. They change the DOM, so they load only after React has hydrated the page; each
   starts itself on import. Internal links are plain <a>, so every page is a full load and runs them once. */
const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

export function KitScripts() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
