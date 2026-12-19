# Relaunch-Plan: huber-webdesign.com

Stand: 19.12.2026 · Branch: `entwicklung/relaunch` · Status: **Entwurf, nichts veröffentlicht**

---

## 1. Ausgangslage (was ich vorgefunden habe)

| Thema | Befund | Bedeutung für dich |
|---|---|---|
| Live-Website | `index.html` + `CNAME` (huber-webdesign.com) auf dem Branch `main` | Das ist die aktuell veröffentlichte Seite. Sie wird **nicht** verändert. |
| Automatische Veröffentlichung | `.github/workflows/pages.yml` veröffentlicht auf GitHub Pages – **nur bei einem Push auf `main`** | Arbeiten im Branch `entwicklung/relaunch` lösen **keine** Veröffentlichung aus. |
| Weiterer Branch | `claude/friendly-gates-ollrft` auf GitHub (identisch mit `main`) | Wird nicht angefasst. |
| Fremde Dateien im Ordner | Im lokalen Ordner liegt ein **nicht eingechecktes Astro-Projekt für „MAF Tirol“** (`src/`, `public/`, `package.json`, `README.md`, `AUDIT.md`, `.github/workflows/deploy.yml` …) | Gehört offenbar zu einem anderen Kundenprojekt. Ich habe es **nicht verändert und nicht eingecheckt**. Achtung: Würde jemand diese Dateien auf `main` hochladen, würde `deploy.yml` die MAF-Seite auf deiner Domain veröffentlichen. Empfehlung: in einen eigenen Ordner/ein eigenes Repository verschieben. |

## 2. Recherche: Was macht die besten europäischen Webdesign-Websites aus?

Es gibt keine offizielle „Top 20 Europa“-Liste. Ich habe deshalb 20 international ausgezeichnete Studios
(u. a. Awwwards-/Webby-Preisträger) gezielt angesehen; 18 davon konnten ausgewertet werden:
Immersive Garden (Paris), Lusion (Bristol), Dogstudio (Belgien), Hello Monday (Kopenhagen), Build in Amsterdam,
14islands (Stockholm), wild (Wien), Edenspiekermann (Berlin/Amsterdam), Exo Ape (NL), Studio Dumbar (NL),
Zum Kuckuck (Würzburg), Unseen (Bristol), Obys, Merci-Michel (Paris), Pentagram (London), Spring/Summer (Kopenhagen),
dazu Noomo und Locomotive als außereuropäische Vergleichswerte. (Moodley, Graz, war technisch nicht erreichbar.)

### Was diese Seiten gemeinsam haben – und was ich übernehme

| Muster | Beispiel | Umsetzung bei dir |
|---|---|---|
| **Ein klarer Satz im Hero**, der sagt, was man bekommt | Edenspiekermann „Design strategy that ships“, Spring/Summer listet die Leistungen direkt | Hero: klare Positionierung für Betriebe in Tirol + Leistungen als Stichworte |
| **Kurze Navigation (4–6 Punkte) + dauerhaft sichtbarer Kontakt-Button** | Lusion, Locomotive „Let's talk“ | 5 Menüpunkte + Button „Projekt anfragen“, am Handy zusätzlich Anruf-/Mail-Leiste |
| **Leistungen als benannte Blöcke mit Klartext** | Edenspiekermann, Noomo | 5 Leistungskarten, jede mit eigener Unterseite |
| **Projektkarten: Name + Einzeiler + Tags** | Dogstudio, 14islands, Obys (nummeriert) | Referenzkarten mit Nummer, Branche, Tags – ehrlich als Konzeptstudie gekennzeichnet |
| **Ehrliche „kleines Team“-Positionierung** | Spring/Summer: „small team by choice … you work directly with the people …“ | „Ein Ansprechpartner von Anfang bis Ende“ – passt perfekt zu einem Ein-Personen-Studio |
| **Kontakt mehrfach und direkt sichtbar** (Telefon, E-Mail, Ort) | Spring/Summer, Unseen, Locomotive | Visitenkarten-Kontaktbereich wie auf deinem Beispielbild, auf jeder Seite Kontakt-Block |
| **Text statt nur Bilder** (lesbar für Menschen, Google und KI) | Zum Kuckuck schreibt Referenzen auch als Text aus | Alle Inhalte sind echtes HTML, keine Inhalte erst per JavaScript |
| **Zurückhaltende Bewegung als Akzent** | Obys, Edenspiekermann | Sanftes Einblenden beim Scrollen, Hover-Effekte, Laufband – respektiert „Bewegung reduzieren“ |
| **Maschinenlesbare Infos für KI** | Build in Amsterdam verlinkt `llms.txt` | `llms.txt`, strukturierte Daten, FAQ in Antwortform |
| **Große, selbstbewusste Typografie** | fast alle | Eigene Schrift „Inter Tight“ lokal eingebunden (keine Google-Server, DSGVO-freundlich) |

### Was ich bewusst NICHT übernehme

- Schwere 3D/WebGL-Effekte (Lusion, Immersive Garden) → langsam, schlecht am Handy.
- Startbildschirme / „Enter with sound“ (Unseen) → Hürde für Besucher.
- Scroll-Hijacking und Text, der erst durch Animation erscheint → schlecht für Google und Barrierefreiheit.
- Logowände, Kundenzahlen, Bewertungen und Preise → **hast du noch nicht, daher wird nichts erfunden.**

## 3. Seitenstruktur (eigene URLs = bessere Auffindbarkeit)

```
/                                Startseite
/leistungen/                     Übersicht aller Leistungen
/leistungen/webdesign/           Professionelles Webdesign
/leistungen/website-relaunch/    Modernisierung alter Websites
/leistungen/seo/                 Suchmaschinenoptimierung (lokal Tirol)
/leistungen/geo-ki-suche/        Optimierung für KI-Suchmaschinen (GEO)
/leistungen/website-betreuung/   Website-Betreuung
/referenzen/                     Referenzen (aktuell: 2 Konzeptstudien, klar gekennzeichnet)
/ueber-mich/                     Über Christoph Huber
/kontakt/                        Kontakt mit Visitenkarten-Design + Formular
/impressum/                      Impressum (Lücken markiert)
/datenschutz/                    Datenschutz (Vorlage, Lücken markiert)
/404.html                        Fehlerseite
```

## 4. Design

- Basis: **dein HTML-Entwurf** (dunkles Grün-Schwarz, Neon-Lime `#c9fc67`, Creme-Papier, CSS-Mockups statt Fotos).
- Neu: Schrift Inter Tight, Laufband mit Leistungen, nummerierte Leistungs- und Referenzlisten, Breadcrumbs, Kontakt-Leiste am Handy.
- **Kontaktbereich wie dein Beispielbild**: links eine schräg liegende Visitenkarte mit Schatten (Name in Großbuchstaben,
  „Gründer“, Trennlinie, Icons für Ort/Telefon/E-Mail, senkrechte Linie, Logo, Web-Adresse, Slogan in Kursiv),
  rechts ein kurzer Text, Trennlinie, Firmenname fett und die Kontaktdaten mit kleinen Icons in Akzentfarbe.
- Deine Daten: Christoph Huber · Breitenbach am Inn, Tirol · +43 650 2701677 · office@huber-webdesign.com

## 5. Technik

- **Reines HTML, CSS und JavaScript** im Ordner `site/` – keine Frameworks, keine externen Dienste, keine Cookies.
- Kopf- und Fußbereich sind auf allen Seiten gleich. Damit du nicht 13 Dateien einzeln pflegen musst, erzeugt ein kleines
  Skript (`generator/build.mjs`, nur Node.js, keine Zusatzpakete) die HTML-Dateien und die `sitemap.xml`.
  CSS und JavaScript liegen direkt in `site/assets/` und werden dort bearbeitet.
- **Cloudflare Workers**: `wrangler.jsonc` liefert den Ordner `site/` als statische Assets aus (inkl. 404-Seite,
  `_headers` für Caching und Sicherheits-Header). Es gibt **keinen** automatischen Cloudflare-Workflow in GitHub.
- Ladezeit: 1 CSS-Datei, 1 kleine JS-Datei, 1 Schriftdatei (~48 KB), keine Fotos nötig, Bilder für Social Media als optimierte PNG.

## 6. SEO & GEO

- Individueller `<title>` und Meta-Beschreibung je Seite, genau eine `<h1>` pro Seite, logische `<h2>/<h3>`.
- Canonical-URLs auf `https://huber-webdesign.com/…`
- `sitemap.xml`, `robots.txt` (erlaubt Google, Bing sowie KI-Crawler wie GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended)
- `llms.txt`: kompakte Zusammenfassung für KI-Systeme
- Strukturierte Daten (JSON-LD): `ProfessionalService` (Firma, Ort Breitenbach am Inn, Einzugsgebiet Tirol/Österreich),
  `Person` (du), `Service` je Leistungsseite, `FAQPage`, `BreadcrumbList`, `WebSite`
- Lokale SEO: Tirol, Bezirk Kufstein, Unterinntal, Schwaz, Innsbruck natürlich in den Texten – ohne Keyword-Spam.
- Interne Verlinkung: jede Leistungsseite verlinkt verwandte Leistungen, Referenzen und Kontakt.

## 7. WhatsApp-Vorschau (Logo beim Teilen)

- Eigenes Vorschaubild 1200 × 630 px (`og-image.png`) im Huber-Design mit Logo, plus Open-Graph-Tags
  (`og:title`, `og:description`, `og:image`, Größe, Alt-Text). WhatsApp, Facebook, LinkedIn & Co. zeigen das beim Teilen an.
- Favicon (SVG + PNG), Apple-Touch-Icon und Web-Manifest mit dem „h.“-Logo.
- Hinweis: WhatsApp merkt sich alte Vorschauen eine Zeit lang – nach der Veröffentlichung kann es etwas dauern.

## 8. Was du noch ergänzen musst (ohne das bitte nicht veröffentlichen)

1. **Impressum**: Straße + Hausnummer, Postleitzahl (vermutlich 6252), Unternehmensgegenstand, Gewerbebehörde,
   WKO-Mitgliedschaft, ggf. UID-Nummer. Felder sind gelb als „BITTE ERGÄNZEN“ markiert.
2. **Datenschutz**: Vorlage ist auf die tatsächliche Technik abgestimmt (keine Cookies, kein Tracking, Cloudflare-Hosting,
   Kontakt per E-Mail). Bitte rechtlich prüfen lassen.
3. **Foto von dir** für „Über mich“ (aktuell ein „CH“-Platzhalter).
4. **Echte Referenzen**, sobald vorhanden (aktuell zwei klar gekennzeichnete Konzeptstudien).

## 9. Ablauf & Freigaben

1. ✅ Branch `entwicklung/relaunch` angelegt, Workflows geprüft
2. ✅ Recherche
3. ⏳ Website im Ordner `site/` bauen
4. ⏳ Lokale Vorschau Desktop + Smartphone zeigen
5. ⛔ **Wartet auf deine Freigabe:** Branch auf GitHub hochladen
6. ⛔ **Wartet auf deine Freigabe:** Cloudflare Worker einrichten / Domain umstellen / auf `main` übernehmen
