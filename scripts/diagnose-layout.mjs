import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({
  viewport: { width: 390, height: 900 },
  reducedMotion: 'reduce',
});
for (const route of ['/featured-book-to-film/', '/book-pride-and-prejudice/']) {
  await page.goto('http://127.0.0.1:4321' + route, { waitUntil: 'networkidle' });
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    console.log(
      JSON.stringify({
        route,
        width,
        layout: await page.evaluate(() => ({
          width: innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          elems: [...document.querySelectorAll('body *')]
            .map((e) => {
              let r = e.getBoundingClientRect(),
                s = getComputedStyle(e);
              return {
                tag: e.tagName,
                class: e.className,
                left: r.left,
                right: r.right,
                width: r.width,
                min: s.minWidth,
                position: s.position,
              };
            })
            .filter((e) => e.right > innerWidth + 1 && e.width > 0)
            .slice(0, 25),
        })),
      }),
    );
  }
}
console.log(
  'shade',
  await page.evaluate(() => getComputedStyle(document.querySelector('.site-header')).background),
);
await browser.close();
