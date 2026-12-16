import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = process.cwd();
const site = 'https://carlperez.independentliteraryagent.net/';
const args = process.argv.slice(2);
assert.ok(
  args.every((arg) => arg === '--indexable'),
  'Unknown build option',
);
const indexable = args.includes('--indexable');
const releaseDirectory = path.resolve(
  root,
  process.env.HOSTINGER_RELEASE_DIR || '.deploy/hostinger',
);
const privateBuildRoot = path.join(root, '.deploy') + path.sep;
assert.ok(releaseDirectory.startsWith(privateBuildRoot), 'Release must stay inside .deploy/');
const output = path.join(releaseDirectory, 'site');
await fs.mkdir(releaseDirectory, { recursive: true });
const astroPackage = JSON.parse(
  await fs.readFile(path.join(root, 'node_modules/astro/package.json'), 'utf8'),
);
const astroCli = path.resolve(
  root,
  'node_modules/astro',
  typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro,
);
const build = spawnSync(process.execPath, [astroCli, 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: {
    ...process.env,
    PUBLIC_SITE_URL: site,
    PUBLIC_BASE_PATH: '/',
    PUBLIC_INDEXABLE: String(indexable),
    DEPLOY_OUT_DIR: output,
  },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);
await fs.copyFile(path.join(root, 'config/hostinger.htaccess'), path.join(output, '.htaccess'));

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
const files = (await walk(output)).sort();
const htmlFiles = files.filter((file) => file.endsWith('.html'));
assert.equal(htmlFiles.length, 36, 'Unexpected number of HTML pages');
for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');
  const route = path
    .relative(output, file)
    .replaceAll('\\', '/')
    .replace(/index\.html$/, '');
  assert.doesNotMatch(html, /jay-rtl\.github\.io|(?:href|src)="\/Carl\//);
  assert.doesNotMatch(html, /Elijah|Wolfson/);
  if (route !== '404.html')
    assert.ok(html.includes(`href="${new URL(route, site).href}"`), `Canonical: ${route}`);
  assert.ok(
    html.includes(
      `name="robots" content="${indexable && route !== '404.html' ? 'index, follow' : 'noindex, nofollow'}"`,
    ),
    `Robots: ${route}`,
  );
}
const fileManifest = [];
for (const file of files) {
  const relative = path.relative(output, file).replaceAll('\\', '/');
  assert.ok(
    !relative
      .split('/')
      .some(
        (segment) =>
          ['.git', 'node_modules', 'src', 'scripts'].includes(segment) ||
          segment === '.env' ||
          segment.startsWith('.env.'),
      ) && !/\.(?:php|pem|key|sql|bak|log)$/i.test(relative),
    `Unexpected non-public file: ${relative}`,
  );
  const bytes = await fs.readFile(file);
  fileManifest.push({
    file: relative,
    bytes: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  });
}
await fs.writeFile(
  path.join(releaseDirectory, 'SHA256SUMS'),
  fileManifest.map(({ file, sha256 }) => `${sha256}  site/${file}`).join('\n') + '\n',
);
const archive = path.join(releaseDirectory, 'carl-perez-site.zip');
// bsdtar on Windows supports ZIP creation; no extra package or server build is needed.
const pack = spawnSync('tar', ['--format', 'zip', '-cf', archive, '-C', output, '.'], {
  stdio: 'inherit',
});
if (pack.error) throw pack.error;
assert.equal(pack.status, 0, 'ZIP creation failed (requires tar with ZIP support)');
const zipBytes = await fs.readFile(archive);
const commit = spawnSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' });
const manifest = {
  releaseId: `carlperez-${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}`,
  site,
  base: '/',
  indexable,
  builtAt: new Date().toISOString(),
  sourceCommit: commit.status === 0 ? commit.stdout.trim() : null,
  htmlPages: htmlFiles.length,
  files: fileManifest,
  archive: path.basename(archive),
  archiveBytes: zipBytes.length,
  archiveSha256: createHash('sha256').update(zipBytes).digest('hex'),
};
await fs.writeFile(
  path.join(releaseDirectory, 'release.json'),
  JSON.stringify(manifest, null, 2) + '\n',
);
console.log(
  JSON.stringify({
    site,
    indexable,
    htmlPages: htmlFiles.length,
    files: files.length,
    archive,
    archiveBytes: zipBytes.length,
    sha256: manifest.archiveSha256,
  }),
);
