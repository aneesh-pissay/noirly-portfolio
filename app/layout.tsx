import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { THEME_BOOT, THEME_CSS } from "@/lib/themes";
import { getPortfolioContent } from "@/lib/content/server";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS, SHOW_PROJECTS } from "@/lib/site";
import "./globals.css";

const epilogue = localFont({
  src: "../public/fonts/epilogue-latin.woff2",
  weight: "400 700",
  variable: "--font-text",
});


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1116" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolioContent();
  const title = `${profile.name} — ${profile.role} | Noirly Portfolio`;
  const description =
    "Full Stack Engineer with 5+ years building web and mobile apps with React, Next.js, React Native and TypeScript. Works with .NET and Azure in production, and Node.js and MongoDB in independent projects.";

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
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [content, headerList] = await Promise.all([getPortfolioContent(), headers()]);
  const nonce = headerList.get("x-nonce") ?? undefined;
  const { profile, allProjects } = content;
  // The header is a client component: what it is given ends up in the page source, so hidden projects stay out.
  const menu = SHOW_PROJECTS ? allProjects.map(({ slug, title }) => ({ slug, title })) : [];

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
    // THEME_BOOT sets the mode and accent on <html> before React hydrates.
    <html lang="en" className={epilogue.variable} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SiteHeader name={profile.name} projects={menu} showBuilding={SHOW_BUILDING} showProjects={SHOW_INDEPENDENT_PROJECTS} />
        <main id="top">{children}</main>
        <SiteFooter profile={profile} />
      </body>
    </html>
  );
}
