import type { Page } from "@playwright/test";
import type Phaser from "phaser";

// Shared by the tests: the game on window (set by each main.ts) and a shot of its canvas.
declare global {
  interface Window {
    game: Phaser.Game;
    shot: ImageData;
  }
}

/** Puts the canvas as drawn into `window.shot`, for a test to read its pixels page side. */
export async function shoot(page: Page) {
  const png = (await page.locator("canvas").screenshot()).toString("base64");
  await page.evaluate(async (data) => {
    const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const ctx = new OffscreenCanvas(image.width, image.height).getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    window.shot = ctx.getImageData(0, 0, image.width, image.height);
  }, png);
}
