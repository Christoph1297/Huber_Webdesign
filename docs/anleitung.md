# Anleitung – neue Website von Huber Webdesign

## Wo liegt was?

| Was | Datei |
|---|---|
| Fertige Website (das wird veröffentlicht) | `site/` |
| Texte der Leistungen, FAQ, Firmendaten | `generator/data.mjs` |
| Seitenaufbau, Startseite, Über mich, Impressum, Datenschutz | `generator/build.mjs` |
| Design (Farben, Abstände, Schrift) | `site/assets/css/style.css` |
| Menü, Formular, Animationen | `site/assets/js/main.js` |
| Logo, Favicon, WhatsApp-Vorschaubild | `generator/make-images.mjs` → `site/assets/img/` |
| Porträtfoto & Hero-Mockups (WebP) | Originale in `generator/quellbilder/`, umgerechnet mit `node generator/make-photos.mjs` → `site/assets/img/` |
| Cloudflare-Workers-Einstellungen | `wrangler.jsonc`, `site/_headers`, `site/_redirects` |

## Text ändern

1. Text in `generator/data.mjs` (oder `generator/build.mjs`) ändern.
2. Im Projektordner ausführen:

```powershell
node generator/build.mjs
```

3. Die HTML-Dateien in `site/` werden neu erzeugt (bitte dort nicht direkt bearbeiten, sonst wird es überschrieben).

## Fotos austauschen

1. Neues Bild mit **gleichem Dateinamen** in `generator/quellbilder/` legen (z. B. `christoph-huber.webp`).
2. `node generator/make-photos.mjs` ausführen – erzeugt alle Größen als WebP.
3. Danach `node generator/build.mjs` ausführen.

**Wichtig:** Nach jeder Änderung an `style.css` oder `main.js` immer `node generator/build.mjs` ausführen. Der Generator hängt dann eine neue Versionsnummer (`?v=…`) an, damit Besucher sofort das neue Design sehen statt einer alten, zwischengespeicherten Version.

## Lokale Vorschau

```powershell
python -m http.server 8080 --directory site
```

Dann im Browser `http://localhost:8080` öffnen.

## Vor der Veröffentlichung erledigen

- [ ] Straße + Hausnummer in `generator/data.mjs` bei `street` eintragen
- [ ] Gelb markierte Felder im Impressum und in der Datenschutzerklärung ausfüllen, rechtlich prüfen lassen
- [ ] Portrait-Foto für „Über mich“ einsetzen
- [ ] Persönliche Sätze auf „Über mich“ ergänzen (Stelle mit `TODO` im Code)
- [ ] Cloudflare: Unter „Security → Bots“ prüfen, dass KI-Crawler **nicht** blockiert werden
  (Cloudflare blockiert KI-Crawler bei neuen Domains teilweise standardmäßig) und die „verwaltete robots.txt“ ausschalten,
  damit unsere `robots.txt` gilt
- [ ] Hosting-Umstieg entscheiden: Die alte Seite läuft über GitHub Pages (`.github/workflows/pages.yml` auf `main`).
  Vor einem Merge auf `main` muss dieser Workflow angepasst oder entfernt werden, sonst würde GitHub Pages den ganzen
  Projektordner veröffentlichen.

## Veröffentlichen auf Cloudflare Workers (nur nach Freigabe)

```powershell
npx wrangler login
```

```powershell
npx wrangler deploy
```

Danach ist die Seite unter einer `*.workers.dev`-Adresse erreichbar und kann getestet werden.
Erst wenn alles passt, wird in `wrangler.jsonc` die Domain aktiviert und die DNS-Einstellung umgestellt.

## WhatsApp-Vorschau testen

Nach der Veröffentlichung den Link z. B. im Facebook „Sharing Debugger“ prüfen. WhatsApp speichert alte Vorschauen
einige Zeit – ein Test mit `https://huber-webdesign.com/?v=2` zeigt sofort die neue Vorschau.
