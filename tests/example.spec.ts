import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await page.screenshot({ path: "screenshot.png", fullPage: true });
  // Expect a title "to await page.screenshot({ path: 'screenshot.png' });contain" a substring.
  await expect(page).toHaveTitle(/Vite + React/);
});
