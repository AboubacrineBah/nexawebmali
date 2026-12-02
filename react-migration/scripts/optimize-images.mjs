import { readdir, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const imagesDirectory = path.resolve('public/assets/images');

async function getWebpFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await getWebpFiles(entryPath));
    } else if (entry.name.toLowerCase().endsWith('.webp')) {
      files.push(entryPath);
    }
  }

  return files;
}

const files = await getWebpFiles(imagesDirectory);
let optimizedCount = 0;

for (const file of files) {
  const temporaryFile = `${file}.optimized`;

  try {
    const metadata = await sharp(file).metadata();
    const needsResize = metadata.width && metadata.width > 1600;

    let pipeline = sharp(file);
    if (needsResize) pipeline = pipeline.resize({ width: 1600, withoutEnlargement: true });

    await pipeline.webp({ quality: 78, effort: 6 }).toFile(temporaryFile);
    await copyFile(temporaryFile, file);
    await rm(temporaryFile);
    optimizedCount += 1;
  } catch (error) {
    await rm(temporaryFile, { force: true }).catch(() => {});
    console.warn(`Skipped locked or unavailable image: ${file} (${error.code || error.message})`);
  }
}

console.log(`Optimized ${optimizedCount} WebP images.`);
