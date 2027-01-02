/** Light and dark mode and the accent colour, chosen in the header (components/site/ThemeControl.tsx).
 *
 *  The neutrals follow the app-ui-styles skill: its Business palette in light mode, its Libraries and Demo
 *  palette in dark mode. Each accent passes 4.5:1 as text on every ground of its mode. */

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

const tokens = (a: { accent: string; ink: string }) => `--accent: ${a.accent}; --accent-ink: ${a.ink};`;

/** The closing field keeps the deep light-mode accent in both modes: a full screen of the bright one would glare. */
const band = (a: Accent) => `--band: ${a.light.accent}; --band-ink: ${a.light.ink};`;

/** html[...] outranks :root, so a stored mode or accent wins over the defaults. */
export const THEME_CSS = [
  `:root {
  color-scheme: light;
  --bg: #ffffff; --canvas: #e8edf4; --card: #ffffff; --ink: #111827; --muted: #4b5563; --line: #d5dce6; --line-strong: #7d8899;
  ${tokens(ACCENTS[0].light)} ${band(ACCENTS[0])}
}`,
  `html[data-mode="dark"] {
  color-scheme: dark;
  --bg: #0e1116; --canvas: #161b22; --card: #1f2630; --ink: #e6edf3; --muted: #a3afbd; --line: #323c49; --line-strong: #748195;
  ${tokens(ACCENTS[0].dark)}
}`,
  ...ACCENTS.map((a) => `html[data-accent="${a.id}"] { ${tokens(a.light)} ${band(a)} }`),
  ...ACCENTS.map((a) => `html[data-mode="dark"][data-accent="${a.id}"] { ${tokens(a.dark)} }`),
].join("\n");

/** Runs in <head> before the first paint, so a stored choice never flashes the other mode. */
export const THEME_BOOT = `try{var d=document.documentElement,m=localStorage.getItem("${MODE_KEY}"),a=localStorage.getItem("${ACCENT_KEY}");` +
  `if(m!=="light"&&m!=="dark")m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";` +
  `d.dataset.mode=m;if(${JSON.stringify(ACCENTS.map((a) => a.id))}.indexOf(a)>-1)d.dataset.accent=a}catch(e){}`;
