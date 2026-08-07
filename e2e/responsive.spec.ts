import { expect, test } from "@playwright/test";

const viewportWidths = [360, 768, 1024, 1440] as const;

for (const width of viewportWidths) {
  test(`keeps the M0 shell usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );

    expect(hasHorizontalOverflow).toBe(false);
  });
}

test("honors the reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const motionPreference = await page.evaluate(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const animationDuration = await page
    .getByRole("main")
    .evaluate((element) => Number.parseFloat(getComputedStyle(element).animationDuration));

  expect(motionPreference).toBe(true);
  expect(animationDuration).toBeLessThanOrEqual(0.000_01);
});
