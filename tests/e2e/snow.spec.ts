/** The snow is decoration: it must draw, and it must never get in the way. */
import { SHOW_SNOW } from "@/content/site";
import { expect, test } from "./fixtures";

test("snow follows its on and off switch and never blocks clicks", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/pests");
  const snow = page.locator("canvas[data-snow]");
  await expect(snow).toHaveCount(SHOW_SNOW ? 1 : 0);
  if (!SHOW_SNOW) return;

  await expect
    .poll(() =>
      snow.evaluate((c: HTMLCanvasElement) =>
        c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data.some((v) => v > 0),
      ),
    )
    .toBe(true);
  await expect(snow).toHaveCSS("pointer-events", "none");
  await page.locator('main a[href="/pests/ants"]').click();
  await expect(page).toHaveURL(/\/pests\/ants$/);
});

test("snow stays off for visitors who ask for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pests");
  await expect(page.locator("canvas[data-snow]")).toBeHidden();
});
