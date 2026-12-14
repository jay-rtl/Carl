import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const repository = process.env.GITHUB_REPOSITORY || 'jay-rtl/Carl';
if (!/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(repository)) throw new Error('Invalid repository name');
const [owner, name] = repository.split('/');
const base = name.toLowerCase() === `${owner}.github.io`.toLowerCase() ? '' : `/${name}`;
const site = `https://${owner}.github.io${base}/`;
const astroPackage = JSON.parse(
  await fs.readFile(path.join(root, 'node_modules/astro/package.json'), 'utf8'),
);
const astroCli = path.resolve(
  root,
  'node_modules/astro',
  typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro,
);
const output = path.resolve(root, process.env.DEPLOY_OUT_DIR || 'dist');
const build = spawnSync(process.execPath, [astroCli, 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: {
    ...process.env,
    PUBLIC_BASE_PATH: base || '/',
    PUBLIC_SITE_URL: site,
    PUBLIC_INDEXABLE: 'false',
    DEPLOY_OUT_DIR: output,
  },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);

async function filesUnder(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? filesUnder(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
const files = await filesUnder(output);
const withBase = (url) =>
  url.startsWith('/') &&
  !url.startsWith('//') &&
  base &&
  url !== base &&
  !url.startsWith(`${base}/`)
    ? `${base}${url}`
    : url;
let count = 0;
for (const file of files.filter((file) => file.endsWith('.html'))) {
  const html = await fs.readFile(file, 'utf8');
  const rewritten = html.replace(
    /\b(href|src|poster|srcset|imagesrcset|content)\s*=\s*(["'])(.*?)\2/gi,
    (_match, attribute, quote, value) => {
      const updated = /^(?:srcset|imagesrcset)$/i.test(attribute)
        ? value
            .split(',')
            .map((candidate) =>
              candidate.replace(/^(\s*)(\/\S+)/, (_, space, url) => space + withBase(url)),
            )
            .join(',')
        : withBase(value);
      return `${attribute}=${quote}${updated}${quote}`;
    },
  );
  await fs.writeFile(file, rewritten);
  count++;
}
await fs.writeFile(path.join(output, '.nojekyll'), '');
console.log(JSON.stringify({ repository, site, base, pages: count, output, indexable: false }));
