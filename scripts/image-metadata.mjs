import fs from 'node:fs/promises';
import sharp from 'sharp';
const files = await fs.readdir('public/images');
const result = {};
for (const file of files.filter((f) => f.endsWith('-2000.webp'))) {
  const { width, height } = await sharp(`public/images/${file}`).metadata();
  result[file.replace('-2000.webp', '')] = { width, height };
}
await fs.writeFile('src/data/image-dimensions.json', JSON.stringify(result, null, 2));
console.log('Recorded dimensions for', Object.keys(result).length, 'images');
