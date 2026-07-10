import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

const results = [];
const ok = (label, cond) => results.push(`${cond ? "PASS" : "FAIL"}  ${label}`);

// 1. Focus the "Show all photos" pill and open Photo Tour with Enter (no mouse).
const pill = page.getByRole("button", { name: "Show all photos" }).first();
await pill.focus();
await page.keyboard.press("Enter");
await page.waitForTimeout(400);
ok("Photo Tour opens from keyboard", await page.getByRole("dialog", { name: "Photo tour" }).isVisible());

// 2. Esc closes Photo Tour and restores focus to the trigger.
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
const tourClosed = (await page.getByRole("dialog", { name: "Photo tour" }).count()) === 0;
const restored = await pill.evaluate((el) => el === document.activeElement);
ok("Esc closes Photo Tour", tourClosed);
ok("Focus restored to trigger after Esc", restored);

// 3. Re-open, open Lightbox, arrow-navigate, check counter advances.
await page.keyboard.press("Enter");
await page.waitForTimeout(300);
await page.getByRole("dialog").getByRole("button", { name: /photo 1$/ }).first().click();
await page.waitForTimeout(300);
ok("Lightbox shows '1 of 41'", await page.getByText("1 of 41").isVisible());
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(300);
ok("ArrowRight advances to '2 of 41'", await page.getByText("2 of 41").isVisible());
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(300);
ok("ArrowLeft returns to '1 of 41'", await page.getByText("1 of 41").isVisible());
// prev button disabled at first photo
const prevDisabled = await page.getByRole("button", { name: "Previous photo" }).isDisabled();
ok("Prev disabled at first photo", prevDisabled);

// 4. Esc closes Lightbox.
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
ok("Esc closes Lightbox (back to tour)", await page.getByRole("dialog", { name: "Photo tour" }).isVisible());

console.log(results.join("\n"));
console.log(results.every((r) => r.startsWith("PASS")) ? "\nALL PASS" : "\nSOME FAILED");
await browser.close();
