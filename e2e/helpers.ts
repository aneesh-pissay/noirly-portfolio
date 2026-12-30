import { expect, type Page } from "@playwright/test";

/** The home page's sections, in order. `contact` is the footer. */
export const SECTIONS = ["approach", "experience", "stack", "delivery", "ai", "contact"] as const;

export function isMobile(page: Page): boolean {
  return (page.viewportSize()?.width ?? 1440) < 1024;
}

/** Opens the home page and waits until the kit's scripts (nav, effects) have loaded. */
export async function gotoHome(page: Page, hash = "") {
  const kit = page.waitForResponse((r) => r.url().endsWith("/assets/system.js"));
  await page.goto(`/${hash}`);
  await kit;
}

/** Opens the small-screen menu, trying again if its script has not started yet. */
export async function openMenu(page: Page) {
  const toggle = page.locator(".nav__toggle");
  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true", { timeout: 500 });
  }).toPass();
  return toggle;
}
