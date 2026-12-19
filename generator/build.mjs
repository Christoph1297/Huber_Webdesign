// =========================================================
// HUBER WEBDESIGN – Seiten-Generator
// Erzeugt alle HTML-Seiten, sitemap.xml, robots.txt und llms.txt im Ordner site/.
// Aufruf im Projektordner:  node generator/build.mjs
// Keine Zusatzpakete nötig – nur Node.js.
// =========================================================
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, FAQ_HOME } from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const TODAY = new Date().toISOString().slice(0, 10);
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const attr = s => String(s).replace(/&(?!(?:amp|quot|lt|gt|#\d+);)/g, '&amp;').replace(/"/g, '&quot;');
const soft = t => t.replace('Suchmaschinenoptimierung', 'Suchmaschinen&shy;optimierung').replace('Suchmaschinen (GEO)', 'Such&shy;maschinen (GEO)');
const BIZ_ID = `${SITE.url}/#business`;
const PERSON_ID = `${SITE.url}/#person`;
// Versionsnummer aus dem Dateiinhalt: ändert sich CSS/JS, laden Browser automatisch die neue Datei
const ver = f => createHash('sha256').update(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'site', f))).digest('hex').slice(0, 8);
const CSS_V = ver('assets/css/style.css'), JS_V = ver('assets/js/main.js');

// ---------- Icons (eigene, schlichte Linien-Icons) ----------
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 6 6l1.5-2.3L20 14.5V18a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/></symbol>
<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></symbol>
</svg>`;
const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

// ---------- Navigation ----------
const NAV = [
  ['/leistungen/', 'Leistungen'],
  ['/referenzen/', 'Referenzen'],
  ['/ueber-mich/', 'Über mich'],
  ['/#ablauf', 'Ablauf'],
  ['/kontakt/', 'Kontakt'],
];

const brand = `<span class="brand-mark" aria-hidden="true">h.</span><span>huber.<small>webdesign</small></span>`;

function header(path) {
  const links = NAV.map(([href, label]) => {
    const current = href !== '/#ablauf' && (path === href || (href !== '/' && path.startsWith(href)));
    return `<a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');
  return `<header class="site-header">
  <div class="container nav">
    <a class="brand" href="/" aria-label="Huber Webdesign – Startseite">${brand}</a>
    <button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false"><span class="label">Menü</span><span class="bars" aria-hidden="true"></span></button>
    <nav class="nav-links" id="navigation" aria-label="Hauptnavigation">${links}
      <div class="nav-mobile-extra"><a href="${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><a class="button button-primary" href="/kontakt/">Projekt anfragen ${icon('arrow')}</a></div>
    </nav>
    <a class="button button-primary nav-cta" href="/kontakt/">Projekt anfragen ${icon('arrow')}</a>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-main">
      <div><a class="brand" href="/" aria-label="Huber Webdesign – Startseite">${brand}</a><p>Individuelles Webdesign aus Breitenbach am Inn für Betriebe in Tirol und ganz Österreich.</p></div>
      <div><h2>Leistungen</h2><div class="footer-links">${SERVICES.map(s => `<a href="/leistungen/${s.slug}/">${s.short === 'Relaunch' ? 'Website-Relaunch' : s.short === 'Betreuung' ? 'Website-Betreuung' : s.short}</a>`).join('')}</div></div>
      <div><h2>Entdecken</h2><div class="footer-links"><a href="/referenzen/">Referenzen</a><a href="/ueber-mich/">Über mich</a><a href="/#ablauf">Ablauf</a><a href="/#faq">Häufige Fragen</a><a href="/kontakt/">Kontakt</a></div></div>
      <div><h2>Kontakt</h2><div class="footer-links"><span>${SITE.owner}</span><span>${SITE.zip} ${SITE.city}, ${SITE.region}</span><a href="${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
    </div>
    <div class="footer-big" aria-hidden="true">huber<span>.</span>webdesign</div>
    <div class="footer-bottom"><span>© <span id="year">${new Date().getFullYear()}</span> Huber Webdesign · ${SITE.owner}</span><div class="footer-legal"><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></div><a href="#top">Nach oben ↑</a></div>
  </div>
</footer>
<nav class="mobile-bar" aria-label="Schnellkontakt"><a href="${SITE.phoneHref}">${icon('phone')} Anrufen</a><a href="mailto:${SITE.email}">${icon('mail')} E-Mail</a><a href="/kontakt/">Anfrage ${icon('arrow')}</a></nav>`;
}

// ---------- Strukturierte Daten ----------
const address = { '@type': 'PostalAddress', ...(SITE.street ? { streetAddress: SITE.street } : {}), postalCode: SITE.zip, addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country };
const businessSchema = {
  '@type': 'ProfessionalService',
  '@id': BIZ_ID,
  name: SITE.name,
  alternateName: 'huber.webdesign',
  description: 'Webdesign, Website-Relaunch, SEO, GEO (Optimierung für KI-Suchmaschinen) und Website-Betreuung für kleine und mittelständische Unternehmen, Handwerksbetriebe und Dienstleister in Tirol und Österreich.',
  url: `${SITE.url}/`,
  logo: `${SITE.url}/assets/img/icon-512.png`,
  image: `${SITE.url}${SITE.ogImage}`,
  telephone: SITE.phone.replace(/\s/g, ''),
  email: SITE.email,
  address,
  founder: { '@id': PERSON_ID },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Tirol' },
    { '@type': 'AdministrativeArea', name: 'Bezirk Kufstein' },
    { '@type': 'AdministrativeArea', name: 'Bezirk Schwaz' },
    { '@type': 'City', name: 'Innsbruck' },
    { '@type': 'Country', name: 'Österreich' },
  ],
  knowsLanguage: 'de',
  knowsAbout: ['Webdesign', 'Webentwicklung', 'Website-Relaunch', 'Suchmaschinenoptimierung', 'Lokale SEO', 'Generative Engine Optimization', 'Barrierefreiheit im Web', 'Website-Wartung'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Leistungen von Huber Webdesign',
    itemListElement: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${SITE.url}/leistungen/${s.slug}/#service`, name: s.name, url: `${SITE.url}/leistungen/${s.slug}/` } })),
  },
};
const personSchema = { '@type': 'Person', '@id': PERSON_ID, name: SITE.owner, image: `${SITE.url}/assets/img/christoph-huber-1200.webp`, givenName: 'Christoph', familyName: 'Huber', jobTitle: SITE.role, worksFor: { '@id': BIZ_ID }, url: `${SITE.url}/ueber-mich/`, email: SITE.email, telephone: SITE.phone.replace(/\s/g, ''), address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country } };
const websiteSchema = { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'de-AT', publisher: { '@id': BIZ_ID } };
const faqSchema = items => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbSchema = crumbs => ({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${href}` })) });

// ---------- Bausteine ----------
const breadcrumbs = crumbs => `<nav class="breadcrumbs" aria-label="Brotkrümelnavigation"><ol>${crumbs.map(([name, href], i) => i === crumbs.length - 1 ? `<li><span aria-current="page">${name}</span></li>` : `<li><a href="${href}">${name}</a></li>`).join('')}</ol></nav>`;

const faqList = items => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n');

const pageHero = ({ crumbs, eyebrow, h1, lead, actions = true }) => `<section class="page-hero">
  <div class="container">
    ${breadcrumbs(crumbs)}
    <div class="eyebrow">${eyebrow}</div>
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${actions ? `<div class="hero-actions"><a class="button button-primary" href="/kontakt/">Kostenloses Erstgespräch ${icon('arrow')}</a><a class="button button-outline" href="${SITE.phoneHref}">${icon('phone')} ${SITE.phone}</a></div>` : ''}
  </div>
</section>`;

const ctaBand = (title = 'Lass uns über<br>deine <em>Website</em> reden.') => `<section class="section-tight"><div class="container"><div class="cta-band reveal"><h2>${title}</h2><div class="hero-actions"><a class="button button-primary" href="/kontakt/">Projekt anfragen ${icon('arrow')}</a><a class="button button-outline" href="${SITE.phoneHref}">${icon('phone')} Anrufen</a></div></div></div></section>`;

// Visitenkarte im Stil des Beispielbilds
const businessCard = `<div class="bcard-stage reveal" aria-hidden="true">
  <div class="bcard">
    <div>
      <div class="bcard-name">Christoph Huber</div>
      <div class="bcard-role">Gründer &amp; Webdesigner</div>
      <hr class="bcard-rule">
      <ul class="bcard-list">
        <li>${icon('pin')}${SITE.city}, ${SITE.region}</li>
        <li>${icon('phone')}${SITE.phone}</li>
        <li>${icon('mail')}${SITE.email}</li>
      </ul>
    </div>
    <div class="bcard-divider"></div>
    <div class="bcard-side">
      <div class="bcard-logo">h.</div>
      <div class="bcard-brand">huber.<small>webdesign</small></div>
      <div class="bcard-url">huber-webdesign.com</div>
    </div>
    <div class="bcard-foot"><span>Webdesign aus Tirol</span><em>${SITE.slogan}</em></div>
  </div>
</div>`;

const contactLines = `<ul class="contact-lines">
  <li>${icon('pin')}<span>${SITE.zip} ${SITE.city} · ${SITE.region}</span></li>
  <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
  <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
  <li>${icon('globe')}<a href="/">huber-webdesign.com</a></li>
</ul>`;

const contactCardSection = (headingTag = 'h2', withForm = false) => `<section class="contact-card-section" id="kontakt-karte">
  <div class="container contact-layout">
    ${businessCard}
    <div class="contact-info reveal">
      <div class="eyebrow" style="margin-bottom:22px">Persönlich erreichbar</div>
      <${headingTag} class="heading" style="font-size:clamp(38px,4.4vw,62px);margin-bottom:26px">Ein Ansprech&shy;partner.<br><em>Von Anfang an.</em></${headingTag}>
      <p class="intro">Christoph Huber ist Gründer von Huber Webdesign. Er gestaltet und entwickelt jede Website selbst, kümmert sich um Texte, Technik und Sichtbarkeit bei Google und KI-Suchmaschinen – persönlich, verständlich und mit kurzen Wegen aus Breitenbach am Inn.</p>
      <hr>
      <p class="company">Huber Webdesign</p>
      ${contactLines}
      <div class="contact-actions"><a class="button button-dark" href="${SITE.phoneHref}">${icon('phone')} Jetzt anrufen</a><a class="button button-ghost" href="${withForm ? '#anfrage' : '/kontakt/'}">Anfrage schreiben ${icon('arrow')}</a></div>
    </div>
  </div>
</section>`;

const serviceOptions = ['Neue Website', 'Website-Relaunch', 'SEO', 'GEO / KI-Suche', 'Website-Betreuung', 'Sonstiges'];
const contactForm = `<section class="contact" id="anfrage">
  <div class="container contact-grid">
    <div class="contact-copy reveal"><div class="eyebrow">Dein Projekt beginnt hier</div><h2>Bereit für<br>deinen neuen<br>Auftritt?</h2><p>Erzähl mir kurz von deiner Idee. Ich melde mich persönlich bei dir – das Erstgespräch ist kostenlos und unverbindlich.</p>${contactLines}</div>
    <form class="contact-form reveal" id="contact-form">
      <div class="form-row"><div class="field"><label for="name">Dein Name *</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">Deine E-Mail *</label><input id="email" name="email" type="email" autocomplete="email" required></div></div>
      <div class="form-row"><div class="field"><label for="phone">Telefon (optional)</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div><div class="field"><label for="service">Worum geht's?</label><select id="service" name="service"><option value="">Bitte auswählen</option>${serviceOptions.map(o => `<option>${o}</option>`).join('')}</select></div></div>
      <div class="field"><label for="message">Deine Nachricht *</label><textarea id="message" name="message" placeholder="z. B. Ich habe einen Tischlereibetrieb im Bezirk Kufstein und brauche eine neue Website …" required></textarea></div>
      <button type="submit" class="button button-dark">Anfrage per E-Mail senden ${icon('arrow')}</button>
      <p class="form-note">Beim Absenden öffnet sich dein E-Mail-Programm mit einer fertigen Nachricht an ${SITE.email}. Es werden keine Daten auf dieser Website gespeichert. Mehr dazu in der <a href="/datenschutz/" style="text-decoration:underline">Datenschutzerklärung</a>.</p>
      <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;

const projects = [
  {
    cls: 'one', num: '01', name: 'Wildwerk', meta: 'Outdoor &amp; Lifestyle · Freies Designkonzept',
    label: 'Website-Konzept für ein fiktives Natur- und Outdoorstudio in Grün und Creme',
    art: `<div class="project-brand">WILDWERK<span>Studio &nbsp; Konzept &nbsp; Kontakt</span></div><div class="project-sample"><small>Natur. Bewegung. Freiheit.</small><strong>Raus aus<br>dem Alltag.</strong><span class="mock-cta">Entdecken ↗</span></div><div class="project-shape"></div>`,
    idea: 'Ein Outdoor-Anbieter, der Erlebnis statt Produktliste verkaufen will.',
    approach: 'Große, kraftvolle Headline, viel Weißraum, Naturtöne und eine klare Handlungsaufforderung.',
  },
  {
    cls: 'two', num: '02', name: 'Raum Studio', meta: 'Interior &amp; Architektur · Freies Designkonzept',
    label: 'Website-Konzept für ein fiktives Interior-Studio mit warmen Beige- und Brauntönen',
    art: `<div class="project-brand">raum.<span>About &nbsp; Work &nbsp; Kontakt</span></div><div class="project-sample"><small>Interior &amp; Architecture</small><strong>Raum für<br>das Wesentliche.</strong><span class="mock-cta">Portfolio ↗</span></div><div class="project-shape"></div>`,
    idea: 'Ein Interior-Studio, dessen Arbeiten ruhig und hochwertig wirken sollen.',
    approach: 'Warme Erdtöne, reduzierte Typografie und Bildflächen, die Projekten Raum geben.',
  },
];
const projectCard = (p, detail = false, h = 'h3') => `<article class="project reveal">
  <div class="project-art ${p.cls}" role="img" aria-label="${p.label}"><div aria-hidden="true" class="project-browser"><div class="window-bar"><i></i><i></i><i></i><b>Designkonzept</b></div><div class="project-body">${p.art}</div></div></div>
  <div class="project-info"><span class="service-num">${p.num}</span><div><${h}>${p.name}</${h}><p>${p.meta}</p></div><span class="tag">Konzeptstudie</span></div>
  ${detail ? `<div class="project-detail"><p><strong>Ausgangsidee:</strong> ${p.idea}</p><p><strong>Gestaltung:</strong> ${p.approach}</p></div>` : ''}
</article>`;

const steps = [
  ['Kennenlernen', 'Wir besprechen deinen Betrieb, deine Kunden und die Ziele deiner neuen Website – kostenlos und unverbindlich.'],
  ['Konzept &amp; Design', 'Ich entwickle Struktur, Texte und Design. Dein Feedback fließt direkt ein, bis es passt.'],
  ['Umsetzung', 'Das Design wird als schnelle, responsive Website umgesetzt, für Google &amp; KI optimiert und getestet.'],
  ['Go-live &amp; Betreuung', 'Nach deiner Freigabe geht die Website online. Auf Wunsch betreue ich sie auch danach.'],
];
const stepsSection = `<section class="section dark" id="ablauf">
  <div class="container">
    <div class="section-head reveal"><div><div class="eyebrow">So läuft dein Projekt ab</div><h2 class="heading">Von der Idee<br><em>zur Website.</em></h2></div><p>Vier klare Schritte. Du weißt jederzeit, wo dein Projekt steht und wie es weitergeht.</p></div>
    <ol class="steps">${steps.map(([t, p], i) => `<li class="step reveal"><span class="step-num">0${i + 1} /</span><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
  </div>
</section>`;

// ---------- Layout ----------
function layout({ path, title, description, body, schema = [], noindex = false, ogType = 'website' }) {
  const canonical = `${SITE.url}${path}`;
  const graph = { '@context': 'https://schema.org', '@graph': [businessSchema, websiteSchema, ...schema] };
  return `<!DOCTYPE html>
<html lang="de-AT">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${attr(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">\n<meta name="robots" content="index, follow, max-image-preview:large">`}
<meta name="theme-color" content="#141714">
<meta name="author" content="${SITE.owner}">
<meta name="geo.region" content="AT-7">
<meta name="geo.placename" content="${SITE.city}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="de_AT">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${SITE.ogImage}">
<meta property="og:image:secure_url" content="${SITE.url}${SITE.ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Huber Webdesign – Websites, die Eindruck machen. Webdesign aus Tirol.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${SITE.url}${SITE.ogImage}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css?v=${CSS_V}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body id="top">
<a class="skip-link" href="#main">Zum Inhalt springen</a>
${SPRITE}
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/main.js?v=${JS_V}" defer></script>
</body>
</html>
`;
}

// ---------- Seiten ----------
const pages = [];

// Startseite
pages.push({
  path: '/',
  title: 'Huber Webdesign – Webdesign, SEO &amp; GEO aus Tirol',
  description: 'Huber Webdesign aus Breitenbach am Inn: individuelle Websites, Relaunch, SEO, GEO für KI-Suchmaschinen und Betreuung für KMU, Handwerk und Dienstleister in Tirol.',
  schema: [personSchema, faqSchema(FAQ_HOME), { '@type': 'WebPage', '@id': `${SITE.url}/#webpage`, url: `${SITE.url}/`, name: 'Huber Webdesign – Webdesign, SEO & GEO aus Tirol', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': BIZ_ID }, inLanguage: 'de-AT' }],
  body: `<section class="hero" id="start">
  <div class="container hero-inner">
    <div class="hero-copy">
      <div class="eyebrow">Webdesign aus Tirol für Betriebe &amp; Selbstständige</div>
      <h1>Dein Betrieb.<br>Dein Auftritt.<br><em>Dein Wow.</em></h1>
      <p>Individuelle Websites für Handwerk, Dienstleister und KMU in Tirol – modern gestaltet, schnell geladen und so aufgebaut, dass dich Kunden bei Google und in KI-Suchmaschinen finden.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="/kontakt/">Kostenloses Erstgespräch ${icon('arrow')}</a>
        <a class="button button-outline" href="#leistungen">Leistungen ansehen ${icon('down')}</a>
      </div>
      <div class="hero-meta"><span><strong>Christoph Huber</strong>Dein persönlicher Ansprechpartner in Breitenbach am Inn</span></div>
    </div>
    <figure class="hero-visual">
      <div aria-hidden="true" class="visual-grid"></div>
      <span class="demo-badge">Fiktive Designbeispiele</span>
      <div class="demo demo-main">
        <img src="/assets/img/mockup-tischlerei-800.webp" srcset="/assets/img/mockup-tischlerei-480.webp 480w, /assets/img/mockup-tischlerei-800.webp 800w, /assets/img/mockup-tischlerei-1200.webp 1200w" sizes="(max-width: 980px) 88vw, 46vw" width="1200" height="800" fetchpriority="high" decoding="async" alt="Fiktives Designbeispiel: Website der „Tischlerei Muster“ auf einem Laptop – Überschrift „Möbel nach Maß aus dem Unterinntal“, Küche aus Holz mit Blick auf die Tiroler Berge.">
        <span class="demo-tag"><b>Tischlerei Muster</b>Möbel nach Maß aus dem Tiroler Unterinntal</span>
      </div>
      <div class="demo demo-second">
        <img src="/assets/img/mockup-metalltechnik-800.webp" srcset="/assets/img/mockup-metalltechnik-480.webp 480w, /assets/img/mockup-metalltechnik-800.webp 800w" sizes="(max-width: 980px) 60vw, 30vw" width="1200" height="800" decoding="async" alt="Fiktives Designbeispiel: Website der „Metalltechnik Muster“ auf einem Laptop – Überschrift „Metalllösungen nach Maß“, Balkongeländer aus Stahl vor Bergkulisse.">
        <span class="demo-tag"><b>Metalltechnik Muster</b>Metalllösungen nach Maß</span>
      </div>
      <figcaption class="visual-label">Konzepte für Tiroler Handwerk · keine Kundenprojekte</figcaption>
    </figure>
  </div>
  <div class="container hero-foot"><strong>Durchdacht bis ins Detail.</strong><ul><li>Individuelles Design</li><li>Mobil optimiert</li><li>Google- &amp; KI-ready</li><li>Persönlich aus Tirol</li></ul></div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee-track">${[0, 1].map(() => `<ul><li>Webdesign</li><li>Website-Relaunch</li><li>SEO für Tirol</li><li>GEO &amp; KI-Suche</li><li>Website-Betreuung</li><li>Mobil optimiert</li><li>Schnelle Ladezeiten</li></ul>`).join('')}</div></div>

<section class="section" id="leistungen">
  <div class="container">
    <div class="section-head reveal"><div><div class="eyebrow">Meine Leistungen</div><h2 class="heading">Mehr als nur<br><em>eine Website.</em></h2></div><p>Von der ersten Idee bis zur Sichtbarkeit bei Google und KI-Suchmaschinen – alles aus einer Hand.</p></div>
    <div class="service-list">
      ${SERVICES.map((s, i) => `<article class="service-row reveal"><span class="service-num">0${i + 1}</span><h3><a class="cover" href="/leistungen/${s.slug}/">${soft(s.name.replace(' (SEO)', '').replace(' (GEO)', ''))}</a><small>${s.kicker}</small></h3><p>${s.teaser}</p><span class="service-go" aria-hidden="true">${icon('arrow')}</span></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container"><p class="statement reveal">Gute Websites sind kein Zufall. <span>Sie entstehen aus klarer Struktur, ehrlichen Texten und einem Design, das zu deinem Betrieb passt – nicht zu einer Vorlage.</span></p></div>
</section>

<section class="section work" id="referenzen">
  <div class="container">
    <div class="section-head reveal"><div><div class="eyebrow">Einblick ins Design</div><h2 class="heading">Design mit<br><em>Charakter.</em></h2></div><p>Zwei freie Gestaltungskonzepte zeigen, wie unterschiedlich ein starker Auftritt aussehen kann. <a class="text-link" href="/referenzen/">Alle Referenzen ${icon('arrow')}</a></p></div>
    <div class="project-grid">${projects.map(p => projectCard(p)).join('')}</div>
  </div>
</section>

<section class="section" id="ueber">
  <div class="container">
    <div class="about-grid reveal">
      <div><div class="eyebrow" style="margin-bottom:22px">Über Huber Webdesign</div><h2 class="heading" style="font-size:clamp(40px,5.2vw,72px)">Ein gutes Design.<br>Ein klarer <em>Plan.</em></h2></div>
      <div class="about-text"><p>Ich bin <strong>Christoph Huber</strong> und gestalte von Breitenbach am Inn aus Websites für Betriebe in Tirol. Eine gute Website muss mehr leisten, als nur gut auszusehen: Sie soll deinen Betrieb widerspiegeln, Vertrauen schaffen und es Kunden leicht machen, dich zu kontaktieren.</p><p>Bei mir hast du einen Ansprechpartner – von der ersten Idee bis zum fertigen Auftritt. Klare Kommunikation, ehrliche Beratung und ein Ergebnis, das zu dir passt.</p><a class="button button-dark" href="/ueber-mich/">Mehr über mich ${icon('arrow')}</a></div>
    </div>
    <div class="principles">
      <div class="principle reveal"><div class="p-icon">${icon('user')}</div><h3>Persönlich</h3><p>Du sprichst immer direkt mit mir – keine Weitergabe, keine Warteschleife.</p></div>
      <div class="principle reveal"><div class="p-icon">${icon('bolt')}</div><h3>Schnell &amp; schlank</h3><p>Websites ohne unnötigen Ballast – für kurze Ladezeiten auf jedem Gerät.</p></div>
      <div class="principle reveal"><div class="p-icon">${icon('eye')}</div><h3>Sichtbar</h3><p>SEO- und GEO-Grundlagen sind von Anfang an eingebaut, nicht nachträglich angeflickt.</p></div>
    </div>
  </div>
</section>

${stepsSection}

<section class="section" id="faq">
  <div class="container faq-grid">
    <div class="reveal"><div class="eyebrow">Häufige Fragen</div><h2 class="heading">Gut zu<br><em>wissen.</em></h2><p>Deine Frage ist nicht dabei? Ruf einfach an oder schreib mir – ich antworte persönlich.</p></div>
    <div class="reveal">${faqList(FAQ_HOME)}</div>
  </div>
</section>

${contactCardSection()}
${contactForm}`,
});

// Leistungen – Übersicht
pages.push({
  path: '/leistungen/',
  title: 'Leistungen – Webdesign, Relaunch, SEO, GEO &amp; Betreuung | Huber Webdesign',
  description: 'Alle Leistungen von Huber Webdesign in Tirol: Webdesign, Modernisierung alter Websites, SEO, Optimierung für KI-Suchmaschinen (GEO) und Website-Betreuung.',
  schema: [crumbSchema([['Startseite', '/'], ['Leistungen', '/leistungen/']]), { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/leistungen/${s.slug}/`, name: s.name })) }],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Leistungen', '/leistungen/']], eyebrow: 'Leistungen', h1: 'Alles, was deine<br>Website <em>braucht.</em>', lead: 'Fünf Leistungen, ein Ansprechpartner. Du kannst alles kombinieren oder nur das wählen, was du gerade brauchst.' })}
<section class="section"><div class="container"><div class="service-grid">
${SERVICES.map((s, i) => `<article class="service-card reveal"><span class="service-num">0${i + 1} / ${s.kicker}</span><h2 style="font-size:25px;margin-bottom:12px">${soft(s.name)}</h2><p>${s.teaser}</p><a class="text-link" href="/leistungen/${s.slug}/">Mehr erfahren ${icon('arrow')}</a></article>`).join('\n')}
<article class="service-card reveal" style="background:var(--green);border-color:var(--green)"><span class="service-num" style="color:var(--ink)">Nicht sicher?</span><h2 style="font-size:25px;margin-bottom:12px">Wir finden es gemeinsam heraus.</h2><p style="color:#34442a">Im kostenlosen Erstgespräch schauen wir, was dein Betrieb wirklich braucht.</p><a class="text-link" href="/kontakt/">Gespräch vereinbaren ${icon('arrow')}</a></article>
</div></div></section>
${stepsSection}
${ctaBand()}`,
});

// Leistungs-Unterseiten
SERVICES.forEach(s => {
  const path = `/leistungen/${s.slug}/`;
  const crumbs = [['Startseite', '/'], ['Leistungen', '/leistungen/'], [s.short === 'Relaunch' ? 'Website-Relaunch' : s.short === 'Betreuung' ? 'Website-Betreuung' : s.short, path]];
  const others = SERVICES.filter(o => o !== s);
  pages.push({
    path, title: s.title, description: s.description,
    schema: [crumbSchema(crumbs), faqSchema(s.faq), { '@type': 'Service', '@id': `${SITE.url}${path}#service`, name: s.name, serviceType: s.name, description: s.description, url: `${SITE.url}${path}`, provider: { '@id': BIZ_ID }, areaServed: [{ '@type': 'AdministrativeArea', name: 'Tirol' }, { '@type': 'Country', name: 'Österreich' }], availableChannel: { '@type': 'ServiceChannel', servicePhone: SITE.phone.replace(/\s/g, ''), serviceUrl: `${SITE.url}/kontakt/` } }],
    body: `${pageHero({ crumbs, eyebrow: s.kicker, h1: s.h1, lead: s.lead })}
<section class="section"><div class="container split">
  <div class="reveal"><div class="eyebrow" style="margin-bottom:22px">Worum es geht</div><h2>${soft(s.name)}</h2></div>
  <div class="prose reveal">${s.intro.map(p => `<p>${p}</p>`).join('')}</div>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container split">
  <div class="reveal"><div class="eyebrow" style="margin-bottom:22px">Leistungsumfang</div><h2>Das bekommst du.</h2></div>
  <ul class="check-list reveal">${s.deliverables.map(([t, d]) => `<li><div><strong>${t}</strong><span>${d}</span></div></li>`).join('')}</ul>
</div></section>
<section class="section dark"><div class="container">
  <div class="section-head reveal"><div><div class="eyebrow">Für wen</div><h2 class="heading" style="font-size:clamp(36px,4.4vw,62px)">Passt das<br><em>zu dir?</em></h2></div><p>Ich arbeite mit Betrieben in ganz Tirol – persönlich vor Ort im Unterinntal oder per Videocall.</p></div>
  <div class="fit-grid">${s.fit.map(([t, d]) => `<div class="fit reveal"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="container faq-grid">
  <div class="reveal"><div class="eyebrow">Fragen &amp; Antworten</div><h2 class="heading">Häufige<br><em>Fragen.</em></h2></div>
  <div class="reveal">${faqList(s.faq)}</div>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container">
  <div class="eyebrow reveal" style="margin-bottom:22px">Passt gut dazu</div>
  <div class="related">${others.map(o => `<a class="reveal" href="/leistungen/${o.slug}/"><span>${o.kicker.toUpperCase()}</span>${soft(o.name)}</a>`).join('')}</div>
</div></section>
${ctaBand(`Bereit für<br><em>${s.short === 'GEO / KI-Suche' ? 'GEO' : s.short === 'Relaunch' ? 'deinen Relaunch' : s.short === 'Betreuung' ? 'mehr Ruhe' : s.short}?</em>`)}`,
  });
});

// Referenzen
pages.push({
  path: '/referenzen/',
  title: 'Referenzen &amp; Designkonzepte | Huber Webdesign Tirol',
  description: 'Referenzen von Huber Webdesign: freie Website-Konzeptstudien, die zeigen, wie individuell und hochwertig ein digitaler Auftritt für deinen Betrieb aussehen kann.',
  schema: [crumbSchema([['Startseite', '/'], ['Referenzen', '/referenzen/']])],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Referenzen', '/referenzen/']], eyebrow: 'Referenzen', h1: 'Design mit<br><em>Charakter.</em>', lead: 'Huber Webdesign ist ein junges Unternehmen. Statt erfundener Kundenprojekte zeige ich dir hier ehrlich gekennzeichnete Konzeptstudien – und die Website, auf der du gerade bist.', actions: false })}
<section class="section work"><div class="container">
  <div class="project-grid">${projects.map(p => projectCard(p, true, 'h2')).join('')}</div>
</div></section>
<section class="section"><div class="container split">
  <div class="reveal"><div class="eyebrow" style="margin-bottom:22px">Referenz 03</div><h2>Diese Website.</h2></div>
  <div class="prose reveal"><p>Die Website von Huber Webdesign ist selbst ein Beispiel dafür, wie ich arbeite: reines HTML, CSS und JavaScript ohne schwere Baukästen, eigene Seiten für jede Leistung, strukturierte Daten für Google und KI-Suchmaschinen, optimiert für Smartphone, Tablet und Computer.</p><p>Öffne sie ruhig einmal auf deinem Handy – oder teile den Link per WhatsApp und sieh dir die Vorschau an.</p></div>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container"><div class="note reveal">Hinweis: Wildwerk und Raum Studio sind frei erfundene Marken und dienen ausschließlich als Gestaltungsbeispiele. Sobald Kundenprojekte online sind, erscheinen sie hier – mit Zustimmung der jeweiligen Betriebe.</div></div></section>
${ctaBand('Werde eine meiner<br><em>ersten Referenzen.</em>')}`,
});

// Über mich
pages.push({
  path: '/ueber-mich/',
  title: 'Über mich – Christoph Huber, Webdesigner aus Breitenbach am Inn',
  description: 'Christoph Huber, Gründer von Huber Webdesign in Breitenbach am Inn (Tirol): persönliches Webdesign, SEO und GEO für Betriebe in Tirol und Österreich.',
  ogType: 'profile',
  schema: [crumbSchema([['Startseite', '/'], ['Über mich', '/ueber-mich/']]), personSchema, { '@type': 'AboutPage', url: `${SITE.url}/ueber-mich/`, mainEntity: { '@id': PERSON_ID }, inLanguage: 'de-AT' }],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Über mich', '/ueber-mich/']], eyebrow: 'Über mich', h1: 'Hallo, ich bin<br><em>Christoph.</em>', lead: 'Gründer von Huber Webdesign in Breitenbach am Inn. Ich gestalte Websites für Betriebe, die online genauso überzeugen wollen wie im echten Leben.' })}
<section class="section"><div class="container about-grid">
  <figure class="portrait reveal"><img src="/assets/img/christoph-huber-800.webp" srcset="/assets/img/christoph-huber-480.webp 480w, /assets/img/christoph-huber-800.webp 800w, /assets/img/christoph-huber-1200.webp 1200w" sizes="(max-width: 860px) 92vw, 45vw" width="1200" height="800" decoding="async" alt="Christoph Huber im Gespräch an einem Holztisch: Er zeigt mit einem Stift auf einen Laptop mit der Website von Huber Webdesign, ihm gegenüber sitzt eine weitere Person."><figcaption>Christoph Huber · Huber Webdesign</figcaption></figure>
  <div class="about-text reveal">
    <div class="eyebrow" style="margin-bottom:22px">Warum Huber Webdesign</div>
    <p>Viele kleine Betriebe in Tirol leisten großartige Arbeit – aber ihre Website zeigt das nicht. Sie ist veraltet, am Handy kaum lesbar oder wird bei Google nicht gefunden. Genau das möchte ich ändern.</p>
    <p>Mit <strong>Huber Webdesign</strong> biete ich Webdesign, wie ich es mir selbst als Kunde wünschen würde: <strong>persönlich, verständlich und ehrlich</strong>. Du hast einen Ansprechpartner, der zuhört, in einfachen Worten erklärt und sich um alles kümmert – vom Konzept über Design und Texte bis zur Sichtbarkeit bei Google und KI-Suchmaschinen.</p>
    <p>Ich arbeite mit modernen, schlanken Technologien statt schwerfälliger Baukästen. Das Ergebnis sind Websites, die schnell laden, sicher laufen und auf jedem Gerät gut aussehen.</p>
    <!-- TODO: Hier kannst du 2–3 persönliche Sätze ergänzen: Werdegang, Ausbildung, was dich antreibt, Hobbys in Tirol. -->
    <a class="button button-dark" href="/kontakt/">Lass uns kennenlernen ${icon('arrow')}</a>
  </div>
</div></section>
<section class="section dark"><div class="container">
  <div class="section-head reveal"><div><div class="eyebrow">Wofür ich stehe</div><h2 class="heading" style="font-size:clamp(36px,4.4vw,62px)">Drei Versprechen.</h2></div><p>Keine erfundenen Zahlen, keine leeren Garantien – nur saubere Arbeit und ehrliche Kommunikation.</p></div>
  <div class="fit-grid">
    <div class="fit reveal"><h3>Ehrlich</h3><p>Ich sage dir offen, was sinnvoll ist und was nicht – auch wenn das bedeutet, dass du weniger brauchst als gedacht.</p></div>
    <div class="fit reveal"><h3>Verständlich</h3><p>Kein Fachchinesisch. Du verstehst jederzeit, was gemacht wird und warum.</p></div>
    <div class="fit reveal"><h3>Regional</h3><p>Ich bin in Breitenbach am Inn zuhause und kenne die Betriebe und Kunden in Tirol.</p></div>
  </div>
</div></section>
${contactCardSection()}`,
});

// Kontakt
pages.push({
  path: '/kontakt/',
  title: 'Kontakt – Huber Webdesign in Breitenbach am Inn, Tirol',
  description: 'Kontakt zu Huber Webdesign: Christoph Huber, Breitenbach am Inn, Tirol. Telefon +43 650 2701677, E-Mail office@huber-webdesign.com. Kostenloses Erstgespräch.',
  schema: [crumbSchema([['Startseite', '/'], ['Kontakt', '/kontakt/']]), personSchema, { '@type': 'ContactPage', url: `${SITE.url}/kontakt/`, about: { '@id': BIZ_ID }, inLanguage: 'de-AT' }],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Kontakt', '/kontakt/']], eyebrow: 'Kontakt', h1: 'Lass uns<br><em>reden.</em>', lead: 'Ruf mich an, schreib mir eine E-Mail oder nutze das Formular. Das Erstgespräch ist kostenlos und unverbindlich.', actions: false })}
${contactCardSection('h2', true)}
${contactForm}`,
});

// Impressum
const ph = t => `<span class="placeholder">${t}</span>`;
pages.push({
  path: '/impressum/',
  title: 'Impressum | Huber Webdesign',
  description: 'Impressum und Offenlegung gemäß § 5 ECG und § 25 MedienG von Huber Webdesign, Christoph Huber, Breitenbach am Inn, Tirol.',
  schema: [crumbSchema([['Startseite', '/'], ['Impressum', '/impressum/']])],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Impressum', '/impressum/']], eyebrow: 'Rechtliches', h1: 'Impressum', actions: false })}
<section class="section"><div class="container"><div class="prose legal">
  <p class="note">Entwurf: Gelb markierte Angaben müssen vor der Veröffentlichung ergänzt bzw. geprüft werden (z. B. anhand deines Gewerbescheins / WKO-Firmen-A-Z).</p>
  <h2>Informationen gemäß § 5 E-Commerce-Gesetz und § 25 Mediengesetz</h2>
  <p><strong>Huber Webdesign</strong><br>Inhaber: Christoph Huber (Einzelunternehmen)<br>${SITE.street || ph('Straße und Hausnummer – BITTE ERGÄNZEN')}<br>${SITE.zip} ${SITE.city}<br>Österreich</p>
  <p>Telefon: <a href="${SITE.phoneHref}">${SITE.phone}</a><br>E-Mail: <a href="mailto:${SITE.email}">${SITE.email}</a><br>Web: <a href="/">huber-webdesign.com</a></p>
  <h3>Unternehmensangaben</h3>
  <ul>
    <li>Unternehmensgegenstand: ${ph('z. B. „Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik“ – laut Gewerbeschein BITTE PRÜFEN')}</li>
    <li>UID-Nummer: ${ph('ATU… – falls vorhanden, sonst Zeile löschen')}</li>
    <li>Gewerbebehörde: ${ph('Bezirkshauptmannschaft Kufstein – BITTE PRÜFEN')}</li>
    <li>Mitgliedschaft: ${ph('Wirtschaftskammer Tirol, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT) – BITTE PRÜFEN')}</li>
    <li>Anwendbare Rechtsvorschriften: Gewerbeordnung, abrufbar unter <a href="https://www.ris.bka.gv.at" rel="noopener">www.ris.bka.gv.at</a></li>
  </ul>
  <h3>Offenlegung gemäß § 25 Mediengesetz</h3>
  <p>Medieninhaber: Christoph Huber, ${SITE.zip} ${SITE.city}<br>Grundlegende Richtung: Information über die Leistungen von Huber Webdesign (Webdesign, Website-Relaunch, SEO, GEO und Website-Betreuung).</p>
  <h3>Haftung für Inhalte und Links</h3>
  <p>Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden. Für Inhalte externer Links sind ausschließlich deren Betreiber verantwortlich.</p>
  <h3>Urheberrecht</h3>
  <p>Texte, Gestaltung und Grafiken dieser Website unterliegen dem Urheberrecht. Die verwendete Schrift „Inter Tight“ steht unter der SIL Open Font License.</p>
</div></div></section>`,
});

// Datenschutz
pages.push({
  path: '/datenschutz/',
  title: 'Datenschutzerklärung | Huber Webdesign',
  description: 'Datenschutzerklärung von Huber Webdesign: keine Cookies, kein Tracking, lokal eingebundene Schriften. Informationen zu Hosting, Kontaktaufnahme und deinen Rechten.',
  schema: [crumbSchema([['Startseite', '/'], ['Datenschutz', '/datenschutz/']])],
  body: `${pageHero({ crumbs: [['Startseite', '/'], ['Datenschutz', '/datenschutz/']], eyebrow: 'Rechtliches', h1: 'Datenschutz&shy;erklärung', actions: false })}
<section class="section"><div class="container"><div class="prose legal">
  <p class="note">Entwurf, abgestimmt auf die tatsächliche Technik dieser Website (statisches Hosting bei Cloudflare, keine Cookies, kein Tracking, Kontakt per E-Mail/Telefon). Bitte vor Veröffentlichung rechtlich prüfen lassen und gelb markierte Angaben ergänzen.</p>
  <h2>1. Verantwortlicher</h2>
  <p>Christoph Huber, Huber Webdesign<br>${SITE.street || ph('Straße und Hausnummer – BITTE ERGÄNZEN')}, ${SITE.zip} ${SITE.city}, Österreich<br>E-Mail: <a href="mailto:${SITE.email}">${SITE.email}</a> · Telefon: <a href="${SITE.phoneHref}">${SITE.phone}</a></p>
  <h2>2. Grundsätzliches</h2>
  <p>Der Schutz deiner Daten ist mir wichtig. Diese Website ist bewusst schlank gebaut: <strong>Es werden keine Cookies gesetzt, keine Analyse- oder Tracking-Werkzeuge eingesetzt und keine Inhalte von Drittanbietern (z. B. Google Fonts, YouTube, Google Maps) geladen.</strong> Die Schrift ist direkt auf diesem Server gespeichert.</p>
  <h2>3. Hosting und Server-Logfiles</h2>
  <p>Diese Website wird über Cloudflare bereitgestellt (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Beim Aufruf der Website verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser-Typ und Betriebssystem, um die Website auszuliefern und vor Angriffen zu schützen.</p>
  <p>Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und stabilen Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich besteht ein Auftragsverarbeitungsvertrag ${ph('– BITTE PRÜFEN, ob im Cloudflare-Konto akzeptiert')}. Weitere Informationen: <a href="https://www.cloudflare.com/de-de/privacypolicy/" rel="noopener">Datenschutzerklärung von Cloudflare</a>.</p>
  <h2>4. Kontaktaufnahme</h2>
  <p>Wenn du mich per E-Mail, Telefon oder über das Kontaktformular kontaktierst, werden deine Angaben (z. B. Name, E-Mail-Adresse, Telefonnummer, Nachricht) zur Bearbeitung deiner Anfrage und für mögliche Anschlussfragen verarbeitet.</p>
  <p>Das Kontaktformular sendet <strong>keine Daten an diese Website</strong>: Es öffnet lediglich dein eigenes E-Mail-Programm mit einer vorbereiteten Nachricht, die du selbst abschickst. Die E-Mail wird über meinen E-Mail-Anbieter ${ph('Name des E-Mail-Anbieters – BITTE ERGÄNZEN')} empfangen.</p>
  <p>Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) bzw. mein berechtigtes Interesse an der Beantwortung deiner Anfrage (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden gelöscht, sobald sie nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten (z. B. nach der Bundesabgabenordnung) bestehen.</p>
  <h2>5. Links zu anderen Websites</h2>
  <p>Diese Website enthält einzelne Links zu externen Websites. Erst wenn du einen solchen Link anklickst, werden Daten an den jeweiligen Anbieter übertragen.</p>
  <h2>6. Deine Rechte</h2>
  <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Schreib mir dazu einfach an <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p>Wenn du glaubst, dass die Verarbeitung deiner Daten gegen das Datenschutzrecht verstößt, kannst du dich bei der Aufsichtsbehörde beschweren. In Österreich ist das die Datenschutzbehörde, Barichgasse 40–42, 1030 Wien, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.</p>
  <p>Stand: ${new Date().toLocaleDateString('de-AT', { month: 'long', year: 'numeric' })}</p>
</div></div></section>`,
});

// 404
pages.push({
  path: '/404.html', file: '404.html', noindex: true, sitemap: false,
  title: 'Seite nicht gefunden | Huber Webdesign',
  description: 'Diese Seite gibt es leider nicht (mehr).',
  body: `<section class="page-hero not-found"><div class="container"><h1>404</h1><p class="lead" style="margin-inline:auto">Diese Seite gibt es leider nicht (mehr). Vielleicht hilft dir einer dieser Links weiter:</p><div class="hero-actions" style="justify-content:center"><a class="button button-primary" href="/">Zur Startseite ${icon('arrow')}</a><a class="button button-outline" href="/leistungen/">Leistungen</a><a class="button button-outline" href="/kontakt/">Kontakt</a></div></div></section>`,
});

// ---------- Schreiben ----------
for (const page of pages) {
  const file = join(ROOT, page.file ?? (page.path === '/' ? 'index.html' : `${page.path.replace(/^\//, '')}index.html`));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(page));
}

// sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => p.sitemap !== false).map(p => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap);

// robots.txt – Suchmaschinen und gewünschte KI-Crawler ausdrücklich erlaubt
const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckAssistBot', 'MistralAI-User'];
writeFileSync(join(ROOT, 'robots.txt'), `# robots.txt – huber-webdesign.com
# Suchmaschinen und KI-Suchdienste sind ausdrücklich willkommen.
# Einen Dienst aussperren: seinen Block auf "Disallow: /" ändern.

${bots.map(b => `User-agent: ${b}\nAllow: /`).join('\n\n')}

User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

// llms.txt – kompakte Zusammenfassung für KI-Systeme
writeFileSync(join(ROOT, 'llms.txt'), `# Huber Webdesign

> Huber Webdesign ist ein Webdesign-Unternehmen von Christoph Huber mit Sitz in ${SITE.zip} ${SITE.city}, ${SITE.region}, Österreich. Es erstellt individuelle, schnelle und mobil optimierte Websites für kleine und mittelständische Unternehmen, Handwerksbetriebe und Dienstleister in Tirol und ganz Österreich – inklusive SEO, GEO (Optimierung für KI-Suchmaschinen) und Website-Betreuung.

## Fakten
- Inhaber: ${SITE.owner} (${SITE.role})
- Standort: ${SITE.zip} ${SITE.city}, Bezirk Kufstein, ${SITE.region}, Österreich
- Einzugsgebiet: Tirol (u. a. Bezirk Kufstein, Bezirk Schwaz, Innsbruck) und ganz Österreich (per Telefon/Videocall)
- Zielgruppe: KMU, Handwerksbetriebe, Dienstleister, Selbstständige
- Telefon: ${SITE.phone}
- E-Mail: ${SITE.email}
- Sprache: Deutsch
- Erstgespräch: kostenlos und unverbindlich; Preise nach individuellem Angebot

## Leistungen
${SERVICES.map(s => `- [${s.name}](${SITE.url}/leistungen/${s.slug}/): ${strip(s.teaser)}`).join('\n')}

## Seiten
- [Startseite](${SITE.url}/)
- [Leistungen](${SITE.url}/leistungen/)
- [Referenzen](${SITE.url}/referenzen/): derzeit freie Konzeptstudien, klar als solche gekennzeichnet
- [Über mich](${SITE.url}/ueber-mich/)
- [Kontakt](${SITE.url}/kontakt/)
- [Impressum](${SITE.url}/impressum/)
`);

console.log(`✓ ${pages.length} Seiten, sitemap.xml, robots.txt und llms.txt in site/ erzeugt.`);
