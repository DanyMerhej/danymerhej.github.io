/**
 * Generates the social preview image: the opening screen's name and keypad.
 * Run manually (`node scripts/make-images.mjs`) when the wording, the products
 * or their colours change. The output is committed, so the build itself needs
 * no image toolchain.
 *
 * Requires `sharp`, plus the site's two faces installed locally as static fonts
 * named "Bric Bold" (Bricolage Grotesque, 800), "DMS" and "DMS Semi" (DM Sans,
 * 400 and 600):
 *   npm install --no-save sharp
 */
import { readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const siteDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(siteDir, 'public');

const PAPER = '#EFEDF5';
const INK = '#15121F';
const INK_2 = '#4B4759';

/* The keypad, drawn like .pad in src/index.css. Keys match `heroKeys` in src/data/site.ts. */
const U = 100;
const GAP = 12;
const KEYS = [
  { at: [0, 0], span: [2, 2], cap: '#0E1A33', side: '#060C1A', ink: '#EEF4FF', face: 'beityy', down: true },
  { at: [2, 0], cap: '#37D1E6', side: '#148294', ink: '#06262F', face: 'splittyy' },
  { at: [3, 0], cap: '#3B36A3', side: '#1A1756', ink: '#FFFFFF', face: 'eventyy' },
  { at: [2, 1], cap: '#5D1746', side: '#2B0920', ink: '#FFD3DB', face: 'salonyy' },
  { at: [3, 1], cap: '#F0673A', side: '#A83A16', ink: '#2A0A02', face: 'car-front' },
  { at: [0, 2], cap: '#FFD35C', side: '#BE901C', ink: '#2A1500', face: 'stackup' },
  { at: [1, 2], cap: '#4C6BFF', side: '#2138A8', ink: '#FFFFFF', face: 'shopping-bag' },
  { at: [2, 2], span: [2, 1], cap: '#8FE6C4', side: '#4A9C7C', ink: '#0B2C1F', face: 'IRIS' },
];

const icon = (name) => {
  const src = readFileSync(resolve(siteDir, `node_modules/lucide-react/dist/esm/icons/${name}.js`), 'utf8');
  const nodes = src.match(/createLucideIcon\("[^"]+", (\[[\s\S]*\])\);/)[1];
  return [...nodes.matchAll(/\[\s*"(\w+)",\s*(\{[^}]*\})\s*\]/g)]
    .map(([, tag, props]) => {
      const attrs = [...props.matchAll(/"?([\w-]+)"?:\s*"([^"]*)"/g)].filter(([, k]) => k !== 'key');
      return `<${tag} ${attrs.map(([, k, v]) => `${k}="${v}"`).join(' ')}/>`;
    })
    .join('');
};
const darker = (hex, t) =>
  `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, '0')).join('')}`;
const rect = (x, y, w, h, r, fill, extra = '') =>
  `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;

function keypad({ x, y, scale, theta = -22, k = 0.72 }) {
  const t = (theta * Math.PI) / 180;
  const co = Math.cos(t);
  const si = Math.sin(t);
  // One pixel of height, in the plane's own coordinates.
  const up = (h) => [(si * h) / k, (co * h) / k];
  const prism = (px, py, w, h, r, height, side, lift) => {
    let out = '';
    for (let i = Math.ceil(height); i > 0; i--) {
      const [dx, dy] = up(i + lift);
      out += rect(px + dx, py + dy, w, h, r, darker(side, 0.22 * (i / height)));
    }
    const [dx, dy] = up(lift);
    return [out, px + dx, py + dy];
  };
  const W = 4 * U - GAP;
  const H = 3 * U - GAP;
  const pad = 26;
  const [sx, sy] = up(48);
  let out = `<g filter="url(#blur)" opacity=".34">${rect(-pad + sx + 10, -pad + sy, W + 52, H + 52, 44, '#2a2350')}</g>`;
  out += prism(-pad, -pad, W + 52, H + 52, 44, 30, '#C9C5DC', 0)[0];
  out += rect(-pad, -pad, W + 52, H + 52, 44, 'url(#plate)') + rect(-12, -12, W + 24, H + 24, 30, '#D9D5E8');
  const order = [...KEYS].sort((a, b) => a.at[1] + (a.span?.[1] ?? 1) - b.at[1] - (b.span?.[1] ?? 1) || a.at[0] - b.at[0]);
  for (const key of order) {
    const [w, h] = (key.span ?? [1, 1]).map((n) => n * U - GAP);
    const height = key.down ? 9 : 26;
    const [sides, tx, ty] = prism(key.at[0] * U, key.at[1] * U, w, h, 20, height, key.side, -height);
    if (key.down) out += `<g filter="url(#glow)">${rect(tx - 5, ty + 3, w + 8, h + 8, 24, '#8F7CFF')}</g>`;
    out += sides + rect(tx, ty, w, h, 20, key.cap) + rect(tx + 9, ty + 7, w - 18, h - 18, 14, 'url(#dish)');
    out += rect(tx + 1.2, ty + 1.2, w - 2.4, h - 2.4, 18.8, 'none', `stroke="#fff" stroke-opacity="${key.down ? 0.22 : 0.55}" stroke-width="2"`);
    const cx = tx + w / 2;
    const cy = ty + h / 2 - 2;
    const stroke = `fill="none" stroke="${key.ink}" stroke-linecap="round" stroke-linejoin="round"`;
    if (key.face === 'beityy') {
      const size = w * 0.66;
      const face = readFileSync(resolve(siteDir, 'src/data/beityy-face.ts'), 'utf8').match(/`([\s\S]*)`/)[1];
      out += face.replace('<svg ', `<svg x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" `);
    } else if (key.face === 'splittyy') {
      out += `<g transform="translate(${cx} ${cy}) scale(${54 / 844}) translate(-512 -518)" ${stroke} stroke-width="126"><path d="M168 350 340 588 512 350M340 588V776"/><circle cx="340" cy="284" r="87" fill="${key.ink}" stroke="none"/><g stroke="#fff"><path d="M512 350 684 588 856 350M684 588V776"/><circle cx="684" cy="284" r="87" fill="#fff" stroke="none"/></g><path d="M512 458 460.9 386.9A63 63 0 1 1 563.1 386.9Z" fill="#FF6B6B" stroke="none"/></g>`;
    } else if (key.face === 'eventyy') {
      const seat = (i) => ((i * 45 + 22.5) * Math.PI) / 180;
      out += `<circle cx="${cx}" cy="${cy}" r="10.7" fill="${key.ink}"/>`;
      for (let i = 0; i < 8; i++) {
        out += `<circle cx="${(cx + 20.9 * Math.sin(seat(i))).toFixed(2)}" cy="${(cy - 20.9 * Math.cos(seat(i))).toFixed(2)}" r="4.9" fill="${i ? key.ink : '#FFB938'}"/>`;
      }
    } else if (key.face === 'salonyy') {
      out += `<clipPath id="nail"><path d="M116 216a140 140 0 0 1 280 0v140a80 80 0 0 1-80 80H196a80 80 0 0 1-80-80Z"/></clipPath><g transform="translate(${cx} ${cy}) scale(${50 / 360}) translate(-256 -256)"><g clip-path="url(#nail)"><path d="M116 76h280v360H116Z" fill="${key.ink}"/><path d="M440 236C380 132 176 128 180 214C184 284 328 238 332 310C336 392 160 398 72 284V470H440Z" fill="#F2416B"/><path d="M440 236C380 132 176 128 180 214C184 284 328 238 332 310C336 392 160 398 72 284" fill="none" stroke="${key.cap}" stroke-width="28"/></g></g>`;
    } else if (key.face === 'stackup') {
      [2, 4, 6].forEach((coins, x) => {
        for (let y = 0; y < coins; y++) {
          const top = x === 2 && y === 5;
          out += `<rect x="${cx - 24 + 2 + x * 15.5}" y="${cy - 24 + 39 - y * 7}" width="13" height="5.6" rx="2.8" fill="${top ? '#fff' : key.ink}"/>`;
        }
      });
    } else if (key.face === 'IRIS') {
      out += `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-family="Bric Bold" font-size="44" letter-spacing="-1" fill="${key.ink}">IRIS</text>`;
    } else {
      out += `<g transform="translate(${cx} ${cy}) scale(1.9) translate(-12 -12)" ${stroke} stroke-width="2">${icon(key.face)}</g>`;
    }
  }
  const m = [co, si * k, -si, co * k].map((v) => (v * scale).toFixed(5)).join(' ');
  return `<g transform="translate(${x} ${y}) matrix(${m} 0 0)">${out}</g>`;
}

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ECE9F6"/></linearGradient>
    <linearGradient id="dish" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${keypad({ x: 628, y: 262, scale: 1.09 })}
  <g font-family="Bric Bold" fill="${INK}">
    <text x="58" y="204" font-size="164" letter-spacing="-7">Danny</text>
    <text x="58" y="346" font-size="164" letter-spacing="-7">Merhej</text>
    <text x="64" y="428" font-size="42" letter-spacing="-1">I build products,</text>
    <text x="64" y="474" font-size="42" letter-spacing="-1">end to end.</text>
  </g>
  <text x="64" y="562" font-family="DMS Semi" font-size="24" fill="${INK_2}">dannymerhej.com</text>
</svg>`;

await writeFile(
  resolve(publicDir, 'og.png'),
  await sharp(Buffer.from(og)).png({ palette: true, quality: 90 }).toBuffer(),
);
console.log('Wrote public/og.png');
