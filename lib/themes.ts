/** Light and dark mode and the accent colour, chosen in the header (components/site/ThemeControl.tsx).
 *
 *  The page's colours are the kit's palette tokens (--p-* in app/layout.tsx, --ground-* in system.css);
 *  dark mode and each accent only swap those tokens, so every section, fragment and effect follows.
 *  Each accent passes 4.5:1 as text on the page ground in its mode. The taste skill bans violet in the
 *  page's own colours, so master's Soft Violet is not offered. */

export type Mode = "light" | "dark" | "system";

export type Accent = {
  id: string;
  name: string;
  light: { accent: string; ink: string };
  dark: { accent: string; ink: string };
};

export const ACCENTS: Accent[] = [
  { id: "blue", name: "Ocean blue", light: { accent: "#2456d6", ink: "#ffffff" }, dark: { accent: "#7ca6ff", ink: "#06121f" } },
  { id: "gold", name: "Warm gold", light: { accent: "#6a5400", ink: "#ffffff" }, dark: { accent: "#ffe66d", ink: "#1a1600" } },
  { id: "forest", name: "Forest green", light: { accent: "#036548", ink: "#ffffff" }, dark: { accent: "#34d399", ink: "#052e1f" } },
  { id: "coral", name: "Coral ember", light: { accent: "#a8380a", ink: "#ffffff" }, dark: { accent: "#ff8a7a", ink: "#2a0a06" } },
  { id: "teal", name: "Deep teal", light: { accent: "#0c6660", ink: "#ffffff" }, dark: { accent: "#2dd4bf", ink: "#042f2e" } },
  { id: "rose", name: "Rose quartz", light: { accent: "#a80f34", ink: "#ffffff" }, dark: { accent: "#fb7185", ink: "#2a0610" } },
];

export const DEFAULT_ACCENT = "blue";
export const MODE_KEY = "ap-mode";
export const ACCENT_KEY = "ap-accent";

const tokens = (a: { accent: string; ink: string }) =>
  `--p-accent: ${a.accent}; --p-accent-ink: ${a.ink}; --p-action: ${a.accent}; --p-action-ink: ${a.ink};`;

/** Loaded after the dealt :root tokens; html[...] outranks :root, so these win when set. */
export const THEME_CSS = [
  `html[data-mode="dark"] {
  color-scheme: dark;
  --p-bg: #1b1b18; --p-surface: #24241f; --p-ink: #e6e5e0; --p-muted: #a3a29a;
  --p-inv-bg: #121210; --p-inv-surface: #1b1b18; --p-inv-ink: #e6e5e0; --p-inv-muted: #9e9d99;
  --p-inv-accent: #e6e5e0; --p-inv-accent-ink: #121210; --p-inv-action: #e6e5e0; --p-inv-action-ink: #121210;
  ${tokens(ACCENTS[0].dark)}
}`,
  `html[data-mode="dark"][data-ground="sage"] {
  --ground-bg: #2a3127; --ground-surface: #343c31; --ground-ink: #e3e8de; --ground-muted: #aab3a4; --ground-accent: #9dbb93;
}`,
  ...ACCENTS.map((a) => `html[data-accent="${a.id}"] { ${tokens(a.light)} }`),
  ...ACCENTS.map((a) => `html[data-mode="dark"][data-accent="${a.id}"] { ${tokens(a.dark)} }`),
].join("\n");

/** Runs in <head> before the first paint, so a stored choice never flashes the other mode. */
export const THEME_BOOT = `try{var d=document.documentElement,m=localStorage.getItem("${MODE_KEY}"),a=localStorage.getItem("${ACCENT_KEY}");` +
  `if(m!=="light"&&m!=="dark")m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";` +
  `d.dataset.mode=m;d.dataset.tone=m;if(${JSON.stringify(ACCENTS.map((a) => a.id))}.indexOf(a)>-1)d.dataset.accent=a}catch(e){}`;
