import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");

async function variants(file, widths) {
  const image = sharp(file);
  for (const width of widths) {
    await image.clone().resize({ width }).webp({ quality: 86, effort: 5 })
      .toFile(file.replace(/\.webp$/, `-${width}.webp`));
  }
}

await variants(join(dist, "waves/3.webp"), [480, 800, 1200]);
for (const id of readdirSync(join(root, "projects"))) {
  const { card } = JSON.parse(readFileSync(join(root, "projects", id, "project.json"), "utf8"));
  for (const name of new Set([card.shot.light, card.shot.dark])) {
    if (name.endsWith(".webp")) await variants(join(dist, "projects", id, name), [640, 1080, 1600]);
  }
}

// Keep the first request for a page or script off the compression hot path.
for (const file of readdirSync(dist, { recursive: true })) {
  if (!/\.(html|js|css|svg|json|xml|txt)$/.test(file)) continue;
  const path = join(dist, file);
  const raw = readFileSync(path);
  if (raw.length < 1024) continue;
  writeFileSync(path + ".br", brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }));
  writeFileSync(path + ".gz", gzipSync(raw, { level: 9 }));
}
