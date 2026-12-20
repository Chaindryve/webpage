import { expect, test } from "@playwright/test";

test("renders the phase two landing page", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("ChainDrive");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Access ChainDrive from your mobile device",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "#about",
  );
  await expect(page.getByRole("link", { name: "Rate us" })).toHaveAttribute(
    "href",
    "/rate",
  );
  await expect(
    page.getByRole("heading", { name: "About ChainDrive" }),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toContainText("Chaindrive");
});

test("places the skip link first in keyboard order", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
});
