// Erzeugt die Fotos der Website als optimierte WebP-Dateien in mehreren Größen.
// Originale liegen in generator/quellbilder/, Ergebnis in site/assets/img/.
// Aufruf:  node generator/make-photos.mjs   (benötigt das Paket "sharp")
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const src = f => join(HERE, 'quellbilder', f);
const out = f => join(HERE, '..', 'site', 'assets', 'img', f);
const OUT = out('');
mkdirSync(OUT, { recursive: true });

const webp = { quality: 78, effort: 6, smartSubsample: true };
const jobs = [];

// Porträt: vollständiges Foto im Querformat 3:2, ohne Zuschnitt
for (const w of [480, 800, 1200]) {
  jobs.push(sharp(src('christoph-huber.webp')).resize(w, Math.round(w / 1.5))
    .webp(webp).toFile(out(`christoph-huber-${w}.webp`)));
}
// Mockups: 3:2, drei Breiten für srcset
for (const name of ['mockup-tischlerei', 'mockup-metalltechnik']) {
  for (const w of [480, 800, 1200]) {
    jobs.push(sharp(src(`${name}.webp`)).resize(w, Math.round(w / 1.5))
      .webp(webp).toFile(out(`${name}-${w}.webp`)));
  }
}

const results = await Promise.all(jobs);
console.log(`${results.length} Bilder erzeugt:`, results.map(r => `${r.width}×${r.height} ${Math.round(r.size / 1024)} KB`).join(', '));
