// Run against a local built site with BASE_URL=http://127.0.0.1:5271 node --test scripts/history.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const origin = process.env.BASE_URL ?? "http://127.0.0.1:5271";

for (const width of [390, 1440]) {
  test(`history restores each scroll position at ${width}px`, async (t) => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(6000);
    await page.addInitScript(() => {
      localStorage.setItem("axolotl-consent", JSON.stringify({ state: { choice: "denied" }, version: 0 }));
    });
    const position = () => page.evaluate(() => window.scrollY);
    const check = async (top) => {
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, top);
      // Entry animations and hash navigation must not move the page later.
      await page.waitForTimeout(550);
      assert.ok(Math.abs(await position() - top) <= 1, `expected scrollY=${top}, got ${await position()}`);
    };
    await page.goto(origin + "/?lang=ko#work", { waitUntil: "networkidle" });
    const card = page.locator('#work a[href="/mimikyu"]');
    await card.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(600);
    const home = await position();
    assert.ok(home > 0);
    await card.click();
    await page.waitForURL("**/mimikyu");
    await check(0);
    for (const top of [857, 0]) {
      await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), top);
      await page.waitForTimeout(60);
      await page.goBack();
      await check(home);
      await page.goForward();
      await check(top);
    }
    await page.goBack();
    await check(home);
    await page.reload();
    await check(home);
  });
}
