// Shrinks every raster under public/assets/images in place.
//
// Usage: node scripts/optimize-images.mjs [--dry-run]
//
// Names, extensions and formats are kept, because the app references these
// exact paths (static imports and `<slug>_Profile.png` / `<slug>_N.<ext>`).
// next/image serves AVIF/WebP derivatives, so the sources only need enough
// pixels for the largest on-screen use at 2x DPR and an efficient encoding.
//
// The script is idempotent: a file is rewritten only when it is over its size
// cap or the re-encode saves at least MIN_SAVING, so a second run changes
// nothing and already-optimised JPEGs do not lose quality generation by
// generation.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGE_DIR = path.resolve(import.meta.dirname, '../public/assets/images');
const MIN_SAVING = 0.1;
const JPEG_QUALITY = 80;

// Longest-edge caps, first match wins. Each is the largest rendered size at 2x.
const CAPS = [
  // LandingSwiper renders banners full-bleed (`w-screen`): a 1440px viewport at
  // 2x already needs more pixels than the 2732px source, so never downscale.
  { pattern: /^banner-\d+\.png$/, maxEdge: 2880 },
  // CatalogCard renders profiles at 250px; next/image requests 640w for 2x.
  { pattern: /_Profile\.png$/, maxEdge: 640 },
  // ImageSlider renders gallery images at most `max-w-sm` (384px) wide; a 3:4
  // portrait at 2x is 768x1024. The first one is also the product OG image.
  { pattern: /_\d+\.(?:jpe?g|png)$/, maxEdge: 1024 },
  // Everything else: the home warehouse photo renders at 555px (1110 at 2x);
  // the about-page photos render at their 1170px intrinsic width.
  { pattern: /./, maxEdge: 1200 },
];

const ENCODERS = {
  jpeg: image => image.jpeg({ mozjpeg: true, quality: JPEG_QUALITY }),
  // Lossless. Palette quantisation would halve the banners but risks banding in
  // their sky gradient, and browsers never get these PNGs: next/image sends
  // AVIF/WebP. (`palette: false` must stay explicit; effort/quality imply it.)
  png: image => image.png({ compressionLevel: 9, adaptiveFiltering: true, palette: false }),
};

const formatKB = bytes => `${(bytes / 1024).toFixed(0)} KB`;

const optimize = async (file, dryRun) => {
  const filePath = path.join(IMAGE_DIR, file);
  const original = await fs.readFile(filePath);
  const metadata = await sharp(original).metadata();
  const encode = ENCODERS[metadata.format];

  if (!encode) {
    return { file, status: 'skip (unsupported format)', before: original.length, after: original.length };
  }

  const { maxEdge } = CAPS.find(cap => cap.pattern.test(file));
  const oversized = Math.max(metadata.width, metadata.height) > maxEdge;

  // `rotate()` bakes in any EXIF orientation, since metadata is not kept.
  let image = sharp(original).rotate().resize({
    width: maxEdge,
    height: maxEdge,
    fit: 'inside',
    withoutEnlargement: true,
  });

  // Dropping a fully opaque alpha channel is lossless and cuts a quarter of
  // the raw data; real transparency is kept.
  if (metadata.hasAlpha && (await sharp(original).stats()).isOpaque) {
    image = image.removeAlpha();
  }

  const output = await encode(image).toBuffer();
  const saving = 1 - output.length / original.length;

  if (output.length >= original.length || (!oversized && saving < MIN_SAVING)) {
    return { file, status: 'skip (no worthwhile saving)', before: original.length, after: original.length };
  }

  if (!dryRun) {
    await fs.writeFile(filePath, output);
  }

  return { file, status: oversized ? 'resized' : 're-encoded', before: original.length, after: output.length };
};

const dryRun = process.argv.includes('--dry-run');
const files = (await fs.readdir(IMAGE_DIR)).filter(file => /\.(?:jpe?g|png)$/i.test(file)).sort();
const results = [];

for (const file of files) {
  const result = await optimize(file, dryRun);
  results.push(result);
  console.log(`${result.status.padEnd(28)} ${formatKB(result.before).padStart(9)} -> ${formatKB(result.after).padStart(9)}  ${file}`);
}

const total = key => results.reduce((sum, result) => sum + result[key], 0);
console.log(`\n${dryRun ? '[dry run] ' : ''}${formatKB(total('before'))} -> ${formatKB(total('after'))}`);
