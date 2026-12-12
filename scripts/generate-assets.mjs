// Genera favicon, iconos PWA e imágenes Open Graph en /public.
// Uso: node scripts/generate-assets.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const out = (file) => fileURLToPath(new URL(`../public/${file}`, import.meta.url));
const portrait = fileURLToPath(new URL('../src/assets/images/martin-lara-portrait.jpg', import.meta.url));

const palette = ['#fc478e', '#984efd', '#4db9ca', '#9ccc44', '#ff7d1f'];

const markSvg = (size, radius = size / 2) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="${(radius / size) * 64}" fill="#202127"/>
  <text x="29" y="45" text-anchor="middle" font-family="Georgia, 'DM Serif Display', serif" font-size="40" fill="#f8f7f3">m</text>
  <circle cx="49" cy="42" r="4.5" fill="#fc478e"/>
</svg>`;

await writeFile(out('favicon.svg'), markSvg(64).trim() + '\n');
await sharp(Buffer.from(markSvg(180, 40))).resize(180, 180).png().toFile(out('apple-touch-icon.png'));
await sharp(Buffer.from(markSvg(512, 0))).resize(192, 192).png().toFile(out('icon-192.png'));
await sharp(Buffer.from(markSvg(512, 0))).resize(512, 512).png().toFile(out('icon-512.png'));

const og = {
  es: { eyebrow: 'DESARROLLADOR DE SOFTWARE · VERACRUZ, MX', line: 'Tecnología que conecta personas e ideas.' },
  en: { eyebrow: 'SOFTWARE DEVELOPER · VERACRUZ, MX', line: 'Technology that connects people &amp; ideas.' },
};

const W = 1200, H = 630;
const frame = { x: 790, y: 70, w: 330, h: 470 };
const archMask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${frame.w}" height="${frame.h}">
  <path d="M0 ${frame.w / 2} A${frame.w / 2} ${frame.w / 2} 0 0 1 ${frame.w} ${frame.w / 2} V${frame.h - 16} Q${frame.w} ${frame.h} ${frame.w - 16} ${frame.h} H16 Q0 ${frame.h} 0 ${frame.h - 16} Z" fill="#fff"/></svg>`);
const photo = await sharp(portrait)
  .resize(frame.w, frame.h, { fit: 'cover', position: 'top' })
  .composite([{ input: archMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

for (const [lang, t] of Object.entries(og)) {
  const ribbon = palette.map((c, i) => `<rect x="${(W / 5) * i}" y="${H - 10}" width="${W / 5}" height="10" fill="${c}"/>`).join('');
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <radialGradient id="h" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#9ccc44" stop-opacity=".35"/>
        <stop offset=".45" stop-color="#4db9ca" stop-opacity=".25"/>
        <stop offset=".8" stop-color="#984efd" stop-opacity=".15"/>
        <stop offset="1" stop-color="#984efd" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="#f8f7f3"/>
    <circle cx="975" cy="280" r="260" fill="url(#h)"/>
    <circle cx="86" cy="96" r="7" fill="#9ccc44"/>
    <text x="106" y="102" font-family="Verdana, 'Nunito Sans', sans-serif" font-size="19" font-weight="700" letter-spacing="2.5" fill="#5f5f69">${t.eyebrow}</text>
    <text x="80" y="250" font-family="Georgia, 'DM Serif Display', serif" font-size="88" fill="#202127" letter-spacing="-2">Martín Lara</text>
    <text x="80" y="345" font-family="Georgia, 'DM Serif Display', serif" font-size="88" fill="#202127" letter-spacing="-2">Olivares</text>
    <text x="82" y="420" font-family="Georgia, 'DM Serif Display', serif" font-style="italic" font-size="36" fill="#7436e0">${t.line}</text>
    <rect x="80" y="490" width="232" height="52" rx="26" fill="#202127"/>
    <text x="196" y="524" text-anchor="middle" font-family="Verdana, 'Nunito Sans', sans-serif" font-size="20" font-weight="700" fill="#f8f7f3">tinnlaroli.dev</text>
    <rect x="${frame.x - 6}" y="${frame.y - 6}" width="${frame.w + 12}" height="${frame.h + 12}" rx="22" fill="none"/>
    ${ribbon}
  </svg>`;
  await sharp(Buffer.from(bg))
    .composite([{ input: photo, left: frame.x, top: frame.y }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out(`og-${lang}.jpg`));
}

console.log('Assets generated in /public');
