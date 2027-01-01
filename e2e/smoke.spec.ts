import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { SHOW_PROJECTS } from "../lib/site";
import { SECTIONS, gotoHome } from "./helpers";

test("home renders every section in order, without page errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await gotoHome(page);
  const ids = await page
    .locator("main > section[id], footer[id]")
    .evaluateAll((els) => els.map((el) => el.id));
  expect(ids).toEqual(SHOW_PROJECTS ? ["work", ...SECTIONS] : [...SECTIONS]);
  expect(errors).toEqual([]);
});

test("the hero introduces a full stack developer in the first person", async ({ page }) => {
  await gotoHome(page);
  const hero = page.locator(".hero");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText("I build web and mobile products end to end");
  await expect(hero.getByText("Full Stack Developer · 5+ years")).toBeVisible();
  await expect(hero.getByText("I'm Aneesh, a full stack developer.")).toBeVisible();
  await expect(hero.getByRole("link", { name: "Email me" })).toHaveAttribute("href", /^mailto:/);
  await expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
  await expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /github\.com/);
  await expect(page).toHaveTitle("Aneesh Pissay — Full Stack Developer");
});

test("the hero text shows without any script", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  for (const part of ["h1", ".hero__lead", ".btn-row"]) {
    await expect(page.locator(`.hero ${part}`)).toHaveCSS("opacity", "1");
  }
  await context.close();
});

test("the experience shows three blocks, and nothing is left to fill in", async ({ page }) => {
  await gotoHome(page);
  await expect(page.locator("#experience article h3")).toHaveText([
    "Web and mobile apps",
    "Backend and APIs",
    "Cloud and performance",
  ]);
  await expect(page.locator("body")).not.toContainText(/TODO/);
});

test("currently building shows two labelled items and no links", async ({ page }) => {
  await gotoHome(page);
  const section = page.locator("#building");
  await expect(section.locator("article")).toHaveCount(2);
  await expect(section.locator("article img")).toHaveCount(2);
  await expect(section.getByText("In progress")).toHaveCount(2);
  await expect(section.locator("a")).toHaveCount(0);
  for (const card of await section.locator("article").all()) {
    const tags = await card.locator(".tags li").count();
    expect(tags).toBeGreaterThanOrEqual(3);
    expect(tags).toBeLessThanOrEqual(4);
  }
});

test("the stack lists each tool once", async ({ page }) => {
  await gotoHome(page);
  const tools = await page.locator("#stack li").allInnerTexts();
  expect(new Set(tools).size).toBe(tools.length);
  await expect(page.locator("#stack").getByText("Currently learning")).toBeVisible();
});

test("each course certificate opens its PDF", async ({ page, request }) => {
  await gotoHome(page);
  const links = page.locator("#certificates a");
  await expect(links).toHaveCount(3);
  for (const href of await links.evaluateAll((els) => els.map((el) => el.getAttribute("href")!))) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    expect(response.headers()["content-type"], href).toContain("application/pdf");
  }
  await expect(page.locator("#certificates")).not.toContainText(/certified/i);
});

test("email is the primary button until the resume file exists", async ({ page }) => {
  await gotoHome(page);
  const hero = page.locator(".hero");
  const resume = page.getByRole("link", { name: "Download resume" });
  if (existsSync("public/resume.pdf")) {
    await expect(resume).toHaveAttribute("href", "/resume.pdf");
    await expect(hero.locator(".btn--primary")).toHaveText("Download resume");
  } else {
    await expect(resume).toHaveCount(0);
    await expect(hero.locator(".btn--primary")).toHaveText("Email me");
  }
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
  await expect(footer.getByRole("link", { name: "Email me" })).toHaveAttribute("href", /^mailto:/);
  await expect(footer.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute("href", /linkedin\.com/);
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /github\.com/);
  await expect(footer.getByRole("link", { name: /privacy policy/ })).toBeVisible();
  await expect(footer).toContainText(`© ${new Date().getFullYear()} Aneesh Pissay`);
});

test("the contact section shows the address and copies it", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await gotoHome(page);
  const contact = page.locator("#contact .contact");
  const address = (await contact.locator(".copy-email > span").first().innerText()).trim();
  await expect(contact.getByRole("link", { name: "Email me" })).toHaveAttribute("href", `mailto:${address}`);
  await contact.getByRole("button", { name: "Copy email address" }).click();
  await expect(contact.getByRole("status")).toHaveText("Email address copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
});

test("an unknown address shows the styled 404 page with a way home", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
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
