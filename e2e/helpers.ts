import { expect, type Page } from "@playwright/test";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS } from "../lib/site";

/** The home page's sections, in order. `contact` is the footer. */
export const SECTIONS = [
  "experience",
  ...(SHOW_INDEPENDENT_PROJECTS ? ["projects"] : []),
  ...(SHOW_BUILDING ? ["building"] : []),
  "stack",
  "contact",
];

export function isMobile(page: Page): boolean {
  return (page.viewportSize()?.width ?? 1440) < 1024;
}

/** Opens the home page and waits until React has hydrated the header, so its buttons answer. */
export async function gotoHome(page: Page, hash = "") {
  await page.goto(`/${hash}`);
  await page.waitForFunction(() => {
    const button = document.querySelector(".nav__toggle");
    return button !== null && Object.keys(button).some((key) => key.startsWith("__reactProps"));
  });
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
