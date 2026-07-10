import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const URL = "http://localhost:3000/";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto(URL, { waitUntil: "networkidle" });

async function scan(label) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const total = violations.reduce((n, v) => n + v.nodes.length, 0);
  console.log(`\n=== ${label}: ${violations.length} rules, ${total} nodes ===`);
  for (const v of violations) {
    console.log(`  [${v.impact}] ${v.id} (${v.nodes.length}) — ${v.help}`);
  }
  return total;
}

let sum = 0;
sum += await scan("Listing Page");

await page.getByRole("button", { name: "Show all photos" }).first().click();
await page.waitForTimeout(400);
sum += await scan("Photo Tour");

await page.getByRole("dialog").getByRole("button", { name: /photo 1$/ }).first().click();
await page.waitForTimeout(400);
sum += await scan("Lightbox");

console.log(`\nTOTAL violation nodes across 3 views: ${sum}`);
await browser.close();
