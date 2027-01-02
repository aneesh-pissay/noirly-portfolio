import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS, SHOW_PROJECTS } from "../lib/site";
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

test("the hero introduces a full stack engineer in the first person", async ({ page }) => {
  await gotoHome(page);
  const hero = page.locator(".hero");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText("I build web and mobile products end to end");
  await expect(hero.getByText("Full Stack Engineer · 5+ years · Bangalore")).toBeVisible();
  await expect(hero.getByText("I'm Aneesh, a full stack developer.")).toBeVisible();
  await expect(hero.getByRole("link", { name: "Email me" })).toHaveAttribute("href", /^mailto:/);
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

test("the experience links to the company, VitalMinds and its store pages", async ({ page }) => {
  await gotoHome(page);
  await expect(page.locator("#experience").getByRole("link", { name: "Cloudsight Nexus" })).toHaveAttribute(
    "href",
    "https://cloudsightnexus.com/",
  );
  await expect(page.locator("#experience").getByRole("link", { name: "VitalMinds" })).toHaveAttribute(
    "href",
    "https://vitalminds.cloudsightnexus.com/",
  );
  await expect(page.locator("#experience").getByRole("link", { name: "Android app on Google Play" })).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.vitalmind",
  );
  await expect(page.locator("#experience").getByRole("link", { name: "iOS app on the App Store" })).toHaveAttribute(
    "href",
    "https://apps.apple.com/us/app/vitalminds/id6759819496",
  );
});

test("the projects link to their live site and code", async ({ page }) => {
  test.skip(!SHOW_INDEPENDENT_PROJECTS, "only while lib/site.ts shows the section");
  await gotoHome(page);
  const projects = page.locator("#projects");
  await expect(projects.locator("article h3")).toHaveText(["Noirly Flow", "Noirly Ledger"]);
  for (const name of ["flow", "ledger"]) {
    await expect(projects.locator(`a[href="https://noirly.${name}.aneesh-pissay.in/"]`)).toBeVisible();
    await expect(projects.locator(`a[href="https://github.com/aneesh-pissay/noirly-${name}"]`)).toBeVisible();
  }
});

// For reference checks: the job names the work stack, never the one from my own projects.
test("the experience names only the stack used at work", async ({ page }) => {
  await gotoHome(page);
  const job = page.locator("#experience");
  for (const tool of [".NET", "PostgreSQL", "Azure", "Docker"]) await expect(job).toContainText(tool);
  await expect(job).not.toContainText(/Node\.js|MongoDB|AWS/);
});

test("no other product is named while products are hidden", async ({ page }) => {
  test.skip(SHOW_BUILDING || SHOW_PROJECTS, "only while lib/site.ts hides the other products");
  const html = await (await page.goto("/"))!.text();
  const own = SHOW_INDEPENDENT_PROJECTS ? [] : ["Flow", "Ledger"];
  for (const name of [...own, "AlgoLab", "Pulse", "Identity", "Split", "Messenger"]) {
    expect(html, name).not.toContain(`Noirly ${name}`);
  }
  await expect(page.locator("#building")).toHaveCount(0);
});

test("currently building shows two labelled items and no links", async ({ page }) => {
  test.skip(!SHOW_BUILDING, "only while lib/site.ts shows the section");
  await gotoHome(page);
  const section = page.locator("#building");
  await expect(section.locator("article")).toHaveCount(2);
  await expect(section.locator("article img")).toHaveCount(2);
  await expect(section.getByText("In progress")).toHaveCount(2);
  await expect(section.locator("a")).toHaveCount(0);
});

test("the stack lists each tool once", async ({ page }) => {
  await gotoHome(page);
  const tools = await page.locator("#stack li").allInnerTexts();
  expect(new Set(tools).size).toBe(tools.length);
  await expect(page.locator("#stack").getByText("Currently learning")).toBeVisible();
});

test("email is the primary button until the resume file exists", async ({ page }) => {
  await gotoHome(page);
  const hero = page.locator(".hero");
  const resume = page.getByRole("link", { name: "Download resume" });
  if (existsSync("public/resume.pdf")) {
    await expect(resume).toHaveAttribute("href", "/resume.pdf");
    const file = await page.request.get("/resume.pdf");
    expect(file.status()).toBe(200);
    expect(file.headers()["content-type"]).toContain("application/pdf");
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
  // GET, because Next.js answers a form post to a missing page with its own Server Action error.
  // A POST-only route would answer 405 here, so 404 means the route is gone.
  expect((await request.get("/api/contact")).status()).toBe(404);
});

test("the footer keeps the contact links", async ({ page }) => {
  await gotoHome(page);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Email" })).toHaveAttribute("href", /^mailto:/);
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /github\.com/);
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
  for (const word of ["your budget", "mvp", "freelanc", "what you need", "client project"]) {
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
