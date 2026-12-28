import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "playwright-report/**",
      "test-results/**",
      // Copied-in tooling and the design kit: not this app's source.
      ".agents/**",
      ".claude/**",
      ".design-sync/**",
      ".ds-sync/**",
      ".taste-skill/**",
      "ds-bundle/**",
      "public/assets/**",
    ],
  },
  {
    rules: {
      // Internal links are plain <a> on purpose: the kit's scripts run once per full page load
      // (components/site/KitScripts.tsx).
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  {
    files: ["scripts/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
];

export default eslintConfig;
