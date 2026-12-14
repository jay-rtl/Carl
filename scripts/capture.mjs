import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
const errors = [];
page.on('pageerror', (error) => errors.push(String(error)));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
await fs.mkdir('docs/screenshots', { recursive: true });
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'docs/screenshots/home-desktop.png' });
await page.screenshot({ path: 'docs/screenshots/home-desktop-full.png', fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: 'docs/screenshots/home-mobile.png' });
await page.screenshot({ path: 'docs/screenshots/home-mobile-full.png', fullPage: true });
console.log(
  JSON.stringify({
    errors,
    heroText: await page.locator('main h1').innerText(),
    js: await page.locator('html').getAttribute('class'),
    overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  }),
);
await browser.close();
