import { chromium } from "playwright";
import fs from "node:fs";

const URL = "https://onelpawarai-x.github.io/zyraxon-web-studio/";
fs.mkdirSync("shots", { recursive: true });
const browser = await chromium.launch();

async function open(width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector("h1", { timeout: 30000 });
  await page.waitForTimeout(1500);
  return { ctx, page };
}

async function section(name, sel, width = 1280, height = 800) {
  const { ctx, page } = await open(width, height);
  const el = page.locator(sel).first();
  await el.scrollIntoViewIfNeeded({ timeout: 20000 });
  await page.waitForTimeout(1400);
  await el.screenshot({ path: `shots/${name}.png`, timeout: 20000 });
  await ctx.close();
  console.log("saved", name);
}

async function viewport(name, width, height, full = false) {
  const { ctx, page } = await open(width, height);
  if (full) {
    await page.evaluate(async () => {
      await new Promise((r) => {
        let y = 0;
        const t = setInterval(() => {
          y += 700;
          window.scrollTo(0, y);
          if (y > document.body.scrollHeight) { clearInterval(t); r(); }
        }, 120);
      });
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1200);
  }
  await page.screenshot({ path: `shots/${name}.png`, fullPage: full, timeout: 30000 });
  await ctx.close();
  console.log("saved", name);
}

await viewport("01-hero", 1280, 800);
await section("02-services", "#services");
await section("03-work", "#work");
await section("04-pricing", "#pricing");
await section("05-contact", "#contact");
await viewport("06-mobile", 390, 844);
await viewport("07-full", 1440, 900, true);

await browser.close();
