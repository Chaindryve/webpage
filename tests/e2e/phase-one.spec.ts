import { expect, test } from "@playwright/test";

test("the application responds", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle(/.+/);
});
