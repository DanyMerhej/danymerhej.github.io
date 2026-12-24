/**
 * Generates every bitmap icon from public/favicon.svg, the master drawing: one
 * key from the opening screen's keypad, with ";)" on it. No font needed.
 *
 *   npm install --no-save sharp
 *   node scripts/make-icons.mjs
 *
 * favicon.ico        16 (drawn pixel by pixel below, or it blurs), 32 and 48
 * favicon-96, icon-* the key itself, on nothing
 * apple-touch-icon   fills the square, so the corners an iPhone cuts are the key's own
 * maskable-512       the same for Android, with the face inside the safe zone and an
 *                    edge that follows a round launcher
 *
 * After changing the drawing, raise the ?v= on the icon links in index.html and
 * site.webmanifest: browsers hold on to a tab icon for a long time.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const key = await readFile(resolve(publicDir, 'favicon.svg'), 'utf8');
const face = key.match(/<g id="face"[\s\S]*<\/g>/)[0];
const [SIDE, CAP, INK] = key.match(/#[0-9A-F]{6}/gi);

const svg = (size, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${body}</svg>`;
const png = (source, size, unit = 64) =>
  sharp(Buffer.from(source), { density: (72 * size) / unit }).resize(size, size).png().toBuffer();
const placed = (scale, y) => `<g transform="translate(32 ${y}) scale(${scale}) translate(-31.3 -27)">${face}</g>`;

/* Cap and side to the edges; `edge` is the cap's lower outline. */
const filled = (edge, scale, y) =>
  svg(64, `<rect width="64" height="64" fill="${SIDE}"/><path d="${edge}" fill="${CAP}"/>${placed(scale, y)}`);
const apple = filled('M0 0h64v39a15 15 0 0 1-15 15H15A15 15 0 0 1 0 39Z', 0.86, 27.5);
const maskable = filled('M0 0h64v23a32 32 0 0 1-64 0Z', 0.68, 28);

/* 16 px: x, y, width, height of each run of ink. */
const PIXELS = [
  [4, 3, 2, 2], [4, 7, 2, 2], [5, 9, 1, 1], [4, 10, 1, 1],
  [8, 2, 2, 1], [9, 3, 2, 1], [10, 4, 2, 5], [9, 9, 2, 1], [8, 10, 2, 1],
];
const tiny = svg(
  16,
  `<rect y="3" width="16" height="13" rx="3.6" fill="${SIDE}"/><rect width="16" height="13" rx="3.6" fill="${CAP}"/>` +
    PIXELS.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${INK}"/>`).join(''),
);

/** An .ico is a small directory followed by whole PNG files. */
const ico = (images) => {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map(({ data }) => data)]);
};

const files = {
  'favicon.ico': ico([
    { size: 16, data: await png(tiny, 16, 16) },
    { size: 32, data: await png(key, 32) },
    { size: 48, data: await png(key, 48) },
  ]),
  'favicon-96.png': await png(key, 96),
  'icon-192.png': await png(key, 192),
  'icon-512.png': await png(key, 512),
  'apple-touch-icon.png': await png(apple, 180),
  'maskable-512.png': await png(maskable, 512),
};
for (const [name, data] of Object.entries(files)) await writeFile(resolve(publicDir, name), data);
console.log(`Wrote ${Object.keys(files).join(', ')}`);
