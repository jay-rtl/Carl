import { test, expect, chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';

const mainRoutes = [
  '/',
  '/about/',
  '/representation/',
  '/books/',
  '/featured-book-to-film/',
  '/approach/',
  '/blog/',
  '/caa/',
  '/perspectives/',
  '/contact/',
];
const detailRoutes = [
  '/book-pride-and-prejudice/',
  '/featured-book-to-film/dune/',
  '/journal-distinctive-literary-voice/',
  '/privacy/',
];
const labels = [
  'Home',
  'About',
  'Representation',
  'Books',
  'Featured Book to Film',
  'Approach',
  'Blog',
  'CAA',
  'Perspectives',
  'Contact',
];

for (const route of [...mainRoutes, ...detailRoutes]) {
  test(`page, metadata, rendered layout, and accessibility: ${route}`, async ({ page }) => {
    const errors: string[] = [];
    const broken: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('response', (r) => {
      if (r.status() >= 400 && r.url().startsWith('http://127.0.0.1:4322'))
        broken.push(`${r.status()} ${r.url()}`);
    });
    expect((await page.goto(route, { waitUntil: 'networkidle' }))?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main h1')).toBeVisible();
    expect(await page.title()).toContain('Carl Perez');
    expect(await page.locator('meta[name=description]').getAttribute('content')).toBeTruthy();
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
    expect(await page.locator('#primary-nav>a').allTextContents()).toEqual(labels);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        offenders: [...document.querySelectorAll<HTMLElement>('main *,header *,footer *')]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.width > 0 &&
              (r.right > innerWidth + 1 || r.left < -1) &&
              getComputedStyle(e).position !== 'absolute' &&
              getComputedStyle(e).position !== 'fixed'
            );
          })
          .slice(0, 8)
          .map((e) => ({ tag: e.tagName, class: e.className })),
      }));
      expect(layout.overflow, `${route} @ ${width}px ${JSON.stringify(layout.offenders)}`).toBe(
        false,
      );
    }
    expect(errors).toEqual([]);
    expect(broken).toEqual([]);
  });
}

test('every generated detail page loads with its own content and assets', async ({ page }) => {
  const audit = JSON.parse(await fs.readFile('docs/internal-audit.json', 'utf8'));
  const routes = audit.metadata
    .map((item: { route: string }) => item.route)
    .filter(
      (route: string) =>
        route.startsWith('/book-') ||
        route.startsWith('/journal-') ||
        /^\/featured-book-to-film\/[^/]+\/$/.test(route),
    );
  for (const route of routes) {
    expect((await page.goto(route))?.status()).toBe(200);
    expect((await page.locator('main h1').textContent())?.trim().length).toBeGreaterThan(3);
    if (await page.locator('main img').count())
      await page.locator('main img').first().waitFor({ state: 'visible' });
    expect(
      await page
        .locator('main img')
        .evaluateAll((images) =>
          images.every(
            (i) => !(i as HTMLImageElement).complete || (i as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    ).toBe(true);
  }
  expect(routes).toHaveLength(24);
});

test('film filters, search, combined empty state, and reset', async ({ page }) => {
  await page.goto('/featured-book-to-film/');
  await expect(page.locator('.film-card:visible')).toHaveCount(12);
  await page.getByRole('button', { name: 'Sci-Fi', exact: true }).click();
  await expect(page.locator('.film-card:visible')).toHaveCount(2);
  await expect(page.locator('[data-result-count]')).toHaveText('2');
  await page.getByRole('searchbox').fill('Villeneuve');
  await expect(page.locator('.film-card:visible')).toHaveCount(1);
  await expect(page.locator('.film-card:visible h3')).toHaveText('Dune');
  await page.getByRole('button', { name: 'Romance', exact: true }).click();
  await expect(page.locator('.film-card:visible')).toHaveCount(0);
  await expect(page.locator('[data-empty]')).toBeVisible();
  await page.getByRole('button', { name: 'Clear search and filters' }).click();
  await expect(page.locator('.film-card:visible')).toHaveCount(12);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('reading and journal searches find original detail content', async ({ page }) => {
  await page.goto('/books/');
  await page.getByRole('searchbox').fill('Brontë');
  await expect(page.locator('.book-item:visible')).toHaveCount(1);
  await page.locator('.book-item:visible h3 a').click();
  await expect(page.locator('main h1')).toHaveText('Jane Eyre');
  await expect(page.getByRole('link', { name: 'Explore on Project Gutenberg' })).toHaveAttribute(
    'href',
    'https://www.gutenberg.org/ebooks/1260',
  );
  await page.goto('/blog/');
  await page.getByRole('button', { name: 'Publishing', exact: true }).click();
  await expect(page.locator('.article-card:visible')).toHaveCount(2);
  await page.getByRole('searchbox').fill('proposal');
  await expect(page.locator('.article-card:visible')).toHaveCount(1);
  await page.locator('.article-card:visible h3 a').click();
  await expect(page.locator('main h1')).toHaveText(
    'A book proposal is an invitation to understand',
  );
  await expect(page.locator('.article-body section')).toHaveCount(3);
});

test('mobile navigation opens, supports keyboard, closes on Escape, and follows links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  await expect(page.locator('#primary-nav')).not.toBeVisible();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#primary-nav')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('#primary-nav>a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.locator('#primary-nav').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL('/about/');
  await expect(page.locator('main h1')).toContainText('A literary mind.');
});

test('gallery enlarges images, cycles with keys, traps focus, and restores the opener', async ({
  page,
}) => {
  await page.goto('/');
  const opener = page.locator('[data-gallery]').first();
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-gallery-caption]')).toContainText('1 / 3');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('[data-gallery-caption]')).toContainText('2 / 3');
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest('dialog')))).toBe(
      true,
    );
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  expect(await page.locator('body').evaluate((e) => e.style.overflow)).toBe('');
});

test('inquiry validation, safe local preview, download, and editing without transmission', async ({
  page,
}) => {
  await page.goto('/contact/');
  const posts: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') posts.push(request.url());
  });
  const prepare = page.getByRole('button', { name: 'Prepare inquiry' });
  await prepare.click();
  await expect(page.locator('#name')).toBeFocused();
  await expect(page.locator('#name-error')).toContainText('Please enter');
  await page.locator('#name').fill('A Reader');
  await page.locator('#email').fill('bad-address');
  await page.locator('#category').selectOption('Manuscript inquiry');
  await page.locator('#message').fill('Too brief');
  await prepare.click();
  await expect(page.locator('#email-error')).toContainText('valid email');
  await expect(page.locator('#message-error')).toContainText('20 characters');
  await page.locator('#email').fill('reader@example.com');
  const message =
    'A thoughtful manuscript introduction with <img src=x onerror=alert(1)> included as literal text.';
  await page.locator('#message').fill(message);
  await page.locator('#title').fill('An Unfinished Chapter');
  await prepare.click();
  await expect(page.locator('#inquiry-preview')).toBeVisible();
  await expect(page.locator('#preview-heading')).toBeFocused();
  await expect(page.locator('[data-inquiry-text]')).toContainText(message);
  await expect(page.locator('[data-inquiry-text] img')).toHaveCount(0);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download inquiry' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('carl-perez-inquiry.txt');
  const file = await download.path();
  expect(await fs.readFile(file!, 'utf8')).toContain('An Unfinished Chapter');
  expect(posts).toEqual([]);
  expect(
    await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length })),
  ).toEqual({ local: 0, session: 0 });
  expect(page.url()).not.toContain('reader@');
  await page.getByRole('button', { name: 'Return to editing' }).click();
  await expect(page.locator('#message')).toBeFocused();
  await expect(page.locator('#inquiry-preview')).not.toBeVisible();
  await page.goto('/about/');
  await page.goBack();
  await expect(page.locator('#message')).toHaveValue('');
  await expect(page.locator('#inquiry-preview')).not.toBeVisible();
});

test('responsive breakpoints keep navigation and page content inside the viewport', async ({
  page,
}) => {
  for (const route of ['/', '/books/', '/contact/']) {
    await page.goto(route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    for (const width of [360, 414, 600, 700, 701, 900, 1024, 1100, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth), {
          message: `${route} @ ${width}`,
        })
        .toBeLessThanOrEqual(width);
    }
  }
});

test('a missing route returns the custom 404 and remains unindexed', async ({ page }) => {
  expect((await page.goto('/a-missing-chapter/'))?.status()).toBe(404);
  await expect(page.locator('main h1')).toContainText('another beginning.');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('FAQs work with the keyboard and no JavaScript is needed for reading or navigation', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4322/representation/');
  await expect(page.locator('#primary-nav')).toBeVisible();
  const question = page.locator('summary').first();
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
  await expect(page.locator('details').first().locator('p')).toBeVisible();
  await page.goto('http://127.0.0.1:4322/contact/');
  await expect(page.locator('noscript')).toBeVisible();
  await expect(page.locator('[data-prepare-inquiry]')).toHaveAttribute('type', 'button');
  await context.close();
});

test('motion completes on desktop and mobile and reduced motion reveals content immediately', async ({
  browser,
}) => {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      reducedMotion: 'no-preference',
      viewport: { width, height: 900 },
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
    await expect(page.locator('main h1')).toHaveCSS('opacity', '1', { timeout: 5000 });
    await page.locator('.service-grid').scrollIntoViewIfNeeded();
    await expect(page.locator('.service-item').first()).toHaveCSS('opacity', '1', {
      timeout: 5000,
    });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.service-item').first()).toHaveCSS('opacity', '1');
    expect(errors).toEqual([]);
    await context.close();
  }
});

test('preview uses only same-origin resources and blocks search indexing', async ({
  page,
  request,
}) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  expect(requests.filter((url) => !url.startsWith('http://127.0.0.1:4322/'))).toEqual([]);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<url>');
});

test('Microsoft Edge smoke: main routes, mobile menu, inquiry, and film search', async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('http://127.0.0.1:4322/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('#primary-nav')).toBeVisible();
  await page.locator('#primary-nav').getByRole('link', { name: 'Featured Book to Film' }).click();
  await page.getByRole('searchbox').fill('Dune');
  await expect(page.locator('.film-card:visible')).toHaveCount(1);
  await page.locator('.film-card:visible h3 a').click();
  await expect(page.locator('main h1')).toHaveText('Dune');
  await page.goto('http://127.0.0.1:4322/contact/');
  await page.getByRole('button', { name: 'Prepare inquiry' }).click();
  await expect(page.locator('#name-error')).toBeVisible();
  expect(errors).toEqual([]);
  await browser.close();
});
