import { readdir, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import sharp from 'sharp';

const imagesDirectory = path.resolve(process.argv[2] || 'dist/assets/images');
const execFileAsync = promisify(execFile);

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
let resizedCount = 0;
let skippedCount = 0;

for (const file of files) {
  const temporaryFile = `${file}.optimized`;

  try {
    const metadata = await sharp(file).metadata();
    const needsResize = metadata.width && metadata.width > 1600;
    if (!needsResize) continue;

    try {
      const { stdout } = await execFileAsync(
        process.execPath,
        ['scripts/resize-image.mjs', file],
        { cwd: path.resolve('.'), windowsHide: true }
      );
      const result = JSON.parse(stdout.trim());
      if (result.optimized) {
        optimizedCount += 1;
        resizedCount += 1;
      } else if (result.error) {
        skippedCount += 1;
        console.warn(`Skipped image: ${file} (${result.error})`);
      } else {
        skippedCount += 1;
      }
    } catch (error) {
      skippedCount += 1;
      console.warn(`Skipped image: ${file} (${error.code || error.message})`);
    }
  } catch (error) {
    await rm(temporaryFile, { force: true }).catch(() => { });
    skippedCount += 1;
    console.warn(`Skipped image: ${file} (${error.code || error.message})`);
  }
}

console.log(`Processed ${files.length} WebP images: ${optimizedCount} optimized, ${resizedCount} resized, ${skippedCount} skipped.`);
