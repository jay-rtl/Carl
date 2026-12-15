import fs from 'node:fs/promises';
import sharp from 'sharp';
const images = {
  library: 'photo-1507842217343-583bb7270b66',
  reading: 'photo-1491841550275-ad7854e35ca6',
  pages: 'photo-1455390582262-044cdead277a',
  cinema: 'photo-1489599849927-2ee91cede3ba',
  architecture: 'photo-1481627834876-b7833e8f5570',
  books: 'photo-1524578271613-d550eacf6090',
  coast: 'photo-1473116763249-2faaef81ccda',
  desert: 'photo-1509316785289-025f5b846b35',
  space: 'photo-1446776811953-b23d57bd21aa',
  countryside: 'photo-1470770841072-f978cf4d019e',
  city: 'photo-1477959858617-67f85cf4f1df',
};
await fs.mkdir('public/images', { recursive: true });
await sharp('C:/Users/it/Downloads/Carl Perez Literary Agent Logo.png')
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 90 })
  .toFile('public/images/carl-perez-logo.webp');
console.log('Optimized client-supplied logo');
for (const [name, path] of Object.entries({
  portrait: 'C:/Users/it/Downloads/Warm Professional Office Headshot.png',
  event: 'C:/Users/it/Downloads/ChatGPT Image Dec 14, 2026, 01_38_00 PM.png',
})) {
  for (const width of [640, 1200, 2000])
    await sharp(path)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(`public/images/${name}-${width}.webp`);
  console.log(`Optimized client-supplied ${name}`);
}
for (const [name, id] of Object.entries(images)) {
  const response = await fetch(
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=85`,
  );
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  for (const width of [640, 1200, 2000])
    await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width === 2000 ? 82 : 78 })
      .toFile(`public/images/${name}-${width}.webp`);
  console.log(`Downloaded and optimized ${name}`);
}
await fs.writeFile(
  'docs/image-sources.json',
  JSON.stringify(
    {
      license: 'https://unsplash.com/license',
      clientAssets: [
        {
          local: '/images/carl-perez-logo.webp',
          source: 'Client-supplied Carl Perez Literary Agent Logo.png',
          usage: 'Header and footer branding; original proportions and artwork preserved.',
        },
      ],
      note: 'Editorial stock atmosphere. No image implies Carl Perez attended an event or represents a depicted person. Book cover designs are original typographic interpretations of classic titles, not publisher jackets. Film imagery is atmospheric stock photography, not film stills.',
      images: Object.entries(images).map(([name, id]) => ({
        local: `/images/${name}-2000.webp`,
        source: `https://images.unsplash.com/${id}`,
      })),
    },
    null,
    2,
  ),
);
await import('./reference-assets.mjs');
await import('./image-metadata.mjs');
