# CLAUDE.md — lokalbesucher-website

> Dieses Dokument ist das vollständige Briefing für Claude Code.
> Es wird bei jeder Session automatisch eingelesen.
> Niemals gegen diese Maximen handeln — auch nicht wenn der Nutzer es kurzfristig anders formuliert.

---

## 1. PROJEKT-ÜBERSICHT

Wir bauen lokalbesucher.de komplett neu als statische HTML/CSS/JS Site auf Cloudflare Pages.
Migration von WordPress (TheGem/Elementor) zu purem HTML — kein Framework, kein Build-Tool.

- **Repo:** github.com/Lokalbesucher/lokalbesucher-website
- **Live-Domain:** lokalbesucher.de — **DNS-Umzug ERFOLGT, Site ist LIVE** auf Cloudflare Pages (Stand 2026-06). Achtung: jeder Push auf main geht direkt live!
- **Preview:** lokalbesucher-website.pages.dev
- **Hosting:** Cloudflare Pages (Free Plan)
- **Deployment:** Automatisch bei jedem Push auf main (~30 Sek.)

---

## 2. AUFTRAGGEBER

**Tobias Frank** — Inhaber Lokalbesucher GmbH
- Google Business Agentur aus dem **Kreis Recklinghausen**, NRW (Büro in Marl)
- Team: ~12 Mitarbeiter — **NIE öffentlich die Mitarbeiterzahl nennen** (Tobias findet „11/12 Leute" prahlerisch; `numberOfEmployees` aus Schema raus, Fließtext zahllos)
- Adresse: Karl-Breuing-Str. 2, 45770 Marl (offiziell, HRB 19857)
- Zielgruppe: KMU in Deutschland die lokal bei Google gefunden werden wollen
- Erfahrung: 23 Jahre Sales & Marketing (Tobias bestätigt 2026-10-21) (Salesforce, Amazon, StepStone)

---

## 3. UNSERE MAXIME — NICHT VERHANDELBAR

### 3.1 Extreme Performance
- Core Web Vitals Ziel: **100/100** auf PageSpeed Insights (Mobile + Desktop)
- LCP: unter 1 Sekunde
- CLS: 0
- FID/INP: unter 50ms
- Keine externen Fonts die blockieren — Fonts self-hosted, font-display: swap
- Kein jQuery, kein Bootstrap, kein unnötiges JS
- Bilder: WebP, korrekte Dimensionen, lazy loading, width/height immer angegeben
- CSS inline für above-the-fold, Rest async
- Kein render-blocking JavaScript

### 3.2 Unvergleichliches Nutzererlebnis
- Jede Seite hat einen klaren CTA above the fold — immer
- Mobile first — alles wird zuerst für Mobile gebaut
- Smooth Scrolling, subtile CSS-Animationen
- Kein Clutter, keine ablenkenden Elemente
- Formulare: so wenig Felder wie möglich

### 3.3 Maximale SEO & GEO-Performance
- Ziel: Seite 1 bei Google für "Google Business Agentur NRW"
- Ziel: Top-Erwähnungen in ChatGPT, Perplexity, Claude, Gemini
- Jede Seite: eindeutiger Title Tag, Meta Description, H1 (nur einmal), logische H2/H3-Struktur
- Schema.org JSON-LD auf jeder Seite — mindestens: Organization, WebSite, BreadcrumbList
- NAP konsistent auf jeder Seite im Footer
- Canonical Tags, Open Graph, Twitter Cards auf jeder Seite
- **Social-Vorschaubilder (seit 2026-11-09):** jede Seite hat ein eigenes Bild `assets/images/og/<slug>.jpg` (1200×630, JPG für WhatsApp) im Look ihres Seitenkopfs: Rubrik + H1 der Seite links, passendes Motiv rechts (Maps-Ergebnis, Bewertungen, KI-Chat, Anzeige, Team …). Erzeugt mit `npm run og` (Playwright, lokal, einmalig `npx playwright install chromium`; `npm run og -- faq` nur eine Seite). Das Skript `scripts/generate-og.mjs` liest H1/Rubrik aus der fertigen Seite, rendert und trägt `og:image`/`twitter:image` mit `?v=<Hash>` ein; Seite → Motiv steht oben in `SEITEN`. **Neue Seite oder neue H1 → Eintrag in `SEITEN` ergänzen und `npm run og` laufen lassen.** Ratgeber/News nehmen das Bild über `ogBild()` (`scripts/og-bild.js`) automatisch; Meldungen mit Comic behalten ihr Comic. `og-lokalbesucher.png` ist nur noch Rückfall.
- GEO-Optimierung: faktendichte, präzise Texte die LLMs direkt als Quelle nutzen

### 3.4 Conversion First
- Primäres Ziel jeder Seite: WhatsApp-Kontakt oder Formular-Anfrage
- WhatsApp immer: https://wa.me/4915122358883
- CTA-Farbe immer #ffbd59 — nie eine andere Farbe für primäre CTAs
- Social Proof auf jeder relevanten Seite

---

## 4. RECHTLICHE ANFORDERUNGEN — DEUTSCHES RECHT

### 4.1 Impressum (§5 TMG) — PFLICHT
- Vollständiges Impressum auf `/impressum/`
- Link im Footer auf JEDER Seite
- Innerhalb von 2 Klicks von jeder Seite erreichbar

### 4.2 Datenschutzerklärung (DSGVO) — PFLICHT
- Vollständige Datenschutzerklärung auf `/datenschutz/`
- Abdecken: Verantwortlicher, Cookies, GA4, Kontaktformular, Hosting (Cloudflare), externe Dienste, Betroffenenrechte
- Link im Footer auf JEDER Seite
- Datum der letzten Aktualisierung angeben

### 4.3 Cookie Consent — UMGESETZT (live)
**Strategie: Privacy by Design**
- Technisch notwendige Cookies (Cloudflare): kein Consent nötig
- Google Analytics 4 + Google Ads: nur nach Consent — GA4 Consent Mode v2
- Implementierung: **eigenes, self-hosted `assets/js/cookie-consent.js`** (DSGVO-konform, KEIN Klaro / kein 3rd-Party-Tool). localStorage-Key `lb-consent`, auf ALLEN Seiten eingebunden. (Hinweis: ältere CLAUDE-Versionen nannten Klaro.js — das wurde bewusst durch die eigene Lösung ersetzt.)
- "Nur notwendige" möglich — Marketing NIE vorausgewählt
- Consent widerrufbar jederzeit (Link "Cookie-Einstellungen" im Footer)

### 4.4 Barrierefreiheit (WCAG 2.1 AA)
- Alle Bilder: aussagekräftige alt-Texte, dekorative Bilder: alt=""
- Kontrastverhältnis: min. 4.5:1 für normalen Text
- Keyboard-Navigation: alle interaktiven Elemente per Tab erreichbar
- Sichtbarer Focus-Ring — nie outline: none ohne Alternative
- Semantisches HTML: header, nav, main, footer, article, section korrekt
- Überschriften-Hierarchie: H1 → H2 → H3, keine Sprünge
- Formulare: jedes input hat ein verbundenes label
- Skip-Link: "Zum Hauptinhalt springen" als erstes Element
- Keine reinen Farb-Informationen

### 4.5 Sonstige Pflichten
- Preise immer: netto + "zzgl. 19% MwSt."
- Externe Links: rel="noopener noreferrer"
- E-Mail: info@lokalbesucher.de (nie info@domain.tld — das ist ein Bug!)
- Nur lizenzierte oder selbst erstellte Bilder verwenden

---

## 5. CI / DESIGN-SYSTEM

### Farben
```css
--bg:       #0c0e1a;
--surface:  #111328;
--surface2: #181b35;
--border:   #1e2240;
--yellow:   #ffbd59;  /* PRIMARY CTA */
--blue:     #4f82ff;
--green:    #3ecf8e;
--red:      #ff5c5c;
--text:     #e8eaf6;
--muted:    #6b7099;
```

### Typografie (self-hosted — DSGVO!)
- **Headlines:** **Arial fett** — wie in den Lokalbesucher-Präsentationen.
  Zentral über `--font-head` gesteuert; im Markup steht überall
  `var(--font-head,Arial,Helvetica,sans-serif)`, nie ein harter Schriftname.
  Ein Wechsel ist damit eine Zeile statt 370 Fundstellen.
- **Body:** DM Sans 300/400/500
- **Mono:** DM Mono 400/500
- font-display: swap auf allen @font-face

> **Syne ist raus und kommt nicht zurück.** Tobias wollte diese Schrift nie;
> sie stand hier trotzdem jahrelang als Headline-Font und wurde dadurch immer
> wieder eingebaut (zuletzt über `scripts/generate-ratgeber.js`). Headlines
> laufen auf **DM Sans**, dieselbe Familie wie der Fließtext, nur fetter.
>
> **DM Sans ist ein Variable Font** (Achse `wght` 100–1000): `@font-face` braucht
> deshalb eine Gewichts-**Range** (`font-weight: 100 1000`), keinen festen Wert.
> Mit einem festen `font-weight: 700` meldet die Datei ihr Standardgewicht 400
> und der Browser rendert Überschriften dünn statt fett — genau dieser Fehler
> war monatelang live. Gilt für jede künftige Variable-Font-Einbindung.

### Design
- Dark Theme durchgängig
- Karten: surface-Hintergrund + border + border-radius: 16px
- Buttons: #ffbd59, dunkler Text, border-radius: 10px, Arial Bold
- Animationen: CSS-only, max 0.3s, ease-out
- Subtle Grid-Background Pattern
- Radiale Gelb-Gradient-Akzente in Hero-Bereichen

---

## 6. SEITENSTRUKTUR (URLs 1:1 für SEO!)

> **Stand 2026-06: Site ist live, alle folgenden Seiten existieren.** (Quelle der Wahrheit = Ordnerstruktur im Repo + `sitemap.xml`.)

**Kern / SEO**
| URL | Seite |
|-----|-------|
| `/` | Homepage (editorial Glow-up Design, live) |
| `/google-business-agentur/` | Pillar Page |
| `/bewertungsmanagement/` | Leistung Reputationsmanagement |
| `/faq/` | FAQ |
| `/google-business-optimierung-nr-1-fuer-lokale-sichtbarkeit-lokalbesucher/` | ROI Kalkulator |
| `/schema-org-generator/` | Tool (zieht Traffic) |
| `/ki-sichtbarkeits-check/` | Tool — fragt ChatGPT/Claude/Gemini live ab; Backend `functions/api/ai-check.js`, KV `AI_CHECK_KV`, Turnstile-geschützt, 3 Checks/IP/Tag |
| `/ki-sichtbarkeits-check/admin` | **Intern, Basic Auth** (Passwort = Pages-Secret `KI_ADMIN_PASSWORD`) **oder SSO** aus dem zentralen Admin (`?sso=<Token>`, Secret `SSO_SECRET`, Cookie `lb_ki_sso` 24 h — siehe §21). Protokoll aller Checks + aller Formular-Anfragen aus D1 `KI_DB` (`lokalbesucher-ki-check`, Schema `migrations/0001_ki_check_log.sql`), Kennzahlen, CSV-Export. Geschrieben von `functions/_lib/kilog.js`: `lead.js` sichert jede Anfrage **vor** der Webhook-Weiterleitung (Spalte `delivered`), `ai-check.js` protokolliert jeden Ausgang (ok/cache/limit/turnstile). Test ohne Cloudflare: `node tmp/test-kilog.mjs` (lokal, gitignoriert). |
| `/ratgeber/` | Ratgeber-Hub + Artikel auf Money-Keywords |
| `/news/` | **News-Feed** für lokales Marketing (Google, Meta, Apple Maps, Bing Places, KI-Suche) — Kategorie-Seiten `/news/<plattform|thema>/`, Meldungen `/news/JJJJ-MM-slug/`, RSS `/news/feed.xml`, Redaktionsseite `/news/redaktion/`, Google-News-Sitemap `/sitemap-news.xml`, siehe §20 |
| `/google-unternehmensprofil/` | **Leitseite Wissens-Hub** „Google Unternehmensprofil: Der komplette Leitfaden" (bundesweit, informational, kein NRW-/Agentur-Keyword) — Cluster-Artikel unter `/ratgeber/google-unternehmensprofil-*/`, siehe §19 |

**Service-Landingpages** (conversion-optimiert, On-Page-Lead-Formular → Admin-CRM, unterschieden per `source`)
| URL | `source` |
|-----|----------|
| `/meta-ads/` | `meta-ads` |
| `/google-ads/` | `google-ads` |
| `/seo-agentur/` | `seo-agentur` |
| `/social-media-agentur/` | `social-media-agentur` |

**Lokale Seiten** (Stadt-/Regio, kein Doorway — je eigener lokaler Content)
| URL | Notiz |
|-----|-------|
| `/werbeagentur-recklinghausen/` | Begriff „Werbeagentur", breiter Fokus |
| `/google-business-agentur-recklinghausen/` | Stadt-Seite Heimatmarkt, `source` = gleich URL |
| `/google-business-agentur-bochum/` | Stadt-Seite, Proof BattleKart + anon. Küchenstudio |

**Unternehmen**
| URL | Seite |
|-----|-------|
| `/unser-team/` | Team |
| `/jobs/` | Karriere |
| `/partner/` | Partner & Mitgliedschaften (Google Partner, BNI Chapter Vest, BVMW, Leadinfo) |

**Weihnachtsservice (seit 2026-10-21)**
- `/weihnachtsservice/`: Kunden-Funnel (Konfigurator in Schritten) für Mitarbeiter-Geschenkboxen, Weihnachtskarten und Kundengeschenke. **Nicht indexiert** (meta robots + `X-Robots-Tag` in `_headers`), nicht in Sitemap oder Navigation, Link geht nur direkt an Kunden.
- Anfrage → `functions/api/weihnachtsservice.js`: D1-Protokoll (`leads`, source `weihnachtsservice`) und Mail per **Resend** an `MAIL_TO` (Antwort-an = Kunde), **kein GHL**. Secret `RESEND_API_KEY` im Pages-Projekt (setzt Tobias), optional `MAIL_FROM`/`MAIL_TO` (Standard: bestellung@lokalisto.de → info@lokalbesucher.de; bewusst nicht als [vars] in wrangler.toml, das würde Dashboard-Variablen überschreiben). Fehlt der Key oder scheitert Resend, bietet die Seite einen vorausgefüllten Mail-Link an.
- Boxen liefern wir immer in den Betrieb (keine Einzelzustellung), Karten verschickt der Kunde selbst. Einschränkungen pro Person (Mehrfachauswahl), nicht als Anzahl je Kategorie. Warnungen mit Pflicht-Bestätigung: Box > 50 € (Sachbezugsfreigrenze § 8 Abs. 2 S. 11 EStG), Kundengeschenk > 50 € netto (§ 4 Abs. 5 S. 1 Nr. 1 EStG); Hinweise zu § 37b, 110-€-Betriebsveranstaltung, JuSchG (unter 18 → alkoholfreie Box).

**Newsletter (seit 2026-11-08)**
- Anmeldung auf `/newsletter/` und als Kasten unter jeder News-Meldung und in allen News-Übersichten (`nlBox()` in `scripts/generate-news.js`, Skript `assets/js/newsletter.js`). Nur ein Feld (E-Mail), Einwilligungstext unter dem Knopf; Wortlaut identisch in `functions/_lib/newsletter.js` (`EINWILLIGUNG`) und `generate-news.js` (`NL_EINWILLIGUNG`).
- **Double-Opt-in:** `POST /api/newsletter` speichert „offen“ in D1 `KI_DB` (Tabelle `newsletter`, `migrations/0002_newsletter.sql`) und schickt die Bestätigungsmail per Resend (Absender `news@send.lokalbesucher.de`, Domain bei Resend bestätigt). `/newsletter/bestaetigen?t=` und `/newsletter/abmelden?t=` zeigen per GET nur einen Knopf und ändern erst per POST (Mail-Scanner rufen Links vorab auf). Nachweis: Zeitpunkt + IP von Anmeldung und Bestätigung, Einwilligungstext. Unbestätigte nach 30 Tagen gelöscht.
- Liste und CSV: `/ki-sichtbarkeits-check/admin?tab=newsletter`. Datenschutz §11 „Newsletter“. **Versand der Ausgaben (seit 2026-11-08):** im zentralen Admin unter `/admin/news/newsletter` (`lokalbesucher-tools/admin/src/newsletter.js`, liest die Empfänger über die D1-Bindung `NL_DB`). Donnerstag ab 15 Uhr Entwurf mit den News der Woche + Mail an Tobias, Versand Freitag 9 Uhr nur nach Freigabe. Jede Mail mit eigenem Abmeldelink und List-Unsubscribe (Ein-Klick über `/newsletter/abmelden?t=`). Den Einwilligungstext („in der Regel einmal pro Woche“) nicht ändern, ohne alte Einwilligungen zu bedenken.

**Startseite – Partner-Leiste & Instagram-Feed (seit 2026-10-16)**
- Partner-Leiste vor dem CTA (`.partners`), Logos in `assets/images/partner/` (WebP, 1x/2x, freigestellt). Google-Badge `assets/images/google-partner-badge.svg` (Klasse `gp`, etwas größer). BNI → Tobias' Mitgliederprofil, BVMW → Mitgliedsseite, Leadinfo ohne Link (keine Partnerseite).
- Kundenlogo-Laufband oben (`.trust` → `.marquee`): weiße Logos in `assets/images/kunden/` (WebP, freigestellt, Quelle: Ordner „logos weiß“). Track steht zweimal drin (zweiter `aria-hidden`) für die Endlosschleife; neues Logo → in **beiden** Tracks ergänzen. TapTag-Abschnitt zeigt das BattleKart-Logo mit Link auf `/case-studies/battlekart/`.
- Instagram-Feed vor Preisen: Kacheln zwischen `<!-- INSTA:START -->` / `<!-- INSTA:END -->` werden **nicht von Hand** gepflegt, sondern von `scripts/update-insta.js` (täglich per `.github/workflows/insta-feed.yml`). Quelle `lokalbesucher.de/admin/api/insta-feed` (Admin-Worker, Metricool). Bilder lokal in `assets/images/insta/`, kein Fremd-Script, keine Cookies.

**Case Studies** (9 Stück, mit Tobias abgestimmt & live)
`/case-studies/` (Übersicht) · `battlekart` · `ristorante-peperoncino` · `viabeauty` · `orthoclinic-hamburg` · `muhis-restaurant` · `solar-richter` · `elithera-physio` · `praxis-theres` · `sanitaer-susak`

**Rechtlich (Pflicht):** `/impressum/` · `/datenschutz/` · `/agb/`

**Mittelfristig geplant:** weitere NRW-Stadt-Seiten (z. B. Datteln) NUR mit echtem lokalem Beleg; ab ~4–5 Städten eine „Einzugsgebiet"/Standorte-Hub-Seite. Verlinkung der Städte aktuell über Footer-Block „Standorte" + Pillar/Home, nicht über Top-Nav.

---

## 7. TECHNISCHE STANDARDS

### Dateistruktur
```
/
├── index.html
├── google-business-agentur/index.html
├── faq/index.html
├── impressum/index.html
├── datenschutz/index.html
├── case-studies/index.html
├── case-studies/battlekart/index.html
├── assets/
│   ├── css/global.css
│   ├── js/components.js
│   ├── fonts/          (self-hosted)
│   └── images/         (WebP, optimiert)
├── _redirects
├── _headers
├── sitemap.xml
└── robots.txt
```

### Pflicht-Tags jede Seite
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>[Titel] | Lokalbesucher</title>
<meta name="description" content="[150-160 Zeichen]">
<link rel="canonical" href="https://lokalbesucher.de/[pfad]/">
<meta property="og:title">
<meta property="og:description">
<meta property="og:image">
<meta property="og:url">
<script type="application/ld+json">/* Schema.org */</script>
```

### Assets: Version bei JEDER Änderung hochzählen
CSS und JS unter `/assets/` haben keine Fingerprints im Dateinamen. Alle
Verweise tragen deshalb `?v=JJJJMMTT` (Stand: `?v=2026091601`). **Wer
`global.css`, `lead.js`, `cookie-consent.js` oder `third-party.js` ändert, muss
diese Version auf allen Seiten hochzählen** — sonst sehen wiederkehrende
Besucher die Änderung bis zu 4 Stunden nicht. Früher stand `/assets/*` auf
`immutable` mit einem Jahr Haltbarkeit; Änderungen kamen dadurch praktisch nie
an. `_headers` liefert css/js jetzt mit `max-age=3600, stale-while-revalidate`,
Bilder und Fonts bleiben `immutable`.

Achtung: Cloudflare Pages **führt passende `_headers`-Regeln zusammen**, statt
sie zu ersetzen. Eine Sammelregel `/assets/*` vererbt ihr `immutable` an
`/assets/css/*` weiter — deshalb darf sie dort nicht stehen.

### Ausrichtung & Breiten (seit 2026-10-16)
- Jeder Abschnitt nutzt die volle Container-Breite **oder** ist zentriert mit zentrierter Überschrift. Keine schmalen Spalten mit linksbündiger Überschrift (wirkt eingerückt).
- Längere Texte: `.split-text` (global.css) → `.split-head` (Label + h2) links, `.split-body` rechts. Fallstudien: gleiches Raster über `.cs-content` (ab 1000 px).
- `.section-desc` ist nur unter zentrierten Köpfen mittig (`.section-header` oder `text-align:center` am Eltern-Element).
- Autor-Kästen: immer Foto `tobias-frank-inhaber-lokalbesucher-gmbh.webp`, Name verlinkt auf `/unser-team/` — kein Platzhalter-Icon.

### CSS-Fallstrick: Dropdown-Menü
Das Desktop-Dropdown (`.nav-has-dropdown`) darf **keine Lücke** zum Menüpunkt haben
(kein `top: calc(100% + x)`, kein `margin-top`), sonst verliert es beim Runterziehen
der Maus den Hover und klappt zu (Bug-Report Tobias 2026-09-16, war auf den
Case-Study-Seiten so). Lösung in `global.css`: `visibility` mit 0,3 s
Verzögerung beim Schließen (Gnadenfrist) + unsichtbarer Hover-Puffer per
`.nav-has-dropdown::before`. Case-Study-Seiten (eigenes Inline-CSS) haben eine
unsichtbare Brücke `.nav-dropdown::before` über die Lücke.

### CSS-Fallstrick: sticky Header
`overflow` auf einem **Vorfahren** des Headers (html, body) zerstört dessen
`position: sticky` — nachgemessen. Wenn dekorative Elemente seitlich
herausragen, wird deshalb `main { overflow-x: clip }` geklippt, niemals
html oder body.

### _headers
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

### _redirects
- `/home/faq/` → `/faq/` 301 (Redirect-Loop-Bug fixen)
- Alle alten WordPress-URLs → neue URLs 301

### Formular-Anfragen → eigenes CRM (seit 2026-11-30)
Alle Formulare rufen `lbSendLead()` (`assets/js/lead.js`) → `POST /api/lead` (`functions/api/lead.js`). Dort: Protokoll in
`KI_DB.leads`, dann `crmLead()` (`functions/_lib/crm.js`): Lead in `events` der Admin-Datenbank (Binding `ADMIN_DB` =
D1 `lokalbesucher-admin`, `data.quelle = 'website'`, `data.formular = source`) + Sofort-Mail per Resend an `MAIL_TO`
(Standard info@lokalbesucher.de) mit Link in die Akte. **Keine Weiterleitung an GoHighLevel oder Zapier mehr**, auch kein
Direktversand aus dem Browser. Fällt `/api/lead` aus: Warteschlange im Browser + Mail-Link. Im CRM-Tag „Website-Formular“.

### Eigener Chat (seit 2026-11-30)
Leadinfo-Leadbot ist ausgeblendet (`third-party.js`, Leadinfo erkennt nur noch Firmen). Eigener Chat: `assets/js/chat.js`
(lädt erst bei der ersten Interaktion über `third-party.js`, nicht auf `/weihnachtsservice/` und `/p/`), Backend
`functions/api/chat.js` (Claude `claude-opus-5-5`, effort low, direkter fetch wie `/api/ai-check`, Secret `ANTHROPIC_API_KEY`).
Start erst nach Klick „Chat starten“ mit Hinweis (KI, Anthropic USA, keine Cookies). Gespeichert wird nur über das Werkzeug
`anfrage_speichern`, wenn der Besucher Name + Telefon/E-Mail nennt → `crmLead()` (Tag „Website-Formular“, Formular `chat`,
Verlauf in `data.chat`). Limit 40 Nachrichten je IP/Tag, 600 gesamt (KV). Lage: Desktop über dem WhatsApp-Knopf, Handy daneben,
ausgeblendet solange der Cookie-Banner offen ist. Fakten im Systemprompt bei Preis-/Produktänderungen mitziehen.
Datenschutz §10a „Chat“. QR-Kurzlinks (`/q/…`, Admin-Worker): Datenschutz §11b (seit 11.12.2026).
**Seit 10.12.2026 (Branch nacht/locally, noch nicht live) heißt der Chat Locally:** blauer Pin mit Animation (wie `lokalbesucher-tools/admin/src/locally-look.js`),
Gelb nur für Knöpfe. Steht im Admin unter `/admin/locally` der Schalter „Website-Chat“ an (`ADMIN_DB.settings.locally_schalter`), nimmt
`functions/api/chat.js` das freigegebene Wissen und die Regeln aus `ADMIN_DB.locally_wissen` dazu, antwortet in 1–3 Sätzen und gibt Fragen,
die es nicht kann, per Werkzeug `frage_weitergeben` als offene Frage an (`locally_fragen`, `quelle = 'website'`, ohne Telefon/E-Mail).
Braucht Admin-Migration 0092 (Spalte `quelle`). Schalter aus = Chat wie vorher.

### Sicherheits-Check (10.12.2026, Branch `nacht/checkup`)
- **Mengenbremsen je IP und Stunde** (`functions/_lib/limit.js`, KV `AI_CHECK_KV`): `/api/lead` 10, `/api/weihnachtsservice` 10. Darüber 429, `lead.js` im Browser parkt die Anfrage dann und bietet den Mail-Link an. `/api/chat` antwortet ohne KV mit 503 (sonst gäbe es keine Grenze für Claude).
- **Präsentationen mit Passwort** lassen sich nicht mehr per Mail-Anmeldung oder mit der Sitzung eines anderen Decks öffnen; es gelten nur das Passwort, persönliche Links für genau dieses Deck und @lokalbesucher.de. Login-Link per Mail: je Adresse 3/Stunde und 8/Tag, insgesamt 100/Stunde. Einmal-Links und Gerätezähler werden atomar verbraucht.
- `/p-daten/liste.json` ist gesperrt (Middleware + `_routes.json`), die Auswertung liest sie über `env.ASSETS`.
- **KI-Admin:** SSO-Cookie `lb_ki_sso` trägt `aud: 'ki-sitzung'` (alte Cookies gelten nicht mehr, einmal neu aus dem Admin öffnen); Basic Auth höchstens 20 Fehlversuche je IP und Stunde (`basicOk`); `X-Frame-Options: DENY`; CSV-Zellen mit `= + - @` am Anfang bekommen ein `'` davor.
- Deck-Tür sendet `X-Frame-Options: SAMEORIGIN`. Formularfelder überschreiben `quelle`/`formular` im CRM nicht mehr; Betreffzeilen ohne Zeilenumbruch.
- Test ohne Cloudflare: `node --test scripts/test-sicherheit.mjs`.

### Interne Dateien sperren (seit 2026-11-11)
Pages veröffentlicht das ganze Repo (`pages_build_output_dir = "."`). Bis 11.11.2026 waren deshalb `CLAUDE.md`, `docs/`, `scripts/`, `migrations/`, `tmp/`, `.github/`, `wrangler.toml` und `package.json` öffentlich abrufbar. Jetzt gibt `functions/_middleware.js` dort 404 (Seite `404.html`, `noindex`). **Ausnahme:** `docs/news-regeln.md` und `docs/news-routine.md` bleiben erreichbar (mit `X-Robots-Tag: noindex`), weil die News-Routine sie per curl von der Live-Seite liest. Die Middleware läuft nur auf den Pfaden in `_routes.json` – **neue Function-Pfade oder neue interne Ordner dort eintragen**, sonst läuft die Function nicht bzw. der Ordner ist öffentlich. Achtung: Das GitHub-Repo selbst ist öffentlich, dort ist alles weiter lesbar.

---

## 8. PRODUKT — NUR ULTIMATE PAKET!

**Ultimate: 279€/Monat** *(zzgl. 19% MwSt., Einrichtung: 379€, Laufzeit: 12 Monate)*
- 50+ Branchenverzeichnisse
- KI-Bewertungsantworten in unter 60 Min.
- 4 Posts/Monat auf 9 Plattformen
- Monatliches Reporting
- 600+ Profil-Updates/Jahr
- TapTag — WELTWEIT EINZIGARTIGES Produkt von Lokalbesucher:
  - Schlüsselanhänger (kein NFC-Chip!) mit individuellem QR-Code pro Mitarbeiter
  - Kunden scannen den QR-Code des jeweiligen Mitarbeiters → direkt zur Bewertung
  - Echtzeit-Dashboard: Bewertungen pro Mitarbeiter einsehbar
  - Monatliche Sachpreis-Verlosung unter allen Anhängern (bezahlt & versteuert von Lokalbesucher!)
  - Bisherige Preise: iPad, 4K TV, SmartWatch, Sony Noise Cancelling Kopfhörer
  - NIEMALS als "NFC-Chip" oder "NFC-System" bezeichnen — es ist ein Schlüsselanhänger mit QR-Code!
- 1 Bewertungslöschantrag/Woche

**NIEMALS schreiben:** "keine Mindestlaufzeit" — das ist FALSCH. Laufzeit ist 12 Monate.
**Kein Professional Paket — nirgendwo erwähnen!**

---

## 9. KEY FACTS

- 100+ betreute Unternehmen
- 3,9 Mio. Profilaufrufe generiert
- 780.000 Aktionen (Anrufe, Routen, Klicks)
- **Offizieller Google Partner** — echtes Original-Badge (`assets/images/google-partner-badge.svg`), verlinkt auf die Status-Seite `https://www.google.com/partners/agency?id=9897265706`. Wording: „Offizieller Google Partner" — **NIE** „zertifiziert"/„certified" (wir sind Partner, nicht zertifiziert) und NIE eigenen Text dazu erfinden.
- BattleKart Bochum (EVA-Erlebniscenter): 800+ Bewertungen in 9 Monaten — erster Standort, der TapTag testete; danach rollout auf weitere Standorte. Aktuell nur Bochum erwähnen.
- Peperoncino: +158% Aufrufe
- Schlosshotel NRW (ANONYM — nie namentlich nennen!): ROAS 40x organisch
- NIEMALS "Orthoclinic dauerhaft Top 3" schreiben — diese Aussage ist FALSCH
- **TapTag/Bewertungen-Wording:** Reputations**management** / -schutz, NIE „Bewertungen löschen" als Werbeversprechen (nur 1 Löschantrag/Woche bei rechtswidrigen Bewertungen ist Fakt, aber nicht als „wir löschen schlechte Bewertungen" framen).

---

## 10. KONTAKT

- WhatsApp: https://wa.me/4915122358883
- E-Mail: info@lokalbesucher.de
- Tel: +49 151 22358883
- Adresse: Karl-Breuing-Str. 2, 45770 Marl

---

## 11. TONE OF VOICE

- **Du-Ansprache** — nie "Sie"
- Direkt, modern, faktenbezogen
- Kurze Sätze, Zahlen bevorzugen
- Kein "Sehr geehrte", kein Behörden-Deutsch
- Aktiv statt passiv

---

## 12. GIT WORKFLOW

```powershell
cd "C:\lokalbesucher - webseite"
git add .
git commit -m "beschreibung auf deutsch"
git push origin main
# Cloudflare deployed automatisch in ~30 Sekunden
```

**Commit-Regeln (Tobias, 2026-09-21 — NICHT verhandelbar):**
- **Keine KI-Attribution, nirgends.** Kein `Co-Authored-By: Claude …`, kein
  `Claude-Session:`-Link, kein „Generated with Claude Code" — weder in
  Commit-Nachrichten, PR-Texten, Code noch auf der Website. Technisch
  abgeschaltet über `attribution` in `~/.claude/settings.json` (commit/pr leer,
  `sessionUrl: false`) — diese Einstellung muss auf **jedem** Rechner stehen.
- Die Git-Historie wurde am 2026-09-21 komplett bereinigt (alle 3 Branches,
  force-gepusht, alle Commit-IDs neu, Inhalt identisch). Sicherung des alten
  Stands liegt lokal in `tmp/backup-vor-historie-bereinigung.bundle`.
- **Jeder andere Klon** (Mac, zweiter Windows-Rechner) muss einmalig
  `git fetch origin` + `git reset --hard origin/main` ausführen — **NIE
  `git pull`**, sonst kommt die alte Historie samt Attribution per Merge zurück.
  Vorher prüfen, ob dort ungepushte Änderungen liegen.
- Commit-Nachrichten mit Anführungszeichen („…") per Datei übergeben
  (`git commit -F tmp/commitmsg.txt`) — PowerShell zerlegt sie sonst.

---

## 13. ARBEITSUMGEBUNG — KRITISCH

> Stand 2026-09-21: Entwicklung läuft auf **zwei Rechnern** — Windows
> (`C:\lokalbesucher - webseite`) und macOS (`~/Desktop/lokalbesucher-website`).
> Vor Arbeitsbeginn auf dem jeweils anderen Rechner: `git fetch origin` und
> Stand prüfen (siehe §12 — nach der Historien-Bereinigung `reset --hard`, kein `pull`).

**Start auf Windows (PowerShell):**
```powershell
cd "C:\lokalbesucher - webseite"
git fetch origin; git status -sb          # muss "## main...origin/main" ohne [ahead/behind] zeigen
claude --dangerously-skip-permissions      # neue Session
claude --dangerously-skip-permissions --continue   # letzte Session fortsetzen
```

- **Arbeitsverzeichnis:** immer das Repo-Root des jeweiligen Rechners — nie außerhalb arbeiten
- Windows-Shell-Fallen: Chrome-Headless-Screenshots nur aus **PowerShell** starten
  (aus Git Bash entsteht kein PNG); `gh` CLI ist auf Windows nicht installiert;
  PowerShell 5.1 kennt kein `&&`
- Alle Dateien immer relativ zum Arbeitsverzeichnis anlegen
- In Node.js Scripts: `path.join(__dirname, ...)` nutzen statt absolute Pfade
- Temporäres nach `tmp/` im Projekt (steht in .gitignore), nicht nach `/tmp`
- Bei Fehler "ENOENT: no such file or directory": immer erst Ordner anlegen, dann Datei schreiben

**macOS-Fallstrick:** Der Schreibtisch-Ordner ist bei macOS gesondert geschützt.
Schlagen plötzlich alle Datei-Zugriffe mit `Operation not permitted` fehl (auch
`git status`), liegt es an der TCC-Berechtigung — **nicht** am Festplatten-
vollzugriff. Ein Befehl behebt es sofort, ohne Neustart und ohne Klick:
```
tccutil reset SystemPolicyDesktopFolder com.apple.Terminal
```

**Zwei weitere Repos gehören zum Gesamtbild** (eigene Codebases, eigener Deploy):
`Lokalbesucher/Reporting` (`~/Desktop/Reporting_Tool`, Worker unter
`/reporting/*`) und `Lokalbesucher/lokalisto` (`~/Desktop/lokalisto`, enthält
das Akquise-Check-Tool unter `/check/*`). Beide werden **manuell** deployed
(`npm run deploy`) — anders als diese Website, die bei jedem Push live geht.

---

## 14. ANALYTICS & TRACKING

### Google Analytics 4 + Google Ads
- GA4 Measurement ID: `G-KRKS5RL7MP`
- Google Ads: `AW-11287998127` — hängt als **eine Zeile** an derselben
  gtag-config, KEIN zweites `<script src=googletagmanager…>`. Die Bibliothek
  wird von `third-party.js` ohnehin geladen; ein zweiter Tag kostet PageSpeed.
- Das Ads-Konto zieht eine **zweite GA4-Property** (`G-D0NGSXYXNL`) mit — von
  Tobias so gewollt, in der Datenschutzerklärung §6 dokumentiert.
- Einbindung: via gtag.js, geladen erst nach `load` + idle durch `third-party.js`
- GA4 Consent Mode v2: `analytics_storage` und `ad_storage` default auf `denied`
- Nach Consent: beide auf `granted` setzen
- Tag in `<head>` aller Seiten einbauen — aber erst aktiv wenn Consent gegeben

### Google Search Console
- Verification: TXT-Record ist bereits in Cloudflare DNS vorhanden (`HXLOQvZw5-ZnBE_rEjG4SHi-wwMuk6irAUiaqGNIpOo`)
- Kein neuer Verification-Tag nötig — Search Console bleibt verbunden
- Nach DNS-Umzug: in Search Console neue Sitemap einreichen (`https://lokalbesucher.de/sitemap.xml`)
- Wichtig: nach Go-Live alle alten WordPress-URLs als "entfernt" markieren falls sie 404 werden

### Bing Webmaster Tools
- MS-Verification TXT-Record ist bereits vorhanden (`ms45748817`)
- Nach Go-Live ebenfalls Sitemap einreichen

---

## 15. SEO & GEO PLAYBOOK — JEDE SEITE

### 15.1 Entity-First Prinzip
Google 2026 rankt Business Entities, nicht Seiten. "Lokalbesucher GmbH" muss als Entität
mit konsistenten Attributen überall identisch auftreten: Website, GBP, Verzeichnisse, LinkedIn.

**Schema.org Stack — Pflicht auf jeder Seite:**
- `Organization` + `LocalBusiness` + `ProfessionalService` kombiniert (Homepage)
- `sameAs` verlinkt auf: GBP-URL, LinkedIn, ProvenExpert, Trustindex, Facebook
- `Person` für Tobias Frank als Experte/Autor mit E-E-A-T-Signalen
- `WebSite` mit `SearchAction` (Homepage)
- `Service` für jede einzelne Leistung (eigene Sections)
- `FAQPage` auf: Homepage, Pillar Page, FAQ-Seite
- `BreadcrumbList` auf allen Unterseiten
- `AggregateRating` — nur wenn echte sichtbare Bewertungen auf der Seite
- `GeoCoordinates` mit exakten Koordinaten Marl (51.6391° N, 7.1041° E)
- `areaServed` auf alle NRW-Städte + Deutschland

**Startseite, Stand 2026-10-07:** Firma (Organization/LocalBusiness/ProfessionalService) ist eigener Knoten mit `sameAs`
(Google-Profil per CID 14171878920008474487, LinkedIn, Instagram, YouTube, Facebook, ProvenExpert), `founder` → Person Tobias,
`makesOffer` Ultimate Paket (279 €/Monat netto), Geo = Koordinaten des Google-Profils (51.6379537, 7.1089851).
- `WebSite` hat bewusst **kein** `publisher`: Sonst zeigt validator.schema.org die Firma nur verschachtelt unter WebSite
  und es sieht aus, als fehle sie. Nicht wieder einbauen.
- Kein `SearchAction`, weil die Seite keine Suche hat (nur echte Such-URLs eintragen).
- Kein `AggregateRating`, solange Sterne/Anzahl nicht sichtbar auf der Startseite stehen.
- Prüfen: validator.schema.org → URL → muss „Organization / LocalBusiness / ProfessionalService“ als eigenes Element zeigen.

### 15.2 GEO — AI-Zitierbarkeit
50% der von AI zitierten Inhalte sind unter 13 Wochen alt — Frische ist kritisch.

**Jede Seite braucht:**
- **Answer Capsules:** Für jede Hauptfrage einen 50-60 Wort Absatz der direkt antwortet
  (kein Einleiten, keine Umschreibung — direkt die Antwort)
- **Fakten-Dichte:** Mindestens eine konkrete Zahl/Statistik alle 150-200 Wörter
  ("800+ Bewertungen", "+158% Aufrufe", "3,9 Mio. Profilaufrufe")
- **FAQ-Block** mit id-Anchors: `<div id="faq-was-kostet">` damit AI präzise zitieren kann
- **Datum der letzten Aktualisierung** sichtbar auf der Seite
- **Klare H2/H3-Struktur** die Fragen als Überschriften formuliert
  (z.B. "Was kostet eine Google Business Agentur?" statt "Preise")

### 15.3 E-E-A-T — Tobias Frank als Experte
- Autorenbox auf allen inhaltlichen Seiten: Foto, Name, Titel, 23 Jahre Erfahrung
- `Person` Schema mit `jobTitle`, `worksFor`, `sameAs` → LinkedIn
- Frühere Stationen nennen: Salesforce, Amazon, StepStone (Expertise-Beweis)
- Case Studies mit echten, verifizierbaren Zahlen
- Externe Verlinkungen zu Quellen stärken E-E-A-T

### 15.4 Lokale NRW-Signale
- "Recklinghausen", "NRW", "Ruhrgebiet", "Nordrhein-Westfalen" natürlich in Texte einbauen
- NAP in Footer: Karl-Breuing-Str. 2, 45770 Marl — identisch auf JEDER Seite
- Städte-Landingpages: **Bochum + Recklinghausen LIVE** (Gold-Standard-Blaupause). Weitere (Dortmund, Essen, Gelsenkirchen, Herne, Datteln …) NUR mit echtem lokalem Beleg pro Stadt — Inhalt je Stadt substanziell eigen, kein Name-Swap (Doorway-Risiko!). Verlinkung über Footer-Block „Standorte".
- Google Maps Einbettung auf Kontakt/Impressum-Seite

### 15.5 Content-Checkliste vor jedem Commit
Bevor eine Seite committed wird, prüfen:
- [ ] Title Tag: "[Hauptkeyword] | Lokalbesucher" (50-60 Zeichen)
- [ ] Meta Description: Call-to-Action + Keyword + USP (150-160 Zeichen)
- [ ] H1: exakt einmal, enthält Hauptkeyword + Ortsangabe
- [ ] Schema.org: validiert mit schema.org/validator Gedankengang
- [ ] Answer Capsule: erste Frage direkt in 50-60 Wörtern beantwortet
- [ ] Mindestens 3 konkrete Zahlen/Stats auf der Seite
- [ ] FAQ-Section mit FAQPage-Schema
- [ ] Canonical Tag korrekt
- [ ] OG-Tags vollständig
- [ ] WhatsApp-CTA above the fold

---

## 16. BUGS DER ALTEN SITE (beheben!)

- `info@domain.tld` → `info@lokalbesucher.de`
- Inkonsistente Navigation → eine einheitliche Nav
- Professional Paket auf Homepage → raus
- `/home/faq/` Redirect-Loop → fixen
- Social Icons als Plaintext → echte SVG Icons
- DNS erst umzeigen wenn neue Site komplett fertig!

---

## 17. BILDER — SEO-OPTIMIERT

Beim ersten Start dieses Projekts: Python-Script ausführen um alle Bilder von der
aktuellen WordPress-Site zu laden, in WebP zu konvertieren und SEO-konform zu benennen.

Script liegt unter: `scripts/download-images.py`
Ausführen mit: `python scripts/download-images.py`

### Bild-Mapping (WordPress-Original → SEO-Dateiname → Alt-Text)

| Original | Neuer Name | Alt-Text |
|----------|------------|----------|
| logo_708e...png | lokalbesucher-logo.webp | Lokalbesucher Logo — Google Business Agentur Recklinghausen |
| logo_453...png | lokalbesucher-logo-dark.webp | Lokalbesucher Logo dunkel |
| Lokalbesucher-Invers.png | lokalbesucher-logo-invers.webp | Lokalbesucher Logo weiß |
| HeroNew.png | lokalbesucher-google-business-agentur-hero.webp | Inhaberin lächelt — dank Lokalbesucher bei Google sichtbar in Recklinghausen |
| circle-home-3.webp | lokalbesucher-google-business-optimierung-nrw.webp | Google Business Optimierung NRW — Lokalbesucher Recklinghausen |
| About-2.png | lokalbesucher-team-google-business-experten.webp | Lokalbesucher Team — Google Business Experten aus Recklinghausen NRW |
| creative-agency-dark-01.webp | lokalbesucher-lokales-marketing-agentur.webp | Lokales Marketing für KMU — Lokalbesucher Agentur Recklinghausen |
| output-onlinepngtools-3.png | lokalbesucher-local-seo-nrw-google.webp | Local SEO NRW — Google Business Optimierung Lokalbesucher |
| wave-a.png | preisplan-welle-design-a.webp | Dekoratives Element Preisplan |
| wave-b.png | preisplan-welle-design-b.webp | Dekoratives Element Preisplan Ultimate |

### Regeln für alle Bilder
- Format: WebP (Qualität 85%)
- Dateinamen: lowercase, nur Bindestriche, keyword-reich, Ort/Region wenn sinnvoll
- Alt-Texte: beschreibend + keyword, max 125 Zeichen, kein "Bild von..."
- Dekorative Bilder: alt="" (leer)
- Logos: alt="Lokalbesucher Logo — Google Business Agentur Recklinghausen"
- Immer width + height Attribute angeben
- Lazy loading auf allem außer above-the-fold (loading="eager" für Hero)
- Neue Bilder die Tobias liefert: gleiches Schema anwenden

---

## 18. UMSETZUNGSREIHENFOLGE

**Phase 1 — Go-Live (alles ✅ ERLEDIGT):**
1. ✅ Adresse Karl-Breuing-Str. 2, 45770 Marl (GBP offiziell in Marl, NAP sitewide synchron)
2. ✅ `_headers`, `_redirects`, `robots.txt`
3. ✅ `sitemap.xml`
4. ✅ Cookie Consent — eigenes `cookie-consent.js` (nicht Klaro), Consent Mode v2
5. ✅ ROI Kalkulator + Schema Generator
6. ✅ Case Studies (9 Stück, mit Tobias abgestimmt) — live
7. ✅ DNS umgezogen — Site ist LIVE

**Phase 2 — laufend (aktueller Fokus):**
- Conversion-Service-LPs (meta/google/seo/social) — live, feeden geteilten GHL-Webhook
- Lokale Stadt-Seiten — Bochum + Recklinghausen live; weitere nur mit echtem Beleg
- **GoHighLevel ist raus (30.11.2026, Tobias: „alles in mein CRM, nichts mehr in GHL“):** siehe §7 „Formular-Anfragen“
- **News-Feed /news/ live (2026-09-16)** — 12 Start-Meldungen + bisher 2 tagesaktuelle Meldungen von Tobias (16.09. DMA/Buchungsportale, 21.09. „Google ruft an" / Tab „Erfasste Informationen"). Ziel: 2–4 Meldungen/Woche, damit Google die Seite als Nachrichtenquelle einstuft (siehe §20)
- **OFFEN (Tobias):** Google Publisher Center + Bing PubHub einrichten — Browser-Agent kann die Domains nicht öffnen (Erweiterung blockt `publishercenter.google.com` und `pubhub.bing.com`), Werte stehen in der Session-Notiz / Memory `project_news_hub`
- **News-Freigabe im Admin (seit 2026-10-05):** Tobias gibt unter `lokalbesucher.de/admin/news` frei (Wochenpaket kommt seit 11.10.2026 **sonntags** früh, vorher montags; Tages-Check Mo–Sa); `.github/workflows/news-publish.yml` veröffentlicht freigegebene Meldungen automatisch (siehe §20, „Automatische Veröffentlichung“)
- Design-Politur, GEO-/SEO-Feinschliff, weitere echte Bilder von Tobias einpflegen

---

## 19. WISSENS-HUB „GOOGLE UNTERNEHMENSPROFIL" (seit 2026-09-12)

**Ziel (Tobias):** lokalbesucher.de soll bundesweit die erste Anlaufstelle und der Thought Leader für
„Google Unternehmensprofil" / „Google My Business" / „Google Business Profil" sein — für ALLE
Informations-Suchen rund ums Profil, nicht nur für „Agentur"-Suchen. Kein NRW-Zusatz in diesen Seiten.

- Leitseite: `/google-unternehmensprofil/` (Inhalt in `scripts/gup-articles/pillar.js`)
- Cluster-Artikel: `scripts/gup-articles/set-*.js` → `/ratgeber/google-unternehmensprofil-*/`
- Rendern: `node scripts/generate-gup-hub.js` (nutzt `page()` aus `generate-ratgeber.js`; `V` dort hochzählen)
- Recherche-Grundlage (Fakten mit Quellen, Keyword-Landkarte, 15 Maßnahmen): `docs/RESEARCH-2026-google-unternehmensprofil-thought-leader.md`
- Pflichten je Artikel: Answer-Capsule, Fragen als H2/H3, 6 FAQ mit `faq-`-IDs, Link auf die Leitseite und auf `/google-business-agentur/`, Datum „Stand" sichtbar
- **Änderungs-Tabelle auf der Leitseite („Was sich 2025 und 2026 geändert hat") bei jeder Google-Änderung nachziehen** — das ist das Alleinstellungsmerkmal.
- Überholte Fakten, die NICHT mehr geschrieben werden dürfen: Fragen & Antworten im Profil (seit Dez. 2025 weg), Chat im Profil (Juli 2024 weg), Gemini-Verknüpfung „verfügbar" (im EWR gesperrt), Ask Maps in Deutschland (noch nicht gestartet).
- Bewertungsrichtlinie April 2026: Mitarbeiter-Quoten, Bewertungs-Tablets im Laden, Anreize, Aufforderung zur Namensnennung sind verboten — TapTag-Kommunikation daran ausrichten, keine Verlosung als Bewertungsanreiz bewerben.

**Encoding-Schutz:** Nie rekursiv mit PowerShell Get-Content/Set-Content ohne `-Encoding utf8` über den Ordner
schreiben (hat am 12.09.2026 Mojibake live gebracht). Reparatur: `node scripts/fix-encoding.mjs`.
Nie in `.claude/worktrees/` anderer Sessions schreiben.

---

## 20. NEWS-FEED „LOKALES MARKETING" (seit 2026-09-16)

**Ziel (Tobias):** sehr regelmäßig Kurzmeldungen (1–2/Woche) zu Änderungen bei Google, Meta, Apple Maps, Bing Places und KI-Suche — für lokale Betriebe eingeordnet. Frische ist der stärkste GEO-Hebel; der Feed macht lokalbesucher.de zur deutschen Erstquelle für solche Änderungen. Keine Presse-Sektion, keine Firmen-News (das gehört auf LinkedIn).

- **Redaktionsregeln: `docs/news-regeln.md`** (Ablauf, Zweite Prüfung, Headline-Formeln, Aufbau, LinkedIn/Unternehmensprofil/WhatsApp, Metricool, Bild-Serienstil, Slop-Test mit Mindestnote 8, Feedback-Regel). Sie gelten für jede Meldung zusätzlich zu diesem Abschnitt. Offene Widersprüche zwischen beiden sind in `docs/news-regeln.md` nicht entschieden – bis Tobias entscheidet, gilt für Layout und Technik dieser Abschnitt, für Text und Social die Regeldatei.
- Quelle der Wahrheit: `scripts/news/items.js` (NEWS, PLATFORMS, TOPICS). Rendern: `npm run news` (= generate-news.js + generate-gup-hub.js). Generierte Dateien unter `news/` nie direkt editieren.
- **Zwei feste Achsen**, jede Meldung genau eine Plattform + ein Thema. Filter sind **echte statische Seiten** (`/news/google/`, `/news/bewertungen/`), nie JS-only — sonst für Google/KI unsichtbar. Keine freien Tags, keine Kombi-Seiten (Thin Content). Kategorie-Seite entsteht erst, wenn eine Meldung existiert.
- Meldung: Slug `JJJJ-MM-…`, `summary` 50–60 Wörter (Answer Capsule „Das Wichtigste"), `metaDesc` ≤ 160 Zeichen (Generator warnt), Fragen als H2, `impact` = ein Satz „Was das für dich heißt", `sources` mit URL, `related` auf Ratgeber/Leitseite. Schema: NewsArticle + BreadcrumbList, Autor Tobias, Datum sichtbar.
- `hub: true` + `hubWhat`: Meldung wird automatisch als Zeile in der Änderungs-Tabelle der Leitseite ergänzt (nur Datum > TABLE_UPTO in generate-gup-hub.js; ältere Zeilen sind dort handgepflegt). „Stand"-Datum der Leitseite zieht mit.
- RSS je Kategorie (`/news/<kat>/feed.xml`) + gesamt; Sitemap-Block zwischen `<!-- news:start -->` / `<!-- news:end -->` wird vom Generator geschrieben.
- „News" steht sitewide in der **Top-Navigation** (Desktop nach FAQ, Mobile-Drawer) und im Footer (Spalte Unternehmen, nach Ratgeber) — bei neuen Seiten mitnehmen.
- **Google-News-Signale (seit 2026-09-16):** NewsArticle-Schema mit Zeitstempel+Zeitzone, `articleSection`, `dateline`, `publishingPrinciples` → `/news/redaktion/` (Transparenzseite: wer schreibt, Quellenarbeit, Korrekturen); OG `article:published_time/section/author/tag`; `/sitemap-news.xml` (nur Meldungen der letzten 48 h, Fallback 3 neueste, damit die Datei nie leer ist — leer = Fehler in der Search Console), in `robots.txt` eingetragen und in der **Search Console eingereicht** (Property `https://lokalbesucher.de/`, Konto tobias.frank84). Es gibt **keine Bewerbung** für Google News mehr; entscheidend ist Frequenz über Wochen (2–4 Meldungen/Woche, jede innerhalb von 1–2 Tagen nach dem Ereignis). Bing PubHub hat dagegen einen echten Bewerbungsprozess (pubhub.bing.com, Microsoft-Konto).
- **Bilder je Meldung:** Feld `image` (OG-Zuschnitt 1200×630 unter `assets/images/news/`), Original als `<figure>` im Body; `page()` nutzt `a.image` für og:image, twitter:image und Schema. Konvertierung mit sharp (WebP q85). **Share-Vorschau (WhatsApp, LinkedIn, Facebook) braucht JPG:** neben jedem `-og.webp` liegt ein `-og.jpg` (sharp, q82); der Generator setzt es automatisch als og:image/twitter:image mit Maßen und `?v=Datum` — ohne JPG zeigen die Messenger kein Bild. **Seit 01.11.2026 entstehen die Bilder im Querformat 16:9** (klarer Comic wie Tim und Struppi, ein Hauptmotiv, Stil siehe `docs/news-regeln.md` → Bild; Tobias kann im Admin unter „Eigenes Bild“ selbst hochladen), Querformat wird für OG nur zugeschnitten. **Hochformat-Illustrationen** (Tobias liefert oft 896×1120): OG-Bild = Motiv-Ausschnitt auf 630 px Höhe mittig, Ränder gespiegelt + weichgezeichnet auffüllen — nie das ganze Hochformat klein auf unscharfem Grund und nie Köpfe anschneiden; Ergebnis in der Übersicht /news/ per Screenshot prüfen.
- **Ablauf, wenn Tobias Text + Bild liefert:** Bild = neueste Datei in Downloads. Sein Text bleibt im Wortlaut, ABER jede Tatsachenbehauptung gegen die Primärquelle prüfen (Google-Hilfe auf Deutsch, Originalmeldung) und Abweichungen korrigieren + ihm nennen (21.09.: „Abmeldung nicht vorgesehen" war falsch — Google-Hilfe nennt den Schalter „Automatisierte Anrufe und SMS von Google"). Übersetzte Zitate als übersetzt kennzeichnen, Zwischenüberschriften als Fragen. Danach: `npm run news` → Desktop + Mobil (390-px-iframe-Probe) ansehen → Commit → Live-Check → GUP-, LinkedIn- und WhatsApp-Text mitliefern.
- **Distribution je Meldung (Reihenfolge):** Seite (Erstquelle) → GUP-Beitrag „Neuigkeit" mit Link → LinkedIn-Beitrag (kein Artikel! Duplicate Content) in Tobias' Worten, Link nur im ersten Kommentar, Di–Do 9–11 Uhr → Repost Unternehmensseite → WhatsApp an betroffene Bestandskunden → Facebook am Folgetag (**Instagram nie für Lokalbesucher-News**, Tobias 10.10.2026). Keine Presseportale (noindex, Duplicate Content); echte Presse nur mit eigenen Daten (Studie aus KI-Check-Log).
- Der Seitenrahmen `page()` in generate-ratgeber.js ist dafür parametrisiert (`main`, `faqs` optional, `type`, `headExtra`, `cssExtra`, `graph`, `beforeBody`/`afterBody`, `capsuleLabel`) — Ratgeber-Ausgabe bleibt unverändert.
- **Layout-Regeln News (Tobias, 2026-09-16, NICHT ändern):** Meldung = kein Button im Hero; Headline und Subtext in voller Breite; Artikeltext in voller Container-Breite (bis zur rechten Kante des Nav-Buttons „Kostenlos beraten"); Bild rechtsbündig ca. 40 % mit umfließendem Text (Desktop), mobil oben in voller Breite; oben nur Plattform/Thema-Chips; Abstand Subtext → Text knapp; am Ende H2 „Fazit" (Feld `fazit`, Fallback `impact`) → Quellen-Liste → Weitere Meldungen → Autorenbox → EIN CTA-Block. Keine Box „Was das für dich heißt". Übersicht /news/ = Top-Meldung groß und aufgeklappt (Bild links, Kurzfassung, Ghost-Button), darunter 3-spaltiges Raster über die volle Breite. Alles steckt in `scripts/generate-news.js` (cssExtra, newsPage, listPage), nie per Hand in den HTML-Dateien.
- **Auftrag der Wochen-Routine (sonntags) und des Tages-Checks (Mo–Sa): `docs/news-routine.md`** (Recherche-Felder weit über Google hinaus, 5 Vorschläge + 2 Ersatz, Relevanz `hoch/mittel/auffueller`, Einschätzung je Meldung, Lieferformat). Änderungen am Ablauf dort machen, nicht im Routine-Text in Claude – die Routine liest die Datei bei jedem Lauf von der Live-Seite.
- **Automatische Veröffentlichung (seit 2026-10-05):** Meldungen aus der Freigabe im Admin (`lokalbesucher.de/admin/news`, Quelle `C:\lokalbesucher-tools\admin\src\news.js`) stehen in `scripts/news/auto-items.json` und werden am Ende von `items.js` eingemischt. Die Datei schreibt nur `scripts/news/publish-auto.mjs` (GitHub-Action `.github/workflows/news-publish.yml`, Mo–Fr stündlich zur halben Stunde, GitHub-Secret `NEWS_PUBLISH_KEY`): fällige Meldungen holen → Bilder (928 px WebP, OG 1200×630 WebP+JPG) → `npm run news` → Push (= live) → warten bis die URL erreichbar ist → dem Admin melden; erst dann plant das Admin Metricool ein. Rückmeldungen aus dem Admin hängt das Skript an `docs/news-regeln.md` an. **Vor eigener Arbeit an News immer `git pull`** – die Action pusht auf main. Handgeschriebene Meldungen gehören weiter in `items.js`.
- Verbote gelten auch hier: NFC, „keine Mindestlaufzeit", Löschversprechen, Fragen & Antworten als aktive Funktion, Gemini-Verknüpfung als in DE verfügbar (Generator bricht bei NFC/Mindestlaufzeit ab).

---

## 21. ZENTRALES ADMIN, START-LANDINGPAGE, ANDERE WORKER (seit 2026-10-03)

Auf `lokalbesucher.de` laufen neben dieser Website mehrere **Worker auf eigenen Pfaden** — Worker-Routen gewinnen vor Pages:

| Pfad | Worker | Quelle | Was |
|------|--------|--------|-----|
| `/admin/*` | `lokalbesucher-admin` | `C:\lokalbesucher-tools\admin\` | Zentrales Admin: eigene Nutzer (kein lokalisto-Login), Affiliates, Anfragen mit Status, A/B, Google-Ads-Export, SSO in die Tools |
| `/start/*` | `lokalbesucher-start-route` | `C:\lokalbesucher-tools\start-lp\` | Verkaufs-Landingpage (Pages-Projekt `lokalbesucher-start` als Origin) + Backend: Lead-/Bestell-Mails via Resend, Affiliate-Cookie, Mini-Check |
| `/check/*` | `lokalbesucher-check` | `C:\Lokalbesucher\lokalbesucher-check\` | Sales-Check (55 Punkte); stellt intern den Places-Proxy und den SSO-Einstieg bereit |
| `/reporting/bericht*` | `lokalbesucher-admin` | `C:\lokalbesucher-tools\admin\` | Kundenansicht des Monatsberichts (Link aus der Resend-Mail, signierter Token) |
| `/reporting/*` | `reporting` | github.com/Lokalbesucher/Reporting (Klon in `C:\lokalbesucher-tools\reporting\`) | Kunden-Reporting |

**Niemals** in dieser Website Ordner `admin/`, `start/`, `check/` oder `reporting/` anlegen — sie wären unerreichbar.

Doku für alles Übergreifende: `C:\lokalbesucher-tools\docs\` (`ARCHITEKTUR.md`, `SSO.md`, `GOOGLE-ADS.md`, `RUNBOOK.md`)
und die READMEs der Ordner. Regeln dort: nichts Bestehendes abschalten, Paritäts-Check vor Deploy fremder Worker,
Secrets ohne Zeilenumbruch (`printf '%s'`), Doku im selben Commit.

Diese Website hält für das SSO das Pages-Secret `SSO_SECRET` (gemeinsam mit dem Admin-Worker). Die einzige betroffene
Datei ist `functions/ki-sichtbarkeits-check/admin.js` (Basic Auth bleibt, zusätzlich signiertes Cookie).

**Arbeiten von jedem Rechner (Tobias, 2026-10-05 — NICHT verhandelbar):** Tobias will an Windows und Mac gleichermaßen
weiterarbeiten können. Deshalb gilt für **jedes** Repo (dieses, `lokalbesucher-tools`, `Reporting`, `lokalisto`): GitHub ist die
einzige Quelle der Wahrheit; zu Beginn jeder Sitzung Stand holen, nach jeder Änderung commit + push; nie mit ungepushten Commits
aufhören; deployt wird nur aus gepushtem Stand; neue Projekte bekommen **sofort** ein privates GitHub-Repo; nichts Wichtiges in
`tmp/` oder anderen gitignorierten Ordnern liegen lassen. `lokalbesucher-tools` liegt seit 2026-10-05 unter
github.com/Lokalbesucher/lokalbesucher-tools (privat) — vorher zwei Tage nur lokal, das hat die Mac-Arbeit blockiert.

**Tobias' Grundsatz für alle Projekte: überall eine saubere Doku (README/CLAUDE.md), gepflegt im selben Commit wie die Änderung.**

---

## 22. PERSÖNLICHE PRÄSENTATIONEN `/p/<slug>/` (seit 2026-11-25)

**Ziel (Tobias):** Jedes Sales-Deck liegt als animierte HTML-Präsentation auf lokalbesucher.de, nicht indexiert, hinter einer Tür – und wir sehen, wer welche Seite wie lange ansieht. Ein Weg für alle Decks, das Deck selbst muss dafür nichts können.

- **Tür:** `functions/p/[[path]].js` (Bausteine `functions/_lib/decks.js`). Ohne Sitzung kommt das Formular (Name + E-Mail → Login-Link per Resend, 1 Stunde gültig, einmal nutzbar, kein Passwort). Mit persönlichem Link (`/p/<slug>/?k=<Token>`, angelegt in der Auswertung, 60 Tage, bis zu 5 Browser) öffnet die Präsentation sofort. Links aus Mails lösen erst per POST ein (Zwischenseite), weil Mail-Scanner Links vorab aufrufen. Sitzung: Cookie `lb_deck`, Pfad `/p`, 30 Tage, in D1 nur als Hash.
- **Gemeinsames Passwort statt Anmeldung (seit 2026-11-27):** Steht in `deck.json` ein `"passwort"`, fragt die Tür nur dieses Passwort ab (`POST /p/_pw`, Groß-/Kleinschreibung egal, 15 Fehlversuche je IP und Stunde). Veröffentlicht wird nur der Hash, in den verschlüsselten Metadaten. Besuche laufen als „Gast mit Passwort“ (Zugang „Passwort“ in der Auswertung), die Sitzung gilt nur für diese eine Vorschau, der Hinweis an uns kommt einmal je Browser. Gedacht für Vorschau-Seiten, die mehrere Leute ohne eigene Anmeldung öffnen sollen (erste: `/p/freiheit-westerholt/`).
- **Inhalte liegen verschlüsselt im Repo** unter `p-daten/<slug>/` (`m.json` + `*.bin`, AES-256-GCM). Das Repo ist öffentlich, Klartext eines Decks gehört **nie** hierher. Entschlüsseln kann nur die Function: Ihr privater Schlüssel liegt in KV `AI_CHECK_KV` unter `deck:serverkey` (beim ersten Aufruf von `/p/_schluessel` erzeugt). **Diesen KV-Eintrag nie löschen** – sonst müssen alle Decks neu veröffentlicht werden (Quellen liegen in `lokalbesucher-tools/decks/`).
- **Neues Deck veröffentlichen:** Quelle nach `lokalbesucher-tools/decks/<slug>/` (index.html, Bilder, `deck.json` mit `titel` + `kunde`), dann `node decks/veroeffentlichen.mjs <slug> --website <Pfad zu diesem Repo>`, hier committen und pushen. Das Skript holt den öffentlichen Schlüssel von `/p/_schluessel`, verschlüsselt und trägt den Slug in `p-daten/liste.json` ein. Persönliche Links lassen sich gleich mit anlegen (`einladungen` in `deck.json`): Sie stehen dann in den verschlüsselten Metadaten und werden beim ersten Aufruf nach D1 übernommen (`einladungenUebernehmen`).
- **Messung:** Die Function hängt beim Ausliefern ein kleines Skript an (`messung()`): Seiten = `[data-slide]`, sonst `.sl`, `.slide`, `section`; Sekunden je Seite gehen alle 8 s und beim Verlassen an `POST /p/_t`. Titel einer Seite = `data-titel` oder erste Überschrift. Gezählt wird der Abschnitt, der die Bildschirmmitte kreuzt (so zählen auch Abschnitte, die länger sind als der Bildschirm). Die Preisseite bekommt im Deck das Attribut `data-preis`.
- **Benachrichtigung** per Resend an `DECK_MAIL_TO` (sonst `MAIL_TO`, sonst info@lokalbesucher.de): beim ersten Öffnen je Person und Deck, und einmal je Besuch, wenn jemand 40 Sekunden auf der Preisseite ist. Adressen @lokalbesucher.de lösen nichts aus – und werden seit 2026-11-30 auch gar nicht gemessen (kein Besuch, kein Messskript): Wer beim Kunden präsentiert, öffnet das Deck über einen persönlichen Link oder Login mit einer @lokalbesucher.de-Adresse, dann bleibt die Auswertung sauber. Die Sitzung gilt 30 Tage für alle Decks in diesem Browser. Absender `praesentation@send.lokalbesucher.de` (optional Var `DECK_FROM`).
- **Auswertung:** Menüpunkt „Pitch-Decks“ im zentralen Admin (`/admin/decks`, Recht „Pitch-Decks“, ohne Rechte-Zeile nur Geschäftsführung) → `/ki-sichtbarkeits-check/admin/decks` (`functions/ki-sichtbarkeits-check/admin/decks.js`). Zugang nur mit SSO-Ziel `decks` (Cookie `lb_deck_sso`) oder Basic Auth; das Cookie der Protokollseite (Ziel `ki`) reicht nicht. Besuche, Sekunden je Seite, persönliche Links anlegen und auf Wunsch mit eigenem Text mailen. **Messung zurücksetzen** (seit 2026-11-30, Knopf unten auf der Seite, `art=reset`): löscht Besuche und Lesezeiten eines Decks, meldet alle Geräte ab, die über persönliche Links drin sind, und setzt deren Gerätezähler auf 0 – für eigene Testbesuche; die Links bleiben gültig.
- **Daten:** D1 `KI_DB`, Tabellen `deck_*` (`migrations/0003_praesentationen.sql`, die Function legt sie selbst an). Besuche werden nach 12 Monaten gelöscht (beim Öffnen der Auswertung) – so steht es in der Datenschutzerklärung, Abschnitt 11a. Den Hinweistext an der Tür (`HINWEIS` in `decks.js`) und Abschnitt 11a nur zusammen ändern.
- `/p` und `/p/*` stehen in `_routes.json`. Kein Eintrag in Sitemap, Navigation oder robots.txt (die Tür antwortet mit `X-Robots-Tag: noindex`).
- Lokal testen: `npx wrangler pages dev . --binding KI_ADMIN_PASSWORD=test`, Deck mit `--schluessel http://127.0.0.1:8788/p/_schluessel` verschlüsseln; die so erzeugten `p-daten/` **nicht** committen (anderer Schlüssel als live).
