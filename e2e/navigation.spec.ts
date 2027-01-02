import { expect, test } from "@playwright/test";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS } from "../lib/site";
import { gotoHome, isMobile, openMenu } from "./helpers";

const LINKS = [
  ["Experience", "experience"],
  ...(SHOW_INDEPENDENT_PROJECTS ? [["Projects", "projects"]] : []),
  ...(SHOW_BUILDING ? [["Building", "building"]] : []),
  ["Stack", "stack"],
  ["Contact", "contact"],
];

test("desktop nav links land on their sections", async ({ page }) => {
  test.skip(isMobile(page), "small screens use the menu");
  await gotoHome(page);
  for (const [label, id] of LINKS) {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.3 });
  }
});

test("mobile menu opens, navigates and closes", async ({ page }) => {
  test.skip(!isMobile(page), "the menu is for small screens");
  await gotoHome(page);
  const toggle = await openMenu(page);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#experience")).toBeInViewport();
});

test("Escape closes the mobile menu", async ({ page }) => {
  test.skip(!isMobile(page), "the menu is for small screens");
  await gotoHome(page);
  const toggle = await openMenu(page);
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
