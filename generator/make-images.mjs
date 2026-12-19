// =========================================================
// Erzeugt Logo-Grafiken: Favicon, App-Icons und das Vorschaubild
// für WhatsApp, Facebook, LinkedIn & Co. (og-image.png, 1200 × 630).
// Nur nötig, wenn sich Logo oder Vorschaubild ändern sollen.
// Benötigt das Paket "sharp":  npm install sharp  →  node generator/make-images.mjs
// =========================================================
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const IMG = join(SITE, 'assets', 'img');
mkdirSync(IMG, { recursive: true });

const INK = '#141714', LIME = '#c9fc67', PAPER = '#f5f4ee';

// Logo-Zeichen "h." – als Pfad-freie SVG-Grafik
const mark = (size, radius, bg = LIME, fg = INK) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="${radius}" fill="${bg}"/>
  <text x="30.5" y="47" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="44" letter-spacing="-4" fill="${fg}">h.</text>
</svg>`;

// Favicon als SVG (skaliert scharf)
writeFileSync(join(IMG, 'favicon.svg'), mark(64, 14));

// PNG-Icons
const png = (svg, w, h = w) => sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toBuffer();
const app = (size, pad) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${INK}"/><g transform="translate(${pad} ${pad}) scale(${(size - 2 * pad) / 64})">${mark(64, 14).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
writeFileSync(join(IMG, 'icon-192.png'), await png(app(192, 30), 192));
writeFileSync(join(IMG, 'icon-512.png'), await png(app(512, 80), 512));
writeFileSync(join(IMG, 'apple-touch-icon.png'), await png(app(180, 28), 180));

// favicon.ico (enthält ein 32×32-PNG)
const ico32 = await png(mark(32, 7), 32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(ico32.length, 14); header.writeUInt32LE(22, 18);
writeFileSync(join(SITE, 'favicon.ico'), Buffer.concat([header, ico32]));

// Vorschaubild für Social Media / WhatsApp – Logo mittig, damit es auch bei quadratischem Zuschnitt sichtbar bleibt
const grid = Array.from({ length: 33 }, (_, i) => `<line x1="${i * 38}" y1="0" x2="${i * 38}" y2="630"/>`).join('') + Array.from({ length: 17 }, (_, i) => `<line x1="0" y1="${i * 38}" x2="1200" y2="${i * 38}"/>`).join('');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="50%" cy="42%" r="55%"><stop offset="0" stop-color="#3f5a30"/><stop offset=".55" stop-color="#1c231b"/><stop offset="1" stop-color="${INK}"/></radialGradient>
    <radialGradient id="fade" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g stroke="#acbfa4" stroke-opacity=".12" stroke-width="1" mask="url(#m)">${grid}</g>
  <g transform="translate(505 92)">
    <rect width="190" height="190" rx="40" fill="${LIME}"/>
    <text x="91" y="140" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="132" letter-spacing="-12" fill="${INK}">h.</text>
  </g>
  <text x="600" y="380" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="64" letter-spacing="-3" fill="#fffefa">huber<tspan fill="${LIME}">.</tspan>webdesign</text>
  <text x="600" y="446" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="34" letter-spacing="-1" fill="#d9dfd4">Websites, die Eindruck machen.</text>
  <text x="600" y="540" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="20" letter-spacing="5" fill="#9fb08f">WEBDESIGN · SEO · GEO · AUS TIROL</text>
  <rect x="0" y="618" width="1200" height="12" fill="${LIME}"/>
</svg>`;
writeFileSync(join(IMG, 'og-image.png'), await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer());

console.log('✓ Favicon, App-Icons und og-image.png erzeugt.');
