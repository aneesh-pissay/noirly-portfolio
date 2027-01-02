import { expect, test } from "@playwright/test";
import { SHOW_PROJECTS } from "../lib/site";
import { gotoHome } from "./helpers";

test.describe("projects are hidden", () => {
  test.skip(SHOW_PROJECTS, "only while lib/site.ts hides the projects");

  test("the home page does not link to any project", async ({ page }) => {
    await gotoHome(page);
    await expect(page.locator('a[href^="/work"]')).toHaveCount(0);
  });

  for (const path of ["/projects", "/work"]) {
    test(`${path} redirects home, temporarily`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status()).toBe(307);
      expect(response.headers().location).toBe("/");
    });
  }

  test("a case study shows the not-found page", async ({ page }) => {
    await page.goto("/work/noirly-flow");
    await expect(page.getByText("This page could not be found.")).toBeVisible();
  });
});
