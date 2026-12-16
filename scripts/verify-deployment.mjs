import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const artifact = path.resolve(process.env.DEPLOY_VERIFY_ROOT || '.deploy/dist');
const publicRoot = process.env.DEPLOY_VERIFY_SITE || 'https://jay-rtl.github.io/Carl/';
const mountPath = new URL(publicRoot).pathname.replace(/\/?$/, '/');
const indexable = process.env.DEPLOY_VERIFY_INDEXABLE === 'true';
const reportDirectory = path.resolve(process.env.DEPLOY_VERIFY_REPORT_DIR || '.deploy');
await fs.mkdir(reportDirectory, { recursive: true });
let target = process.argv[2] || publicRoot;
let server;
if (target === '--local') {
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.xml': 'application/xml',
    '.txt': 'text/plain',
  };
  server = http.createServer(async (request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (!pathname.startsWith(mountPath)) {
      response.writeHead(404);
      response.end();
      return;
    }
    let file = path.resolve(artifact, pathname.slice(mountPath.length));
    if (file !== artifact && !file.startsWith(artifact + path.sep)) {
      response.writeHead(403);
      response.end();
      return;
    }
    try {
      if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html');
      response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
      response.end(await fs.readFile(file));
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/html' });
      response.end(await fs.readFile(path.join(artifact, '404.html')));
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  target = `http://127.0.0.1:${server.address().port}${mountPath}`;
}
async function walk(directory) {
  return (
    await Promise.all(
      (await fs.readdir(directory, { withFileTypes: true })).map((entry) =>
        entry.isDirectory()
          ? walk(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
const files = await walk(artifact);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const errors = [];
const hostingBrowserChecks = [];
const responseChecks = [];
let localReferences = 0;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const file of htmlFiles) {
    const route = path
      .relative(artifact, file)
      .replaceAll('\\', '/')
      .replace(/index\.html$/, '');
    const response = await fetch(new URL(route, target));
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.ok(
      html.includes(
        `name="robots" content="${indexable && route !== '404.html' ? 'index, follow' : 'noindex, nofollow'}"`,
      ),
      `Robots policy: ${route}`,
    );
    assert.doesNotMatch(html, /Elijah|Wolfson|design preview|demo copy|pending client/i);
    if (route !== '404.html')
      assert.ok(
        html.includes(`href="${new URL(route, publicRoot).href}"`),
        `Canonical mismatch ${route}`,
      );
    for (const [, attribute, value] of html.matchAll(/\b(href|src|poster|srcset)="([^"]+)"/g)) {
      const urls =
        attribute === 'srcset'
          ? value.split(',').map((item) => item.trim().split(/\s+/)[0])
          : [value];
      for (const url of urls) {
        if (!url.startsWith('/') || url.startsWith('//')) continue;
        assert.ok(url.startsWith(mountPath), `${route}: unprefixed ${url}`);
        const pathname = url.split(/[?#]/)[0].slice(mountPath.length);
        let destination = path.join(artifact, pathname);
        if ((await fs.stat(destination)).isDirectory())
          destination = path.join(destination, 'index.html');
        await fs.access(destination);
        localReferences++;
      }
    }
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    // HTTP failures are checked below with their response URL and status.
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:'))
      errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() < 400 || !response.url().startsWith(new URL(target).origin)) return;
    responseChecks.push(
      (async () => {
        if (response.status() === 403 && response.request().isNavigationRequest()) {
          const html = await response.text().catch(() => '');
          if (
            response.headers().server === 'hcdn' &&
            /Checking your browser before accessing/.test(html)
          ) {
            hostingBrowserChecks.push({ url: response.url(), status: 403 });
            return;
          }
        }
        errors.push(`${response.status()} ${response.url()}`);
      })(),
    );
  });
  async function waitForSite() {
    // A hosting browser check can navigate after the original networkidle event.
    // Wait for the real document and its stylesheet before measuring its layout.
    await expect(page).toHaveTitle(/Carl Perez/, { timeout: 45000 });
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.site-header')).toHaveCSS('position', 'sticky');
    await page.evaluate(() => document.fonts.ready);
  }
  async function openSite(url) {
    await page.goto(url, { waitUntil: 'networkidle' });
    await waitForSite();
  }
  for (const route of ['', 'caa/', 'books/', 'featured-book-to-film/', 'contact/']) {
    await openSite(new URL(route, target).href);
    await expect(page.locator('main h1')).toBeVisible();
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    assert.deepEqual(
      axe.violations.map((v) => v.id),
      [],
      `Accessibility: ${route}`,
    );
    for (const width of [1440, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth > innerWidth), {
          message: `${route}: overflow ${width}`,
        })
        .toBe(false);
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  await openSite(new URL('featured-book-to-film/', target).href);
  await page.getByRole('searchbox').fill('Dune');
  await expect(page.locator('.film-card:visible')).toHaveCount(1);
  await page.locator('.film-card:visible h3 a').click();
  await waitForSite();
  await expect(page.locator('main h1')).toHaveText('Dune');
  await openSite(new URL('contact/', target).href);
  const posts = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') posts.push(request.url());
  });
  await page.locator('#name').fill('Preview Reviewer');
  await page.locator('#email').fill('review@example.com');
  await page.locator('#category').selectOption('Manuscript inquiry');
  await page.locator('#message').fill('A synthetic review of the live preview inquiry draft.');
  await page.getByRole('button', { name: 'Prepare inquiry' }).click();
  await expect(page.locator('#inquiry-preview')).toBeVisible();
  assert.deepEqual(posts, []);
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(new URL('caa/', target).href);
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('#primary-nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openSite(target);
  await page.screenshot({ path: path.join(reportDirectory, 'live-desktop.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(reportDirectory, 'live-mobile.png') });
  assert.equal((await fetch(new URL('a-missing-chapter/', target))).status, 404);
  assert.match(
    await (await fetch(new URL('robots.txt', target))).text(),
    indexable ? /Allow: \/\nSitemap: https:\/\// : /Disallow: \//,
  );
  await Promise.all(responseChecks);
  assert.deepEqual(errors, []);
  const report = {
    target,
    htmlPages: htmlFiles.length,
    localReferences,
    accessibilityPages: 5,
    viewports: [1440, 768, 390],
    filmSearch: 'PASS',
    inquiryDraft: 'PASS',
    mobileMenu: 'PASS',
    custom404: 'PASS',
    indexingPolicy: indexable ? 'indexable' : 'noindex',
    runtimeErrors: errors,
    hostingBrowserChecks,
    checkedAt: new Date().toISOString(),
  };
  await fs.writeFile(
    path.join(
      reportDirectory,
      target.startsWith('http://127.') ? 'local-verification.json' : 'live-verification.json',
    ),
    JSON.stringify(report, null, 2),
  );
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
  if (server) await new Promise((resolve) => server.close(resolve));
}
