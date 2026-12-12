// Shrinks oversized photos so the website loads fast.
//
// Editors can keep uploading photos straight from the camera to
// public/assets/images/: during every build this runs on the copies in dist/
// and the published site only gets the light versions. File names and paths
// stay the same, so nothing else needs to change.
//
// To shrink the originals stored in the repository too, run:
//   node scripts/optimize-images.mjs public/assets/images

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

/** Longest side, in pixels, of any published photo. */
export const MAX_SIZE = 2400;
const QUALITY = 80;
const FORMATS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function listImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const nested = await Promise.all(
    entries.map((entry) => {
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) return listImages(fullPath);
      return FORMATS.has(extname(entry.name).toLowerCase()) ? [fullPath] : [];
    }),
  );
  return nested.flat();
}

async function optimizeImage(file) {
  const input = await readFile(file);
  const ext = extname(file).toLowerCase();
  let pipeline = sharp(input)
    .rotate() // apply the camera's orientation before metadata is dropped
    .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: 'inside', withoutEnlargement: true })
    .keepIccProfile();

  if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true, quality: 90 });
  else if (ext === '.webp') pipeline = pipeline.webp({ quality: QUALITY });
  else pipeline = pipeline.jpeg({ quality: QUALITY, mozjpeg: true });

  const output = await pipeline.toBuffer();
  // Only replace the file when it really gets lighter.
  if (output.length >= input.length * 0.9) return { before: input.length, after: input.length };
  await writeFile(file, output);
  return { before: input.length, after: output.length };
}

/** Shrinks every photo under `directory`, in place. */
export async function optimizeImages(directory, log = console.log) {
  const files = await listImages(directory);
  let before = 0;
  let after = 0;
  for (const file of files) {
    try {
      const result = await optimizeImage(file);
      before += result.before;
      after += result.after;
      if (result.after < result.before) {
        log(`${relative(directory, file)}: ${mb(result.before)} → ${mb(result.after)}`);
      }
    } catch (error) {
      // A broken photo should never stop the site from publishing.
      log(`${relative(directory, file)}: skipped (${error.message})`);
    }
  }
  log(`Photos: ${mb(before)} → ${mb(after)}`);
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Astro integration: shrinks the photos in the built site. */
export default function optimizeImagesIntegration() {
  return {
    name: 'optimize-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        await optimizeImages(join(fileURLToPath(dir), 'assets', 'images'), (message) => logger.info(message));
      },
    },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const target = process.argv[2] ?? 'public/assets/images';
  await optimizeImages(target);
}
