// The quick round. Run it with: node tools/check.mjs
// It builds the site, then checks it. Every line says PASS or FAIL in plain words.
// The checks of legs 2 to 7 are at the bottom: each switches on by itself
// when that leg's brief appears in docs/steps/ (docs/PLAN.md, section 13).

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import zlib from 'node:zlib';
import { ROOT, CONTENT, SITE, loadContent, parseFile } from './lib.mjs';
import { build } from './build.mjs';
import { readZip } from './zip.mjs';

const results = [];
const pass = (msg) => results.push({ ok: true, msg });
const fail = (msg) => results.push({ ok: false, msg });
const check = (ok, good, bad) => (ok ? pass(good) : fail(bad));

// 1. The site builds.
let built;
try {
  built = build();
  pass(`The site builds: ${built.stations.length} stations, ${built.pages.length} pages.`);
} catch (err) {
  fail(`The site does not build: ${err.message}`);
  report();
}
const { stations } = loadContent();

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const siteFiles = walk(SITE);
const htmlFiles = siteFiles.filter((f) => f.endsWith('.html'));
const read = (f) => fs.readFileSync(f, 'utf8');
const pageFor = (url) => {
  const clean = url.split('#')[0].split('?')[0];
  const p = path.join(SITE, decodeURIComponent(clean));
  if (clean.endsWith('/')) return path.join(p, 'index.html');
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  if (fs.existsSync(path.join(p, 'index.html'))) return path.join(p, 'index.html');
  return null;
};
const siteUrlOf = (file) => '/' + rel(file).replace(/^site\//, '');

// 2. Every link inside the site lands, and every #mark it points to exists.
{
  const broken = [];
  for (const f of htmlFiles) {
    const html = read(f);
    const from = siteUrlOf(f);
    for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const href = m[1];
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      let target = href.startsWith('#') ? from + href : href.startsWith('/') ? href : new URL(href, 'http://x' + from).pathname;
      const file = href.startsWith('#') ? f : pageFor(target);
      if (!file) {
        broken.push(`${from} -> ${href}`);
        continue;
      }
      const hash = href.split('#')[1];
      if (hash && !new RegExp(`id="${hash}"`).test(read(file))) broken.push(`${from} -> ${href} (no mark "${hash}")`);
    }
  }
  check(!broken.length, 'Every link inside the site lands.', `Links that land nowhere: ${broken.slice(0, 8).join('; ')}`);
}

// 3. Every station has its plain page, its place on the thread and its line in the Index.
{
  const home = fs.existsSync(path.join(SITE, 'index.html')) ? read(path.join(SITE, 'index.html')) : '';
  const index = fs.existsSync(path.join(SITE, 'index', 'index.html')) ? read(path.join(SITE, 'index', 'index.html')) : '';
  const missing = [];
  for (const s of stations) {
    if (!pageFor(s.url)) missing.push(`${s.file} has no page at ${s.url}`);
    if (!home.includes(`data-station="${s.id}"`)) missing.push(`${s.file} is not on the thread`);
    if (!index.includes(`data-index-entry="${s.id}"`)) missing.push(`${s.file} is not in the Index`);
  }
  check(!missing.length, 'Every station has its plain page, its place on the thread and its line in the Index.', missing.join('; '));
}

// 4. Every page: English, one title, one main heading, the Index one tap away.
{
  const bad = [];
  for (const f of htmlFiles) {
    const h = read(f);
    const name = siteUrlOf(f);
    if (!/<html lang="en/.test(h)) bad.push(`${name}: no language`);
    if ((h.match(/<h1[\s>]/g) || []).length !== 1) bad.push(`${name}: not exactly one main heading`);
    if (!/<title>[^<]+<\/title>/.test(h)) bad.push(`${name}: no title`);
    if (!h.includes('href="/index/"')) bad.push(`${name}: no Index link`);
    if (!/name="viewport"/.test(h)) bad.push(`${name}: not set up for phones`);
  }
  check(!bad.length, 'Every page has a language, a title, one main heading and the Index one tap away.', bad.slice(0, 8).join('; '));
}

// The files of the repo itself (saved or about to be saved), for the word checks.
let repoFiles = [];
try {
  repoFiles = execSync('git ls-files --cached --others --exclude-standard', { cwd: ROOT })
    .toString()
    .split('\n')
    .filter(Boolean)
    .map((f) => path.join(ROOT, f))
    .filter((f) => fs.existsSync(f));
} catch {
  repoFiles = walk(ROOT).filter((f) => !rel(f).startsWith('.git/') && !rel(f).startsWith('site/') && !rel(f).includes('node_modules'));
}
const textLike = (f) => /\.(md|mjs|js|css|html|json|yml|yaml|txt|xml|svg)$/i.test(f) || /(^|[\\/])\.(htaccess|gitignore)$/.test(f);
const scanned = [...repoFiles, ...siteFiles].filter(textLike);

// 5. No em dash anywhere.
{
  const EM = String.fromCharCode(0x2014);
  const found = scanned.filter((f) => read(f).includes(EM)).map(rel);
  check(!found.length, 'No em dash in the repo or the site.', `Em dash found in: ${found.join(', ')}`);
}

// 6. Nothing that looks like a key, a password or a private address.
{
  const patterns = [
    [/\bgh[pousr]_[A-Za-z0-9]{20,}/, 'a GitHub token'],
    [/\bsk-[A-Za-z0-9_-]{20,}/, 'an API key'],
    [/\bAKIA[0-9A-Z]{16}\b/, 'a cloud key'],
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
    [/\b(?:password|passwd|pwd|secret|token|api[_-]?key)\s*[:=]\s*["'][^"'\s]{6,}["']/i, 'a password written into a file'],
    [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b/, 'an email address'],
  ];
  const found = [];
  for (const f of scanned) {
    const t = read(f);
    for (const [re, what] of patterns) if (re.test(t)) found.push(`${rel(f)} (${what})`);
  }
  check(!found.length, 'Nothing that looks like a key, a password or an email address.', `Looks private: ${found.join(', ')}`);
}

// 7. Nothing from another company's server, nothing that tracks, no forms.
{
  const bad = [];
  for (const f of siteFiles.filter((x) => /\.(html|css|js)$/.test(x))) {
    const t = read(f);
    const name = siteUrlOf(f);
    if (/<script[^>]+src="https?:/i.test(t)) bad.push(`${name}: a script from outside`);
    if (/<link[^>]+rel="stylesheet"[^>]+href="https?:/i.test(t)) bad.push(`${name}: a stylesheet from outside`);
    if (/url\(\s*["']?https?:/i.test(t) || /@import\s+["']?(url\()?\s*["']?https?:/i.test(t)) bad.push(`${name}: a file pulled from outside`);
    if (/document\.cookie|googletagmanager|google-analytics|gtag\(|plausible|matomo|hotjar/i.test(t)) bad.push(`${name}: something that tracks`);
    if (/<form[\s>]/i.test(t)) bad.push(`${name}: a form`);
    if (/<iframe[\s>]/i.test(t)) bad.push(`${name}: a frame from elsewhere`);
  }
  check(!bad.length, 'Nothing from another company, nothing that tracks, no forms.', bad.slice(0, 8).join('; '));
}

// 8. The first load stays small: the home page and what it pulls in, under 300 KB
// as it travels. The server sends pages, styles and scripts compressed (gzip;
// checked on the live site by leg 6), so those are counted compressed; the
// fonts are compressed already and are counted as they are. Mended by leg 6
// (docs/steps/06-the-evidence.md): counted raw, the home page grows with
// every station and would fail on words, not on weight.
{
  const homeFile = path.join(SITE, 'index.html');
  let sent = 0;
  let raw = 0;
  const seen = new Set();
  const count = (file, text) => {
    if (seen.has(file)) return; // a font both preloaded and named in the styles travels once
    seen.add(file);
    const buf = fs.readFileSync(file);
    raw += buf.length;
    sent += text ? zlib.gzipSync(buf).length : buf.length;
  };
  if (fs.existsSync(homeFile)) {
    count(homeFile, true);
    const h = read(homeFile);
    const pulled = new Set();
    for (const m of h.matchAll(/<(?:link[^>]+href|script[^>]+src)="(\/[^"]+)"/g)) pulled.add(m[1]);
    for (const u of pulled) {
      const f = pageFor(u);
      if (!f) continue;
      count(f, /\.(css|js|html)$/.test(f));
      if (f.endsWith('.css')) {
        for (const m of read(f).matchAll(/url\(\s*["']?(\/[^"')]+)/g)) {
          const ff = pageFor(m[1]);
          if (ff && /\.woff2$/.test(ff)) count(ff, false);
        }
      }
    }
  }
  const kb = (n) => Math.round(n / 1024);
  check(sent > 0 && sent < 300 * 1024, `The first load is ${kb(sent)} KB as sent (${kb(raw)} KB unpacked), under 300 KB.`, `The first load is ${kb(sent)} KB as sent; it must stay under 300 KB.`);
}

// 9. Content files have their labelled lines.
{
  const bad = stations.filter((s) => !s.meta.title || !s.cards.length).map((s) => s.file);
  check(!bad.length, 'Every content file has a title and at least one card.', `Missing a title or words: ${bad.join(', ')}`);
}

// ---------------------------------------------------------------------------
// THE CHECKS OF LEGS 2 TO 7, written in leg 1, and leg 8's own. Each set switches on when that
// leg's brief exists in docs/steps/ (a file starting 02-, 03- and so on).
// A leg may mend its own checks if the plan is better kept another way, and
// says so in its brief.

const stepsDir = path.join(ROOT, 'docs', 'steps');
const legStarted = (n) =>
  fs.existsSync(stepsDir) && fs.readdirSync(stepsDir).some((f) => f.startsWith(String(n).padStart(2, '0') + '-'));
const home = () => (fs.existsSync(path.join(SITE, 'index.html')) ? read(path.join(SITE, 'index.html')) : '');
const css = () => siteFiles.filter((f) => f.endsWith('.css')).map(read).join('\n');
const filesIn = (dir) =>
  fs.existsSync(path.join(CONTENT, dir)) ? fs.readdirSync(path.join(CONTENT, dir)).filter((f) => f.endsWith('.md') && !f.startsWith('_')) : [];
const textOf = (dir) => filesIn(dir).map((f) => read(path.join(CONTENT, dir, f))).join('\n');
const count = (s, re) => (s.match(re) || []).length;

const LEGS = {
  2: [
    // The thread (docs/PLAN.md, sections 3 and 5)
    () => check(count(home(), /data-station="/g) === stations.length, 'Leg 2: every station sits on the thread on the home page.', 'Leg 2: the home page thread does not hold every station.'),
    () => check(/data-loose-end/.test(home()), 'Leg 2: the thread ends in its loose end.', 'Leg 2: the loose end is missing.'),
    () => check(count(home(), /data-map-dot/g) === stations.length, 'Leg 2: the map has a dot for every station.', 'Leg 2: the map (data-map-dot) does not have one dot per station.'),
    () =>
      check(
        stations.every((s) => home().includes(`data-station-cards="${s.id}"`)),
        'Leg 2: every station can open in place, with its cards in the page (so it reads with scripts off).',
        'Leg 2: some stations have no cards in the home page (data-station-cards).',
      ),
    () => check(/prefers-reduced-motion/.test(css()), 'Leg 2: Less motion is honoured.', 'Leg 2: nothing for Less motion in the styles.'),
    () =>
      check(
        /@font-face/.test(css()) && siteFiles.some((f) => /assets[\\/]fonts[\\/].+\.woff2$/.test(f)),
        "Leg 2: the fonts come from the site itself.",
        "Leg 2: the site's own fonts are missing from /assets/fonts/.",
      ),
  ],
  3: [
    // The journey (docs/PLAN.md, section 4, part 2 and 3; docs/JOURNEY-NOTES.md)
    () => check(filesIn('journey').length >= 4, 'Leg 3: three eras and Why it matters are written.', 'Leg 3: content/journey needs the three eras and Why it matters.'),
    () =>
      check(
        ['LineSwiper', 'Qrious Bee', 'Fly By Words'].every((n) => textOf('journey').includes(n)),
        'Leg 3: each era names its project.',
        'Leg 3: the journey does not name LineSwiper, Qrious Bee and Fly By Words.',
      ),
    () => {
      const consent = /CONSENT IS IN/i.test(fs.existsSync(path.join(ROOT, 'DECISIONS.md')) ? read(path.join(ROOT, 'DECISIONS.md')) : '');
      const why = filesIn('journey').map((f) => parseFile(read(path.join(CONTENT, 'journey', f)))).find((x) => x.meta.kind === 'why');
      check(
        !!why && (consent || why.meta.exhibit === 'pending'),
        'Leg 3: Why it matters keeps its exhibit pending until consent is in.',
        'Leg 3: a journey file with "kind: why" and "exhibit: pending" is needed until DECISIONS.md says consent is in.',
      );
    },
    () =>
      check(
        !/\b(cures?|treatment|replacement for care)\b/i.test(textOf('journey')),
        'Leg 3: no medical claim in the journey.',
        'Leg 3: the journey uses a word that reads as a medical claim.',
      ),
    // The Undertaking (docs/PLAN.md, section 4, 1a), added by leg 3 itself
    // (docs/steps/03-the-undertaking-and-the-journey.md).
    () =>
      check(
        stations[0] && stations[0].section === 'notice' && stations[1] && stations[1].section === 'undertaking',
        'Leg 3: the Undertaking is the second station, straight after the Notice.',
        'Leg 3: the Undertaking must sit straight after the Notice (content/undertaking/).',
      ),
    () => {
      const words = textOf('undertaking');
      const lines = [
        'I will use this to make things that help: a person, a place or the planet.',
        'I will plan before I build, because every session spends power and water somewhere.',
        'I will not make things just because I can.',
        'I will leave this place nicer than I found it.',
        "Let's make this place nicer.",
      ];
      check(lines.every((l) => words.includes(l)), "Leg 3: the Undertaking holds Clive's four approved lines and the motto, word for word.", "Leg 3: the Undertaking's approved words have changed or are missing.");
    },
    () =>
      check(
        /data-undertake[\s>]/.test(home()) && /data-undertaking-plain/.test(home()),
        'Leg 3: the Undertaking has its key, and a plain line for when scripts are off.',
        'Leg 3: the key (data-undertake) or its plain line is missing from the home page.',
      ),
    () => {
      // The pledge (brief 12) sits after the Undertaking but is for anyone, so it is never beyond.
      const at = stations.findIndex((s) => s.section === 'undertaking');
      const beyond = stations.filter((s, i) => i > at && s.section !== 'pledge').length;
      check(
        count(home(), /data-condition-line/g) === beyond && count(home(), /data-beyond/g) === beyond * 2,
        'Leg 3: every station beyond the Undertaking (and its dot on the map) can show the one condition.',
        'Leg 3: some stations beyond the Undertaking have no condition line or data-beyond mark.',
      );
    },
  ],
  4: [
    // The eight procedures (docs/PLAN.md, section 4, part 4)
    () => check(filesIn('procedures').length === 8, 'Leg 4: the eight procedures are written.', `Leg 4: content/procedures has ${filesIn('procedures').length} files, not 8.`),
    () => {
      const bad = filesIn('procedures').filter((f) => {
        const t = read(path.join(CONTENT, 'procedures', f));
        return !/you should see/i.test(t) || !/^\s*1[.)]\s/m.test(t);
      });
      check(!bad.length, 'Leg 4: every procedure has numbered steps and "you should see".', `Leg 4: missing numbered steps or "you should see": ${bad.join(', ')}`);
    },
    // Added by leg 4 itself (docs/steps/04-the-procedures.md).
    () => {
      const procs = stations.filter((s) => s.section === 'procedures');
      const bad = procs.filter((s) => !s.cards.length || !/^Watch for\b/i.test(s.cards[s.cards.length - 1].heading || '') || s.meta.exhibit);
      check(!bad.length, 'Leg 4: every procedure ends with a Watch for card.', `Leg 4: the last card is not "Watch for" (or a top-line exhibit follows it) in: ${bad.map((s) => s.file).join(', ')}`);
    },
    () => {
      const named = [...textOf('procedures').matchAll(/^\s*!\[[^\]]*\]\(([^)\s"]+)/gm)].map((m) => m[1]).filter((n) => !/^(https?:)?\//.test(n));
      const missing = named.filter((n) => !fs.existsSync(path.join(CONTENT, 'exhibits', n)));
      check(!missing.length, `Leg 4: every picture a procedure shows is in content/exhibits (${named.length}).`, `Leg 4: pictures not in content/exhibits: ${missing.join(', ')}`);
    },
  ],
  5: [
    // The forms (docs/PLAN.md, section 4, part 5)
    () => {
      const need = ['CLAUDE.md', 'STATUS.md', 'DECISIONS.md', 'IDEAS.md', 'RELAY.md', 'BRIEF.md', 'REPORT.md'];
      const missing = need.filter((f) => !fs.existsSync(path.join(ROOT, 'kit', f)));
      check(!missing.length, 'Leg 5: every blank form is in kit/.', `Leg 5: kit/ is missing ${missing.join(', ')}`);
    },
    () => check(!!pageFor('/downloads/qrious-coding-kit.zip'), 'Leg 5: the kit downloads in one go.', 'Leg 5: /downloads/qrious-coding-kit.zip is not built.'),
    () => check(filesIn('forms').length >= 1, 'Leg 5: the Forms station is written.', 'Leg 5: content/forms is empty.'),
    // Added by leg 5 itself (docs/steps/05-the-forms.md).
    () => {
      const bad = ['CLAUDE.md', 'BRIEF.md'].filter((f) => {
        const p = path.join(ROOT, 'kit', f);
        return !fs.existsSync(p) || !read(p).replace(/^﻿/, '').startsWith('WHO DOES THIS HELP?');
      });
      check(!bad.length, 'Leg 5: the blank rules file and the blank brief begin with WHO DOES THIS HELP?', `Leg 5: not beginning with WHO DOES THIS HELP?: ${bad.join(', ')}`);
    },
    () => {
      const zipFile = path.join(SITE, 'downloads', 'qrious-coding-kit.zip');
      let files = [];
      try {
        files = readZip(fs.readFileSync(zipFile));
      } catch {}
      const kit = fs.existsSync(path.join(ROOT, 'kit')) ? fs.readdirSync(path.join(ROOT, 'kit')) : [];
      const names = files.map((f) => f.name.replace(/^qrious-coding-kit\//, ''));
      const ok =
        files.length &&
        files.every((f) => f.ok && f.name.startsWith('qrious-coding-kit/')) &&
        /UNDERTAKING/.test(names[0]) &&
        kit.every((f) => names.includes(f) && files[names.indexOf(f)].data.equals(fs.readFileSync(path.join(ROOT, 'kit', f))));
      check(ok, `Leg 5: the zip opens, the undertaking first, with every form in kit/ (${files.length} files).`, 'Leg 5: the zip does not open whole, or the undertaking is not its first file, or a form is missing from it.');
    },
    () => {
      const bad = stations
        .filter((s) => s.section === 'forms')
        .filter((s) => !s.cards.length || !/^Watch for\b/i.test(s.cards[s.cards.length - 1].heading || '') || !/<ol>/.test(s.cards.map((c) => c.html).join('')) || !/you should see/i.test(s.cards.map((c) => c.html).join('')));
      check(!bad.length, 'Leg 5: the Forms have numbered steps, "you should see" and a Watch for card last.', `Leg 5: steps, "you should see" or the last Watch for card missing in: ${bad.map((s) => s.file).join(', ')}`);
    },
  ],
  6: [
    // The evidence (docs/PLAN.md, section 4, part 6)
    () => check(filesIn('evidence').length >= 4, 'Leg 6: the evidence is filed.', 'Leg 6: content/evidence needs at least four pieces.'),
    () =>
      check(
        /WordPress/.test(textOf('evidence')) && /Fly By Words/.test(textOf('evidence')) && /cost/i.test(textOf('evidence')),
        'Leg 6: the evidence covers Fly By Words, the costs and WordPress.',
        'Leg 6: the evidence must cover Fly By Words, what it costs and the cards on WordPress.',
      ),
    // Added by leg 6 itself (docs/steps/06-the-evidence.md).
    () => {
      const clock = stations.find((s) => s.meta.kind === 'clock');
      const html = clock ? clock.cards.map((c) => c.html).join('') : '';
      const missing = stations.filter((s) => s.section === 'journal' && !html.includes(`href="${s.url}"`)).map((s) => s.file);
      check(!!clock && !missing.length, 'Leg 6: By the clock lists every journal entry, by its own time.', clock ? `Leg 6: By the clock is missing: ${missing.join(', ')}` : 'Leg 6: no station with "kind: clock".');
    },
    () => {
      const made = stations.find((s) => s.section === 'evidence' && /made the same way/i.test(s.title));
      const names = ['Spam Radio', 'LineSwiper', 'Qrious Bee', 'Fly By Words', 'Qrious Therapy', 'RenTherapy'];
      const bad = names.filter((n) => {
        const card = made && made.cards.find((c) => c.heading === n);
        return !card || !/<a href="https:\/\//.test(card.html) || !/Who it helps/.test(card.html);
      });
      check(!!made && !bad.length, 'Leg 6: Made the same way has a card for each of the six, with a link and who it helps (or pending).', `Leg 6: Made the same way lacks a card, a link or "Who it helps" for: ${made ? bad.join(', ') : 'all six'}`);
    },
    () => {
      const named = [...textOf('evidence').matchAll(/^\s*!\[[^\]]*\]\(([^)\s"]+)/gm)].map((m) => m[1]).filter((n) => !/^(https?:)?\//.test(n));
      const missing = named.filter((n) => !fs.existsSync(path.join(CONTENT, 'exhibits', n)));
      check(!missing.length, `Leg 6: every picture the Evidence shows is in content/exhibits (${named.length}).`, `Leg 6: pictures not in content/exhibits: ${missing.join(', ')}`);
    },
    () => {
      const bad = filesIn('evidence').filter((f) => {
        const t = read(path.join(CONTENT, 'evidence', f));
        return /^> /m.test(t) && /Fly By Words/.test(t) && !(/copied/i.test(t) && /\d{1,2} December 2026|\d{4}-\d{2}-\d{2}/.test(t));
      });
      check(!bad.length, 'Leg 6: every piece copied from Fly By Words says so, with its date.', `Leg 6: quoted pieces not named as a copy with a date in: ${bad.join(', ')}`);
    },
  ],
  7: [
    // The journal, contributions and the new marks (docs/PLAN.md, section 4, parts 7 and 8)
    () => {
      const bad = filesIn('journal').filter((f) => !/github\.com\/thistwistedyouth\/qrious-coding\//.test(read(path.join(CONTENT, 'journal', f))));
      check(!bad.length, 'Leg 7: every journal entry gives the address of its change on GitHub.', `Leg 7: no GitHub address in: ${bad.join(', ')}`);
    },
    () => {
      const procedurePages = stations.filter((s) => s.section === 'procedures').map((s) => pageFor(s.url)).filter(Boolean);
      check(
        /data-contributions/.test(home()) && procedurePages.every((f) => /data-contributions/.test(read(f))),
        'Leg 7: the contributions line is at the end of the thread and the foot of each procedure.',
        'Leg 7: data-contributions is missing from the home page or a procedure page.',
      );
    },
    () =>
      check(
        htmlFiles.every((f) => /property="og:title"/.test(read(f)) && /property="og:description"/.test(read(f))),
        'Leg 7: every page shows a title and a line when its link is pasted into a message.',
        'Leg 7: some pages have no og:title or og:description.',
      ),
    () =>
      check(
        /this device/i.test(home()),
        'Leg 7: the site says the one thing it keeps is on the visitor\'s own device.',
        'Leg 7: the home page must say what is kept on this device.',
      ),
    // Added by leg 7 (docs/steps/07-*.md): while the link is pending nothing
    // links to a contributions address, and the line points to Made the same way.
    () => {
      const site = parseFile(read(path.join(CONTENT, 'site.md'))).meta;
      const pending = !/^https:\/\//.test(site.contributions || '');
      const blocks = htmlFiles.flatMap((f) => [...read(f).matchAll(/<aside class="contributions"[\s\S]*?<\/aside>/g)].map((m) => m[0]));
      const bad = blocks.filter((b) => !/href="\/evidence\/[^"]*made-the-same-way\/"/.test(b) || (pending ? /class="contribute"/.test(b) || !/link pending/.test(b) : !b.includes(`href="${site.contributions}"`)));
      check(
        blocks.length > 0 && !bad.length,
        `Leg 7: the contributions line ${pending ? 'reads as pending, with no link,' : 'links to the address in content/site.md'} and points to Made the same way (${blocks.length} places).`,
        `Leg 7: a contributions line ${pending ? 'links somewhere while pending' : 'has the wrong address'}, or does not point to Made the same way (${bad.length} of ${blocks.length}).`,
      );
    },
  ],
  8: [
    // The walk (docs/steps/08-the-walk-and-the-stop.md): what the walk found,
    // kept from coming back, and the rules every page keeps for everyone.
    () => {
      const bare = css().split('\n').filter((l) => /(^|[\s,}])\.station(::?[a-z-]+(\([^)]*\))?)*\s*[,{]/.test(l));
      check(!bare.length, 'Leg 8: the one-screen style of a station is found by [data-station], so no station page or part page takes it.', `Leg 8: a style is found by the bare class .station, which a station's own page also carries: ${bare.slice(0, 3).join(' / ')}`);
    },
    () => {
      const bad = htmlFiles.filter((f) => !/<a class="skip" href="#main">/.test(read(f)) || !/<main id="main">/.test(read(f))).map(siteUrlOf);
      check(!bad.length, 'Leg 8: every page has "Skip to the words" for the keyboard.', `Leg 8: no skip link or no main in: ${bad.slice(0, 6).join(', ')}`);
    },
    () => {
      const bad = [];
      for (const f of htmlFiles) {
        const h = read(f);
        for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]+"/.test(m[0])) bad.push(siteUrlOf(f));
        for (const m of h.matchAll(/<button\b[^>]*>/g)) if (!/type="button"/.test(m[0])) bad.push(siteUrlOf(f) + ' (a button)');
        if (/<(video|audio)[^>]*autoplay|<marquee|<blink/i.test(h)) bad.push(siteUrlOf(f) + ' (something that plays or flashes by itself)');
      }
      check(!bad.length, 'Leg 8: every picture says what it shows, every button is a plain button, nothing plays or flashes by itself.', `Leg 8: ${[...new Set(bad)].slice(0, 6).join(', ')}`);
    },
    () => {
      const styles = css();
      const still = (styles.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}/) || [''])[0];
      check(
        /animation: none !important/.test(still) && /transition: none !important/.test(still) && /scroll-behavior: auto/.test(still),
        'Leg 8: Less motion stops every animation, every glide and every smooth scroll.',
        'Leg 8: the Less motion block must stop animations, transitions and smooth scrolling.',
      );
    },
    () => {
      const rows = (home().match(/<div class="station-cards"[^>]*>/g) || []);
      check(
        rows.length === stations.length && rows.every((r) => /tabindex="0"/.test(r) && /aria-label="[^"]+"/.test(r)),
        'Leg 8: every station\'s cards can be reached by Tab and are named for a screen reader.',
        'Leg 8: a row of cards has no tabindex="0" or no name.',
      );
    },
    () => {
      const h = fs.existsSync(path.join(SITE, '.htaccess')) ? read(path.join(SITE, '.htaccess')) : '';
      check(
        /<IfModule mod_expires\.c>/.test(h) && /ExpiresByType text\/html "access plus 0 seconds"/.test(h) && /\?v=/.test(home()),
        'Leg 8: pages are asked for fresh after every push; styles, script and fonts are kept.',
        'Leg 8: .htaccess must keep pages fresh (inside IfModule), and the styles must carry the build\'s number.',
      );
    },
  ],
  // Brief 10 (docs/steps/10-the-guide-and-the-opening.md): the opening on the
  // home page, and the Guide on its own page.
  10: [
    () => {
      const h = home();
      const at = h.indexOf('data-opening');
      check(
        at > 0 && at < h.indexOf('class="notice"') && /<p class="way-on"><a href="#notice">/.test(h) && count(h.slice(at, h.indexOf('class="notice"')), /<section class="sheet">/g) >= 3,
        'Brief 10: the home page opens with what the site is and what you get, then one way on to the Notice.',
        'Brief 10: the opening is missing from the home page, is not above the Notice, has fewer than three sheets or no way on to the Notice.',
      );
    },
    () => {
      const f = pageFor('/guide/the-guide/');
      const g = f ? read(f) : '';
      const plainPart = (g.match(/data-guide-plain>[\s\S]*?<\/ol>/) || [''])[0];
      check(
        /data-guide-root/.test(g) && count(g, /data-sheet="/g) === 7 && count(plainPart, /<li><strong>/g) === 7 && /data-undertaking-key/.test(g) && /\/assets\/guide\.js/.test(g),
        'Brief 10: the Guide has its door, seven sheets, and the seven questions as a plain sheet with scripts off.',
        'Brief 10: the Guide page lacks its door, its seven sheets or the plain sheet of seven questions.',
      );
    },
    () => {
      const f = pageFor('/assets/guide.js');
      const js = f ? read(f) : '';
      check(
        !!js && !/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|\.submit\(/.test(js) && /'qc-guide'/.test(js) && /removeItem\(KEY\)/.test(js),
        'Brief 10: the Guide sends nothing anywhere; its answers are kept on the device under one name and can be forgotten.',
        'Brief 10: the Guide\'s script must send nothing, keep its answers under qc-guide only, and be able to forget them.',
      );
    },
    () => check(!/guide\.(js|css)/.test(home()), 'Brief 10: the home page does not carry the Guide\'s script or styles.', 'Brief 10: the home page loads the Guide\'s files; they belong to the Guide\'s page only.'),
  ],
  // Brief 12 (docs/steps/12-the-pledge.md): the pledge, Code for humanity.
  12: [
    () => {
      const i = stations.findIndex((s) => s.section === 'pledge');
      const li = (home().match(/<li class="station[^"]*" id="station-pledge-[^"]*"[^>]*>/) || [''])[0];
      check(
        i === 2 && stations[1].section === 'undertaking' && !!li && !/data-beyond/.test(li),
        'Brief 12: the pledge sits straight after the Undertaking and is never dimmed by its condition.',
        'Brief 12: the pledge is not the third station, or it carries data-beyond.',
      );
    },
    () => {
      const words = textOf('pledge');
      const names = ['People first.', 'Solutions, not cages.', 'Honest by design.', 'Keep the least.', 'Safe for the vulnerable.', 'Open to everyone.', 'Light on the planet.', 'Humans decide.', 'Share what I learn.', 'Own my mistakes.', 'Look after myself.'];
      check(
        names.every((n) => words.includes(n)) && /Want to try with me\?/.test(words) && /Fly By Words/.test(words),
        'Brief 12: the pledge holds its eleven lines, the invitation and the worked example.',
        'Brief 12: a line of the pledge, the invitation or the Fly By Words example is missing.',
      );
    },
    () => {
      const f = pageFor('/pledge/code-for-humanity/');
      const p = f ? read(f) : '';
      check(
        /data-pledge-take/.test(p) && /\/assets\/pledge\.js/.test(p) && /download="code-for-humanity-badge\.svg"/.test(p) && !!pageFor('/assets/pledge-badge.svg') && !/pledge\.js/.test(home()),
        "Brief 12: the pledge's own page has the badge to download, the lines to copy and Share; its script is on that page only.",
        'Brief 12: the take part box, the badge or pledge.js is missing, or pledge.js is on the home page.',
      );
    },
    () => {
      const f = pageFor('/assets/pledge.js');
      const js = f ? read(f) : '';
      check(
        !!js && !/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|\.submit\(|localStorage|sessionStorage/.test(js),
        'Brief 12: taking the pledge keeps nothing and sends nothing; there is no list of names.',
        'Brief 12: pledge.js must not send or keep anything.',
      );
    },
    () => {
      const ok = ['opening.md', 'undertaking/the-undertaking.md'].every((f) => read(path.join(CONTENT, f)).includes('/pledge/code-for-humanity/'));
      check(ok, 'Brief 12: the opening and the Undertaking point to the pledge.', 'Brief 12: the opening or the Undertaking has no link to /pledge/code-for-humanity/.');
    },
  ],
};

for (const [leg, checks] of Object.entries(LEGS)) {
  if (legStarted(Number(leg))) for (const c of checks) c();
}

report();

function report() {
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.msg}`);
  const failed = results.filter((r) => !r.ok).length;
  console.log(failed ? `\nThe quick round FAILED: ${failed} to mend.` : `\nThe quick round passed: ${results.length} checks.`);
  process.exit(failed ? 1 : 0);
}
