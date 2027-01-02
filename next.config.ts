import type { NextConfig } from "next";
import { existsSync } from "fs";
import path from "path";
import { SHOW_PROJECTS } from "./lib/site";

const polyfillPath = path.join(process.cwd(), "lib/modern-polyfill.js");

const r2Host = process.env.R2_PUBLIC_URL
  ? new URL(process.env.R2_PUBLIC_URL).hostname
  : undefined;

const polyfillStub = "./lib/modern-polyfill.js";

const nextConfig: NextConfig = {
  // Checked at build time, because public/ is not on disk for the server on Vercel.
  // After adding or removing public/resume.pdf, rebuild (or restart `next dev`).
  env: {
    HAS_RESUME: existsSync(path.join(process.cwd(), "public", "resume.pdf")) ? "1" : "",
  },
  // Vercel packages the build itself via its adapter; the standalone copy step
  // there fails because Turbopack doesn't emit .next/next-server.js.nft.json.
  // Keep standalone for self-hosting (`npm start`).
  output: process.env.VERCEL ? undefined : "standalone",
  // The old standalone pages were folded into the home page and /work. Keep
  // their URLs working for anyone with a bookmark or an old search result.
  // `/projects` is matched exactly so /projects/noirly-messenger/* still serves.
  // The project redirects are temporary (307), so no browser or search engine keeps
  // them once the projects are shown again (lib/site.ts).
  async redirects() {
    return [
      ...(SHOW_PROJECTS
        ? [{ source: "/projects", destination: "/work", permanent: false }]
        : [
            { source: "/projects", destination: "/", permanent: false },
            { source: "/work", destination: "/", permanent: false },
          ]),
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/skills", destination: "/#stack", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
  transpilePackages: ["@noirly-dev/ui"],
  experimental: {
    optimizePackageImports: ["@mdi/js", "@mdi/react"],
  },
  turbopack: {
    // @noirly-dev/ui is linked from ../noirly-ui (its unstyled branch), which
    // sits outside this folder; Turbopack only reads files under its root.
    root: path.join(process.cwd(), ".."),
    resolveAlias: {
      "../build/polyfills/polyfill-module": polyfillStub,
      "next/dist/build/polyfills/polyfill-module": polyfillStub,
    },
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "../build/polyfills/polyfill-module": polyfillPath,
      "next/dist/build/polyfills/polyfill-module": polyfillPath,
    };
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "noirly-calculator.aneesh-pissay.in",
      },
      { protocol: "http", hostname: "localhost", pathname: "/**" },
      { protocol: "http", hostname: "127.0.0.1", pathname: "/**" },
      ...(r2Host
        ? [{ protocol: "https" as const, hostname: r2Host, pathname: "/**" }]
        : []),
    ],
  },
};

export default nextConfig;
