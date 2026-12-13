// Genera, a partir del logo de tinnlaroli.dev:
// - variantes del símbolo para tema claro y oscuro (src/assets/brand)
// - favicon (svg + ico), iconos PWA, apple-touch-icon e imágenes Open Graph (public)
// Uso: npm run assets:generate
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const out = (file) => path(`public/${file}`);

const BG = '#0d1117'; // fondo de la terminal (GitHub Dark)
const FG = [230, 237, 243]; // #e6edf3

/* ---------- Símbolo: original (claro) y con trazos claros (oscuro) ---------- */
const source = sharp(path('src/assets/brand/source-mark.png')).ensureAlpha().trim();
const { data, info } = await source.raw().toBuffer({ resolveWithObject: true });
const darkData = Buffer.from(data);
for (let i = 0; i < darkData.length; i += 4) {
  const [r, g, b, a] = [darkData[i], darkData[i + 1], darkData[i + 2], darkData[i + 3]];
  if (!a) continue;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  // Los trazos azul marino del logo pasan a texto claro; los colores se quedan.
  if (max < 110 && max - min < 60) [darkData[i], darkData[i + 1], darkData[i + 2]] = FG;
}
const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
const markLight = await sharp(data, raw).png().toBuffer();
const markDark = await sharp(darkData, raw).png().toBuffer();
await sharp(markLight).resize({ width: 512 }).png({ compressionLevel: 9 }).toFile(path('src/assets/brand/mark-light.png'));
await sharp(markDark).resize({ width: 512 }).png({ compressionLevel: 9 }).toFile(path('src/assets/brand/mark-dark.png'));

/** Símbolo claro centrado sobre el fondo oscuro de la terminal. */
const tile = async (size, { padding = 0.18, radius = 0.22 } = {}) => {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(markDark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const r = Math.round(size * radius);
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${BG}"/></svg>`);
  return sharp(bg).composite([{ input: mark, gravity: 'center' }]).png();
};

/* ---------- Favicons ---------- */
const fav = async (size, variant) =>
  (await sharp(variant).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()).toString('base64');
// SVG que cambia de variante según el tema del sistema.
await writeFile(
  out('favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>.d{display:none}@media (prefers-color-scheme:dark){.l{display:none}.d{display:inline}}</style>
  <image class="l" width="64" height="64" href="data:image/png;base64,${await fav(64, markLight)}"/>
  <image class="d" width="64" height="64" href="data:image/png;base64,${await fav(64, markDark)}"/>
</svg>\n`,
);
// favicon.ico con PNG embebido (formato válido desde Windows Vista).
const ico32 = await (await tile(32, { padding: 0.08, radius: 0.2 })).toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico32.length, 14); header.writeUInt32LE(22, 18);
await writeFile(out('favicon.ico'), Buffer.concat([header, ico32]));

await (await tile(180, { radius: 0 })).toFile(out('apple-touch-icon.png'));
await (await tile(192)).toFile(out('icon-192.png'));
await (await tile(512, { padding: 0.22, radius: 0 })).toFile(out('icon-512.png'));

/* ---------- Open Graph ---------- */
const og = {
  es: { eyebrow: 'DESARROLLADOR DE SOFTWARE · VERACRUZ, MX', line: 'Código que deja huella.' },
  en: { eyebrow: 'SOFTWARE DEVELOPER · VERACRUZ, MX', line: 'Code that leaves a mark.' },
};
const W = 1200, H = 630;
const portrait = path('src/assets/images/martin-lara-cutout.png');
const frame = { x: 800, y: 80, w: 320, h: 470 };
const r = frame.w / 2;
const archPath = `M${frame.x} ${frame.y + r} A${r} ${r} 0 0 1 ${frame.x + frame.w} ${frame.y + r} V${frame.y + frame.h - 16} Q${frame.x + frame.w} ${frame.y + frame.h} ${frame.x + frame.w - 16} ${frame.y + frame.h} H${frame.x + 16} Q${frame.x} ${frame.y + frame.h} ${frame.x} ${frame.y + frame.h - 16} Z`;
// Recorte con fondo transparente: la cabeza sobresale del arco y los lados se recortan al marco.
const cw = Math.round(frame.w * 1.55);
const resized = await sharp(portrait).resize({ width: cw }).png().toBuffer({ resolveWithObject: true });
const ch = resized.info.height;
const cropped = await sharp(resized.data).extract({ left: Math.round((cw - frame.w) / 2), top: 0, width: frame.w, height: ch }).png().toBuffer();
const sideMask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${frame.w}" height="${ch}">
  <path d="M0 0H${frame.w}V${ch - 16}Q${frame.w} ${ch} ${frame.w - 16} ${ch}H16Q0 ${ch} 0 ${ch - 16}Z" fill="#fff"/></svg>`);
const photo = await sharp(cropped).composite([{ input: sideMask, blend: 'dest-in' }]).png().toBuffer();
const photoTop = frame.y + frame.h - ch;
const ogMark = await sharp(markDark).resize({ height: 92 }).png().toBuffer();

for (const [lang, t] of Object.entries(og)) {
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <radialGradient id="h" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#bc8cff" stop-opacity=".35"/>
        <stop offset=".5" stop-color="#58a6ff" stop-opacity=".18"/>
        <stop offset="1" stop-color="#39c5cf" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#bc8cff"/><stop offset="1" stop-color="#58a6ff"/></linearGradient>
      <pattern id="g" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#f0f6fc" stroke-opacity=".04"/></pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="${BG}"/>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <circle cx="960" cy="300" r="300" fill="url(#h)"/>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1630"/><stop offset="1" stop-color="#0f1b2e"/></linearGradient>
    <path d="${archPath}" fill="url(#a)" stroke="#f0f6fc" stroke-opacity=".08"/>
    <text x="180" y="122" font-family="Verdana, 'Nunito Sans', sans-serif" font-size="34" font-weight="700" fill="#e6edf3">tinnlaroli<tspan fill="#58a6ff">.dev</tspan></text>
    <text x="182" y="156" font-family="Verdana, 'Nunito Sans', sans-serif" font-size="16" font-weight="700" letter-spacing="2.2" fill="#8d96a0">${t.eyebrow}</text>
    <text x="80" y="300" font-family="Georgia, 'DM Serif Display', serif" font-size="84" fill="#e6edf3" letter-spacing="-2">Martín Lara</text>
    <text x="80" y="390" font-family="Georgia, 'DM Serif Display', serif" font-size="84" fill="#e6edf3" letter-spacing="-2">Olivares</text>
    <text x="82" y="468" font-family="Georgia, 'DM Serif Display', serif" font-style="italic" font-size="40" fill="url(#t)">${t.line}</text>
    <rect x="0" y="${H - 6}" width="${W}" height="6" fill="url(#t)"/>
  </svg>`;
  await sharp(Buffer.from(bg))
    .composite([
      { input: ogMark, left: 80, top: 70 },
      { input: photo, left: frame.x, top: photoTop },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out(`og-${lang}.jpg`));
}

console.log('Assets generated in /public and src/assets/brand');
