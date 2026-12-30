import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { SECTIONS, gotoHome } from "./helpers";

test("home renders every section without page errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await gotoHome(page);
  for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toBeAttached();
  expect(errors).toEqual([]);
});

test("the hero introduces a full stack and AI engineer", async ({ page }) => {
  await gotoHome(page);
  const hero = page.locator(".hero");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(
    "Building scalable web, mobile, and AI-powered products",
  );
  await expect(hero.getByText("Full Stack & AI Engineer · 5+ years")).toBeVisible();
  await expect(hero.getByText("RAG pipelines, agent workflows")).toBeVisible();
  await expect(hero.getByRole("link", { name: "See the experience" })).toBeVisible();
});

test("the resume button shows only when the file exists", async ({ page }) => {
  await gotoHome(page);
  const button = page.getByRole("link", { name: "Download resume" });
  if (existsSync("public/resume.pdf")) await expect(button).toHaveAttribute("href", "/resume.pdf");
  else await expect(button).toHaveCount(0);
});

test("the contact form is gone, and so is every link to it", async ({ page, request }) => {
  await gotoHome(page);
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator('a[href*="contact-form"]')).toHaveCount(0);
  expect((await request.post("/api/contact", { multipart: { name: "x" } })).status()).toBe(404);
});

test("the footer keeps the contact links and the privacy policy", async ({ page }) => {
  await gotoHome(page);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Email" })).toHaveAttribute("href", /^mailto:/);
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /github\.com/);
  await expect(footer.getByRole("link", { name: /privacy policy/ })).toBeVisible();
});

for (const path of ["/", "/projects/noirly-messenger/privacy-policy"]) {
  test(`every internal link on ${path} works`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
    const origin = new URL(page.url()).origin;
    for (const href of new Set(hrefs.filter((h) => h.startsWith(origin)))) {
      const url = new URL(href);
      const response = await request.get(url.pathname);
      expect(response.status(), href).toBe(200);
      if (url.hash) expect(await response.text(), href).toContain(`id="${url.hash.slice(1)}"`);
    }
  });
}

test("no freelance wording in the page or its metadata", async ({ page }) => {
  const response = await page.goto("/");
  const html = (await response!.text()).toLowerCase();
  for (const word of ["budget", "mvp", "freelanc", "what you need", "client project"]) {
    expect(html, word).not.toContain(word);
  }
});

for (const [from, to] of [
  ["/contact", "/#contact"],
  ["/about", "/#about"],
  ["/skills", "/#stack"],
  ["/projects", "/work"],
] as const) {
  test(`old URL ${from} redirects to ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}$`));
  });
}

test("the theme control switches light and dark, and remembers", async ({ page }) => {
  await gotoHome(page);
  const html = page.locator("html");
  await page.getByRole("button", { name: "Theme and colour" }).click();
  await page.getByRole("radio", { name: "Dark" }).click();
  await expect(html).toHaveAttribute("data-mode", "dark");
  await page.getByRole("radio", { name: "Light" }).click();
  await expect(html).toHaveAttribute("data-mode", "light");
  await page.getByRole("radio", { name: "Dark" }).click();
  await page.reload();
  await expect(html).toHaveAttribute("data-mode", "dark");
});
