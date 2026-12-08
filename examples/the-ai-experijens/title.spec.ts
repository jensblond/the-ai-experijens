import { expect, test } from "@playwright/test";
import { enter, next, open, pick, running, titleView, view, walkToColleague } from "./play";

test("the title shows the name and no best yet, and Space puts him on floor 1", async ({ page }) => {
  await open(page);
  expect(await titleView(page)).toMatchObject({ name: "THE AI EXPERIJENS", best: null });
  await enter(page);
  expect(await view(page)).toMatchObject({ heroX: 160, floor: 1 });
});

test("the title shows this browser's best and its rank", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("the-ai-experijens-best", "87"));
  await open(page);
  expect((await titleView(page)).best).toBe("Best 87%, AI Lead");
});

test("fast text speed survives a reload and shortens the reply in a duel", async ({ page }) => {
  await open(page);
  await page.keyboard.press("ArrowRight");
  await expect.poll(async () => (await titleView(page)).options[0]).toContain("fast");
  await page.reload();
  await running(page, "title");
  expect((await titleView(page)).options[0]).toContain("fast");
  await enter(page);
  await walkToColleague(page);
  await next(page);
  await pick(page, false);
  // Normal waits 1.2 s for the reply; fast waits 0.6 s, so the next myth comes well inside a second.
  const answered = Date.now();
  await expect.poll(async () => (await view(page)).waiting, { intervals: [20] }).toBe(true);
  expect(Date.now() - answered).toBeLessThan(1000);
});
