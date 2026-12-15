import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';

test('all rendered pages use Carl Perez branding without development notices', async ({ page }) => {
  const audit = JSON.parse(await fs.readFile('docs/internal-audit.json', 'utf8'));
  for (const { route } of audit.metadata) {
    await page.goto(route);
    const text = await page.locator('body').innerText();
    expect(text, route).not.toMatch(
      /\b(?:Elijah|Wolfson|design preview|demo copy|demo editorial|pending client|client approval|placeholder address|client-configured|before launch|local preview|client review)\b/i,
    );
    await expect(page.locator('.site-header .brand')).toHaveAccessibleName(
      'Carl Perez — Independent Literary Agent',
    );
    await expect(page.locator('.preview-note,.demo-label,.demo-callout')).toHaveCount(0);
    expect(await page.title()).toContain('Carl Perez');
  }
});

test('CAA follows the reference page arrangement with independent identity and official sources', async ({
  page,
}) => {
  await page.goto('/caa/');
  const sections = await page
    .locator('main>section')
    .evaluateAll((elements) => elements.map((e) => e.className));
  expect(sections).toEqual(['caa-reference-hero', 'section wrap caa-context', 'caa-cinematic-cta']);
  await expect(page.locator('.caa-reference-rail')).toContainText('CARL PEREZ');
  await expect(page.locator('.caa-card-portrait')).toHaveAttribute(
    'src',
    '/images/portrait-1200.webp',
  );
  await expect(page.locator('.caa-identity-panel')).toContainText('PERSONAL PORTFOLIO');
  await expect(page.locator('.caa-identity-panel')).not.toContainText('CAA');
  await expect(page.locator('.caa-independence')).toHaveText(
    'Carl Perez works independently. No affiliation with or endorsement by CAA is implied.',
  );
  const sources = page.locator('main a[href="https://www.caa.com/entertainmenttalent/books/"]');
  await expect(sources).toHaveCount(2);
  for (const link of await sources.all())
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  for (const [width, height] of [
    [1440, 1000],
    [768, 1024],
    [390, 844],
    [320, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await expect(page.locator('.caa-card-portrait')).toBeVisible();
    await page.locator('a[href="#caa-context"]').click();
    const header = await page.locator('.site-header').boundingBox();
    const target = await page.locator('#caa-context').boundingBox();
    expect(target!.y).toBeGreaterThanOrEqual(header!.height);
  }
});

test('necessary editorial and submission disclosures remain clear', async ({ page }) => {
  await page.goto('/books/');
  await expect(page.locator('.page-intro')).toContainText('Reading recommendations');
  await page.goto('/perspectives/');
  await expect(page.locator('.quote-attribution')).toHaveCount(3);
  await page.goto('/contact/');
  await expect(page.locator('.form-actions').first()).toContainText(
    'Nothing is sent automatically.',
  );
  await expect(page.locator('body')).not.toContainText('hello@carlperez.example');
  await page.goto('/privacy/');
  await expect(page.locator('main')).toContainText('not a represented-author list');
  await expect(page.locator('main')).toContainText('does not imply affiliation');
  await expect(page.locator('main')).toContainText('does not send email');
});

test('CAA motion enhances the page and reverts when reduced motion is requested', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto('http://127.0.0.1:4322/caa/', { waitUntil: 'networkidle' });
  await expect(page.locator('.caa-identity-panel')).toHaveCSS('opacity', '1');
  const image = page.locator('.caa-reference-background');
  const before = await image.evaluate((e) => e.style.transform);
  await page.evaluate(() => window.scrollTo(0, 450));
  await expect.poll(() => image.evaluate((e) => e.style.transform)).not.toBe(before);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(image).toHaveCSS('transform', 'none');
  expect(errors).toEqual([]);
  await context.close();
});
