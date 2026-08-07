import { expect, test } from "@playwright/test";

test.describe("M0 application shell", () => {
  test("renders the approved root landmarks and build identity", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Leon CMS");
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toContainText("版本 0.1.0");
    await expect(
      page.getByRole("heading", { level: 1, name: "Leon CMS 网站基础已就绪" }),
    ).toBeVisible();
  });

  test("exposes the main content target as the first keyboard stop", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: "跳到主要内容" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    await skipLink.press("Enter");

    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.getByRole("main")).toBeVisible();
  });
});
