import { expect, test } from "@playwright/test";

test("returns a recoverable custom 404 for an unknown route", async ({ page }) => {
  const unknownPath = `/missing-${crypto.randomUUID()}`;
  const response = await page.goto(unknownPath);

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "未找到这个页面" })).toBeVisible();
  await expect(page.getByRole("link", { name: "回到首页" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("main")).toHaveCount(1);
});
