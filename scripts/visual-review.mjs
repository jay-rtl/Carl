import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import sharp from 'sharp';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1100 },
  reducedMotion: 'reduce',
  deviceScaleFactor: 1,
});
const routes = [
  '/about/',
  '/representation/',
  '/books/',
  '/featured-book-to-film/',
  '/approach/',
  '/blog/',
  '/caa/',
  '/perspectives/',
  '/contact/',
  '/book-pride-and-prejudice/',
  '/featured-book-to-film/dune/',
  '/journal-distinctive-literary-voice/',
];
await fs.mkdir('docs/screenshots', { recursive: true });
const previews = [];
async function prepareCapture() {
  await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach((image) => {
      image.loading = 'eager';
    });
    await Promise.all(images.map((image) => image.decode().catch(() => {})));
    await document.fonts.ready;
    for (const image of images) {
      if (!image.getClientRects().length) continue;
      image.scrollIntoView({ behavior: 'instant', block: 'center' });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}
for (const route of routes) {
  const slug = route.split('/').filter(Boolean).join('-');
  await page.goto(`http://127.0.0.1:4322${route}`, { waitUntil: 'networkidle' });
  await prepareCapture();
  await page.screenshot({ path: `docs/screenshots/${slug}-desktop.png`, fullPage: true });
  previews.push({
    input: await sharp(await page.screenshot())
      .resize(720, 550)
      .toBuffer(),
    left: (previews.length % 3) * 720,
    top: Math.floor(previews.length / 3) * 550,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await prepareCapture();
  await page.screenshot({ path: `docs/screenshots/${slug}-mobile.png`, fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1100 });
}
await sharp({ create: { width: 2160, height: 2200, channels: 3, background: '#f5f2eb' } })
  .composite(previews)
  .png()
  .toFile('docs/screenshots/page-review-sheet.png');
await page.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
await prepareCapture();
await page.screenshot({ path: 'docs/screenshots/home-desktop-full.png', fullPage: true });
await page.screenshot({ path: 'docs/screenshots/home-desktop.png' });
const homeSections = [
  '.introduction',
  '.dark-section',
  '.bookshelf',
  '.approach-preview',
  '.film-preview',
  '.event-section',
  '.article-grid',
  '.gallery-section',
  '.quote-section',
  '.contact-cta',
];
for (let i = 0; i < homeSections.length; i++) {
  await page
    .locator(homeSections[i])
    .first()
    .screenshot({ path: `docs/screenshots/home-section-${i + 1}.png` });
}
await page.setViewportSize({ width: 768, height: 1024 });
await page.reload({ waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await prepareCapture();
await page.screenshot({ path: 'docs/screenshots/home-tablet.png', fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await prepareCapture();
await page.screenshot({ path: 'docs/screenshots/home-mobile-full.png', fullPage: true });
await page.screenshot({ path: 'docs/screenshots/home-mobile.png' });
await browser.close();
console.log(
  'Captured 12 page types at desktop and mobile, homepage sections, and tablet homepage.',
);
