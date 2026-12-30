import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { THEME_BOOT, THEME_CSS } from "@/lib/themes";
import { getPortfolioContent } from "@/lib/content/server";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dfdedb",
};

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolioContent();
  const title = `${profile.name} — ${profile.role} | Noirly Portfolio`;
  const description =
    "Full Stack & AI Engineer with 5+ years building scalable web, mobile, and AI-powered applications with React, Next.js, TypeScript, Node.js, MongoDB, AWS, RAG, and MCP.";

  return {
    metadataBase: new URL("https://www.aneesh-pissay.in"),
    // Child pages set a short title ("Work", "Noirly Flow") and inherit the name from the template.
    title: { default: title, template: `%s · ${profile.name}` },
    alternates: { canonical: "/" },
    description,
    icons: {
      icon: [
        { url: "/favicon-light-48.png", type: "image/png", sizes: "48x48", media: "(prefers-color-scheme: light)" },
        { url: "/favicon-dark-48.png", type: "image/png", sizes: "48x48", media: "(prefers-color-scheme: dark)" },
        { url: "/favicon-light-192.png", type: "image/png", sizes: "192x192", media: "(prefers-color-scheme: light)" },
        { url: "/favicon-dark-192.png", type: "image/png", sizes: "192x192", media: "(prefers-color-scheme: dark)" },
      ],
      apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
      title,
      description,
      url: "https://www.aneesh-pissay.in",
      siteName: "Noirly Portfolio",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    manifest: "/manifest.webmanifest",
    other: { "site-kind": "software", "page-type": "software" },
  };
}

/* The dealt palette and pairing, exactly as `start.mjs css --page software --palette stone-blueprint
   --type epilogue --radius sharp` printed it (the kit: public/assets, tasteskill 2.5.1). */
const ROOT_TOKENS = `:root {
  --p-bg: #dfdedb; --p-surface: #d3d2ce; --p-ink: #26251e; --p-muted: #5a5850;
  --p-accent: #2456d6; --p-accent-ink: #ffffff; --p-action: #2456d6; --p-action-ink: #ffffff;
  --p-inv-bg: #26251e; --p-inv-surface: #313029; --p-inv-ink: #dfdedb; --p-inv-muted: #9e9d99;
  --p-inv-accent: #dfdedb; --p-inv-accent-ink: #26251e; --p-inv-action: #dfdedb; --p-inv-action-ink: #26251e;
  --font-display: "Epilogue", system-ui, sans-serif;
  --font-text: "Epilogue", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --ly-scale: 0.97;
}`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [content, headerList] = await Promise.all([getPortfolioContent(), headers()]);
  const nonce = headerList.get("x-nonce") ?? undefined;
  const { profile, allProjects: projects } = content;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "Noirly Portfolio", url: "https://www.aneesh-pissay.in/" },
      {
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.role,
        url: "https://www.aneesh-pissay.in/",
        image: "https://www.aneesh-pissay.in/favicon-light-192.png",
      },
    ],
  };

  return (
    // The kit's scripts set classes on <html> before React hydrates (the hero's entrance guard).
    <html
      lang="en"
      data-type="software"
      data-radius="sharp"
      data-ground="sage"
      data-buttons="pill"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        <link rel="stylesheet" href="/assets/ui/code/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/files/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/pipeline-board/fragment.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/site.css" />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
              "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        {/* Blocking on purpose: it sets the ground before the first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script nonce={nonce} src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/*
          type: software (a full stack and AI engineer; the projects are hidden, lib/site.ts)
          deal: hero centred, nav nav-centre (nav-cards dealt; no photographs, so dealt again), close close-type,
          footer footer-statement, rhythm dark-band, buttons pill, mark wordmark (the client's own logo replaces it),
          ground sage, palette stone-blueprint, type epilogue, radius sharp
          effect: grain-gradient in the hero window (the stack in five groups)
          moments: word-highlight in #approach
        */}
        <SiteHeader profile={profile} projects={projects} />
        <main id="top">{children}</main>
        <SiteFooter profile={profile} projects={projects} />
      </body>
    </html>
  );
}
