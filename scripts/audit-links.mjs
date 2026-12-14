import fs from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
async function walk(dir) {
  return (
    await Promise.all(
      (await fs.readdir(dir, { withFileTypes: true })).map((entry) =>
        entry.isDirectory() ? walk(path.join(dir, entry.name)) : path.join(dir, entry.name),
      ),
    )
  ).flat();
}
const files = (await walk(root)).filter((file) => file.endsWith('.html'));
const failures = [];
const external = new Set();
const pages = [];
for (const file of files) {
  const html = await fs.readFile(file, 'utf8');
  const route = path
    .relative(root, file)
    .replaceAll('\\', '/')
    .replace(/index\.html$/, '');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title || !description) failures.push({ route, error: 'Missing metadata' });
  pages.push({
    route: `/${route}`,
    title,
    description,
    noindex: html.includes('noindex, nofollow'),
  });
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) =>
    m[1].replaceAll('&amp;', '&'),
  );
  for (const ref of refs) {
    if (/^https?:/.test(ref)) {
      external.add(ref);
      continue;
    }
    if (/^[a-z]+:/i.test(ref)) continue;
    const refUrl = new URL(ref, `https://local.invalid/${route}`);
    const pathname = decodeURIComponent(refUrl.pathname);
    const hash = decodeURIComponent(refUrl.hash.slice(1));
    const target = path.join(root, ...pathname.split('/').filter(Boolean));
    let resolved = target;
    try {
      const stat = await fs.stat(target);
      if (stat.isDirectory()) resolved = path.join(target, 'index.html');
      await fs.access(resolved);
    } catch {
      failures.push({ route, ref, error: 'Missing internal target' });
      continue;
    }
    if (hash && resolved.endsWith('.html')) {
      const targetHtml = await fs.readFile(resolved, 'utf8');
      if (!targetHtml.includes(`id="${hash}"`))
        failures.push({ route, ref, error: 'Missing anchor' });
    }
  }
}
const titles = pages.map((page) => page.title);
if (new Set(titles).size !== titles.length) failures.push({ error: 'Duplicate titles' });
await fs.writeFile(
  'docs/internal-audit.json',
  JSON.stringify(
    { pages: pages.length, externalLinks: external.size, failures, metadata: pages },
    null,
    2,
  ),
);
await fs.writeFile(
  'docs/external-urls.json',
  JSON.stringify(
    [...external].filter((url) => !url.startsWith('http://www.w3.org')),
    null,
    2,
  ),
);
console.log(
  JSON.stringify({ pages: pages.length, externalLinks: external.size, failures }, null, 2),
);
if (failures.length) process.exitCode = 1;
