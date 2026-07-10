import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1200, height: 900 },
  deviceScaleFactor: 2,
  colorScheme: "light",
});
const page = await ctx.newPage();
await page.goto(pathToFileURL(resolve("architecture.html")).href, {
  waitUntil: "networkidle",
});
await page.screenshot({ path: "architecture.png", fullPage: true });
console.log("architecture.png written");
await browser.close();
