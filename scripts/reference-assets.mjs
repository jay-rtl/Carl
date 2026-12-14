import fs from 'node:fs/promises';
import sharp from 'sharp';

const assets = [
  {
    name: 'caa-building',
    source: 'https://elijahcruz.independentliteraryagent.net/images/caa-building.webp',
    usage: 'Architectural background matching the client-requested CAA reference.',
  },
  {
    name: 'caa-courtyard',
    source: 'https://elijahcruz.independentliteraryagent.net/images/contact.webp',
    usage: 'Closing courtyard scene matching the client-requested CAA reference.',
  },
];
await fs.mkdir('public/images', { recursive: true });
for (const asset of assets) {
  const response = await fetch(asset.source);
  if (!response.ok) throw new Error(`${asset.name}: ${response.status}`);
  const image = sharp(Buffer.from(await response.arrayBuffer()));
  await image.webp({ quality: 82 }).toFile(`public/images/${asset.name}.webp`);
  const { width, height, size } = await sharp(`public/images/${asset.name}.webp`).metadata();
  console.log(JSON.stringify({ asset: asset.name, width, height, bytes: size }));
}
const inventory = JSON.parse(await fs.readFile('docs/image-sources.json', 'utf8'));
inventory.referenceImages = assets.map((asset) => ({
  local: `/images/${asset.name}.webp`,
  source: asset.source,
  usage: asset.usage,
  rights:
    'Reused at the client’s explicit request. Publication rights have not been independently verified; confirm before deployment.',
}));
await fs.writeFile('docs/image-sources.json', JSON.stringify(inventory, null, 2));
