import { chromium } from "playwright";

const OUT = process.argv[2] || ".";
const URL = "http://localhost:3000/";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: "networkidle" });

await page.screenshot({ path: `${OUT}/listing.png`, fullPage: true });
console.log("listing.png");

// Photo Tour
await page.getByRole("button", { name: "Show all photos" }).first().click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/phototour.png` });
console.log("phototour.png");

// Lightbox — click first body photo tile inside the tour dialog
await page
  .getByRole("dialog")
  .getByRole("button", { name: /photo 1$/ })
  .first()
  .click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/lightbox.png` });
console.log("lightbox.png");

await browser.close();
