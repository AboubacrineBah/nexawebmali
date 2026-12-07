import fs from 'node:fs/promises';
import sharp from 'sharp';

const file = process.argv[2];

if (!file) {
  console.error('Missing image path.');
  process.exit(1);
}

try {
  const originalSize = (await fs.stat(file)).size;
  const buffer = await sharp(file, { limitInputPixels: 100_000_000 })
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toBuffer();

  if (buffer.length < originalSize) {
    await fs.writeFile(file, buffer);
    console.log(JSON.stringify({ optimized: true, originalSize, optimizedSize: buffer.length }));
  } else {
    console.log(JSON.stringify({ optimized: false, originalSize, optimizedSize: originalSize }));
  }
} catch (error) {
  console.error(error.code || error.message);
  process.exit(1);
}
