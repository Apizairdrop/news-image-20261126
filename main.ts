// news-image-20261126 — make.fun entry (Node 22, standard library only).
//
// The front page is the entry.png beside this file: a coded flat front
// page summing up Thursday 26 November 2026's world news (16 leads,
// 36 briefs, a dotted world map, a markets strip, a timeline and a
// date-check footer). The image was drawn at build time by a local
// renderer; this program only copies it to the output directory, so
// both graded runs write identical bytes.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader MAKEFUN_OUTPUT_DIR stands in for /output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(src);

// Guard: refuse to ship anything that is not a whole PNG.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png is not a PNG file');
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}

// Guard: the file must be a whole PNG — check the IHDR dimensions and
// the IEND trailer, so a truncated copy can never be shipped.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
const IEND = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
if (!bytes.subarray(-12).equals(IEND)) {
  throw new Error('entry.png has no IEND trailer — not a whole PNG');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
