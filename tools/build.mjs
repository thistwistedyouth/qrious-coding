// The build: turns content/ into the finished site in site/.
// Run it with: node tools/build.mjs
// The names it uses are in docs/PLAN.md, section 13.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ROOT, CONTENT, SITE, SECTIONS, loadContent, parseFile, splitCards, renderCard, escapeHtml, inline, longDate } from './lib.mjs';
import { loadSheets, guideHtml } from './guide.mjs';
import { makeZip } from './zip.mjs';

const REPO = 'https://github.com/thistwistedyouth/qrious-coding';

function commitId() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync('git rev-parse HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'unknown';
  }
}

function write(rel, text) {
  const file = path.join(SITE, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}

function exhibitHtml(meta) {
  const value = meta.exhibit;
  if (!value) return '';
  const caption = meta['exhibit-caption'] ? `<figcaption>${inline(meta['exhibit-caption'])}</figcaption>` : '';
  if (value === 'pending') {
    return `<figure class="exhibit exhibit-pending" data-exhibit="pending"><p class="stamp">Exhibit pending</p>${caption}</figure>`;
  }
  if (/^https?:\/\//.test(value)) {
    return `<figure class="exhibit" data-exhibit="link"><p><a href="${escapeHtml(value)}" rel="noopener">See the exhibit</a></p>${caption}</figure>`;
  }
  const alt = escapeHtml(meta['exhibit-alt'] || '');
  return `<figure class="exhibit" data-exhibit="picture"><img src="/exhibits/${escapeHtml(value)}" alt="${alt}" loading="lazy">${caption}</figure>`;
}

// The Undertaking's key (docs/PLAN.md, section 4, 1a; docs/steps/03-*.md).
// With scripts off only the plain line shows: the condition, and that
// everything can be read. The script shows the key, or the stamp once pressed.
function undertakingKeyHtml() {
  return `<div class="undertaking-key" data-undertaking-key>
<p class="key-plain" data-undertaking-plain>This is the condition of use. Everything on this site can be read.</p>
<button type="button" class="undertake" data-undertake hidden>I undertake this</button>
<p class="stamp undertaking-stamp" data-undertaking-stamp hidden>Undertaken <time></time></p>
<button type="button" class="forget" data-undertaking-forget hidden>Forget it on this device</button>
</div>`;
}

// The pledge's take part box (brief 12), on its own page under its cards: the
// badge, the line and the badge's code to copy, and Share. The words show with
// scripts off; the keys appear only when assets/pledge.js runs. Nothing is kept
// and nothing is sent: there is no list of names.
function pledgeTakeHtml(site, s) {
  const address = `${(site.address || 'https://qriouscoding.com').replace(/\/$/, '')}${s.url}`;
  const line = `Trying to code for humanity: ${address}`;
  const md = `[![Trying to code for humanity](code-for-humanity-badge.svg)](${address})`;
  const html = `<a href="${address}"><img src="code-for-humanity-badge.svg" alt="Trying to code for humanity" width="240" height="40"></a>`;
  const copy = (id, words) => `<pre><code id="${id}">${escapeHtml(words)}</code></pre>
<button type="button" class="pledge-key" data-pledge-copy="${id}" hidden>Copy</button>`;
  return `<aside class="pledge-take" data-pledge-take aria-labelledby="pledge-take-title">
<h2 id="pledge-take-title">Say so on your own project</h2>
<p><img src="/assets/pledge-badge.svg" alt="A small dark badge with gold words: Trying to code for humanity" width="240" height="40"></p>
<p><a href="/assets/pledge-badge.svg" download="code-for-humanity-badge.svg">Download the badge</a>, and keep it beside your project's files, so nothing calls back to this site.</p>
<h3>A line for a read-me or the foot of a page</h3>
${copy('pledge-line', line)}
<h3>The badge, in a read-me on GitHub</h3>
${copy('pledge-md', md)}
<h3>The badge, on a web page</h3>
${copy('pledge-html', html)}
<p><button type="button" class="pledge-key" data-pledge-share data-address="${escapeHtml(address)}" data-words="Solutions, not cages. I'm trying to code for humanity. Want to try with me? #CodeForHumanity" hidden>Share the pledge</button></p>
<p class="pledge-said" data-pledge-said aria-live="polite"></p>
</aside>`;
}

// The line a search engine or a pasted link shows: plain words, cut at a word.
function plainLine(html, max = 155) {
  const text = String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '...';
}

// A date, with its time when the file gives one: "4 December 2026, 14:14".
function whenOf(meta) {
  return meta.date ? `${longDate(meta.date)}${meta.time ? `, ${escapeHtml(meta.time)}` : ''}` : '';
}

// CONTRIBUTIONS (leg 7, docs/PLAN.md, section 4, part 8): one quiet line and one
// button. Until content/site.md gives an address, the button is a stamp that
// says the link is pending, and nothing links anywhere. Beside it, a pointer to
// Made the same way.
function contributionsHtml(site, made) {
  const link = /^https:\/\//.test(site.contributions || '') ? site.contributions : '';
  const button = link
    ? `<a class="contribute" href="${escapeHtml(link)}" rel="noopener">Contribute</a>`
    : '<span class="stamp contribute-pending">Contributions: link pending</span>';
  const pointer = made ? `<a class="made-pointer" href="${made.url}">See what else was made the same way</a>` : '';
  return `<aside class="contributions" data-contributions aria-label="Contributions">
<p class="contributions-line">${inline(site['contributions-line'] || 'The method is free. Contributions are voluntary.')}</p>
<div class="contribute-row">${button}${pointer}</div>
</aside>`;
}

function cardsHtml(station, level = 2) {
  return station.cards
    .map(
      (card, n) =>
        `<section class="card sheet${/^Watch for\b/i.test(card.heading || '') ? ' sheet-watch' : ''}" data-card="${n + 1}">${card.heading ? `<h${level}>${inline(card.heading)}</h${level}>` : ''}${card.html}</section>`,
    )
    .join('\n');
}

// The world behind the words (docs/PLAN.md, section 3). Drawn by the page
// itself, hidden from screen readers, still when the device asks for Less motion.
const FRAGMENTS = ['<div class="hero">', "add_action( 'init',", '});', '.button { color:', '<?php', 'function () {', '// paste below this line', '</section>', 'margin: 0 auto;', '$(document).ready('];
const TREE = ['your-project/', '  CLAUDE.md', '  STATUS.md', '  DECISIONS.md', '  IDEAS.md', '  docs/', '    PLAN.md', '    steps/', '  content/', '  tools/'];

function worldHtml(world) {
  const frags = FRAGMENTS.map((f, i) => `<span style="--i:${i}">${escapeHtml(f)}</span>`).join('');
  const tree = TREE.map((line, i) => `<span style="--i:${i}">${escapeHtml(line)}</span>`).join('\n');
  return `<div class="world" data-world="${world}" aria-hidden="true"><div class="w-frags">${frags}</div><pre class="w-tree">${tree}</pre><div class="w-relay"><span></span></div></div>`;
}

// The styles and the script are linked with the build's number (?v=...), so a
// browser that kept an old copy fetches the new one after every push
// (docs/GOTCHAS.md, "New page, old styles").
function page({ title, description, url, bodyClass, main, site, build, world, after = '', script = false, head = '' }) {
  const name = site.title || 'Qrious Coding';
  const fullTitle = title === name ? name : `${title} | ${name}`;
  const address = (site.address || 'https://qriouscoding.com').replace(/\/$/, '');
  const line = description || site.description || '';
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(fullTitle)}</title>
<meta name="description" content="${escapeHtml(line)}">
<link rel="canonical" href="${address}${url}">
<meta property="og:site_name" content="${escapeHtml(name)}">
<meta property="og:title" content="${escapeHtml(title === name ? `${name}: ${site.line || ''}`.replace(/: $/, '') : title)}">
<meta property="og:description" content="${escapeHtml(line)}">
<meta property="og:url" content="${address}${url}">
<meta property="og:type" content="${url === '/' ? 'website' : 'article'}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary">
<meta name="build" content="${build}">
<meta name="theme-color" content="#0e1117">
<link rel="stylesheet" href="/assets/site.css?v=${String(build).slice(0, 7)}">
<link rel="preload" href="/assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/atkinson-hyperlegible-400.woff2" as="font" type="font/woff2" crossorigin>${script ? `\n<script src="/assets/site.js?v=${String(build).slice(0, 7)}" defer></script>` : ''}${head}
</head>
<body class="${bodyClass}">
${world ? worldHtml(world) + '\n' : ''}<a class="skip" href="#main">Skip to the words</a>
<header class="masthead">
<a class="brand" href="/"><span class="brand-name">${escapeHtml(name)}</span><span class="brand-line">${escapeHtml(site.line || '')}</span></a>
<a class="index-link" href="/index/" data-index-link>Index</a>
</header>
<main id="main">
${main}
</main>
${after}<footer class="foot">
<p>${inline(site.from || '')}</p>
<p>${inline(site.privacy || '')}</p>
<p><a href="${REPO}" rel="noopener">How this site is made, every step of it, on GitHub</a></p>
</footer>
</body>
</html>
`;
}

export function build() {
  const { site, stations } = loadContent();
  const build = commitId();
  const lastDate = stations.map((s) => s.meta.date || '').filter(Boolean).sort().pop() || '';

  fs.rmSync(SITE, { recursive: true, force: true });
  fs.mkdirSync(SITE, { recursive: true });
  copyDir(path.join(ROOT, 'assets'), path.join(SITE, 'assets'));
  copyDir(path.join(CONTENT, 'exhibits'), path.join(SITE, 'exhibits'));

  // The kit (leg 5, docs/steps/05-the-forms.md): each blank form readable at
  // /kit/<file>, and all of them in one zip, the undertaking first.
  const kitDir = path.join(ROOT, 'kit');
  if (fs.existsSync(kitDir)) {
    copyDir(kitDir, path.join(SITE, 'kit'));
    const kitFiles = fs.readdirSync(kitDir).filter((f) => fs.statSync(path.join(kitDir, f)).isFile()).sort();
    const zip = makeZip(kitFiles.map((f) => ({ name: `qrious-coding-kit/${f}`, data: fs.readFileSync(path.join(kitDir, f)) })));
    fs.mkdirSync(path.join(SITE, 'downloads'), { recursive: true });
    fs.writeFileSync(path.join(SITE, 'downloads', 'qrious-coding-kit.zip'), zip);
  }

  const pages = [];
  const add = (rel, html, url) => {
    write(rel, html);
    pages.push(url);
  };

  // The thread (docs/PLAN.md, section 3; docs/steps/02b-stations-you-flick.md):
  // each station fills the screen with its cards already showing. Flick down and
  // the page snaps to the next station whole; swipe sideways through its cards.
  // All of it is the browser's own scroll snap, so it works with scripts off.
  // The stations beyond the Undertaking show one line while it is not made
  // (the script shows it; with scripts off nothing is dimmed).
  const undertaking = stations.find((s) => s.section === 'undertaking');
  const made = stations.find((s) => s.section === 'evidence' && /made-the-same-way/.test(s.slug));
  const undertakingAt = undertaking ? stations.indexOf(undertaking) : -1;
  // The pledge (brief 12) is for anyone who codes, so the method's condition
  // never dims it, though it sits on the thread after the Undertaking.
  const isBeyond = (s, i) => undertakingAt >= 0 && i > undertakingAt && s.section !== 'pledge';
  const stationHtml = (s, i) => {
    const beyond = isBeyond(s, i);
    const condition = beyond
      ? `<p class="condition-line" data-condition-line hidden><a href="#station-${undertaking.id}">The method is free on one condition</a></p>`
      : '';
    const key = s.section === 'undertaking' ? `\n${undertakingKeyHtml()}` : '';
    const n = s.cards.length + (s.meta.exhibit ? 1 : 0);
    const exhibit = s.meta.exhibit ? `\n<section class="card sheet sheet-exhibit" data-card="${n}">${exhibitHtml(s.meta)}</section>` : '';
    const line = s.meta.date ? `<p class="station-line">${whenOf(s.meta)}</p>` : '';
    const next = stations[i + 1];
    const wayOn = next
      ? `<a class="next-cue" href="#station-${next.id}"><span class="filing">Next</span> <span class="next-title">${inline(next.title)}</span></a>`
      : `<a class="next-cue" href="#loose-end"><span class="filing">Next</span> <span class="next-title">The loose end</span></a>`;
    const pips = n > 1 ? `<span class="pips" aria-hidden="true">${'<span></span>'.repeat(n)}</span>` : '';
    const aside = s.meta.kind === 'aside';
    return `<li class="station${aside ? ' is-aside' : ''}" id="station-${s.id}" data-station="${s.id}" data-section="${s.section}" data-world="${s.world}"${beyond ? ' data-beyond' : ''}>
<section class="knot" aria-labelledby="title-${s.id}">
<header class="knot-head"><span class="knot-dot" aria-hidden="true"></span><p class="filing"><span class="part-name">${escapeHtml(s.sectionTitle)}</span> <span>${escapeHtml(s.filing)}</span>${aside ? '<span class="aside-mark">An aside</span>' : ''}<span class="new-mark" data-new-mark hidden>New since your last visit</span></p><h3 class="station-title" id="title-${s.id}">${inline(s.title)}</h3>${line}${condition}</header>
<div class="station-cards" data-station-cards="${s.id}" tabindex="0" role="group" aria-label="${escapeHtml(s.title)}: ${n} ${n === 1 ? 'card' : 'cards'}${n > 1 ? ', swipe sideways' : ''}">
${cardsHtml(s, 4)}${exhibit}
</div>
<div class="card-controls">
<button type="button" class="step" data-step="-1" hidden>Back</button>
<div class="card-meter">${pips}<p class="card-count" aria-live="polite">${n === 1 ? 'One card' : `${n} cards, swipe sideways`}</p></div>
<button type="button" class="step" data-step="1" hidden>On</button>
</div>${key}
<p class="station-links">${wayOn}<a class="own-page" href="${s.url}">Its own page</a></p>
</section>
</li>`;
  };
  const threadItems = stations.map(stationHtml);
  const threadList = `<div class="thread-way">
<ol class="thread" data-thread>
${threadItems.join('\n')}
<li class="loose-end" id="loose-end" data-loose-end><svg class="loose-thread" viewBox="0 0 40 110" aria-hidden="true" focusable="false"><path d="M20 0 C 20 26, 9 44, 21 66 S 31 94, 15 110"/></svg><span class="filing">Still being made longer</span> <span>Last made longer on <time datetime="${lastDate}">${longDate(lastDate)}</time>.</span>
${contributionsHtml(site, made)}
<p class="kept" data-kept hidden><span data-kept-words>This device remembers which stations it has shown you, so it can mark what is new next time. Nothing is sent anywhere.</span> <button type="button" class="forget" data-forget-seen>Forget it on this device</button></p></li>
</ol>
<span class="relay-light" aria-hidden="true"></span>
</div>`;

  // The map: the thread in miniature at the edge of the screen.
  const map = `<nav class="map" data-map aria-label="Map of the thread">
<ol>
${stations.map((s, i) => `<li><a data-map-dot href="#station-${s.id}"${isBeyond(s, i) ? ' data-beyond' : ''}><span class="map-label">${inline(s.title)}</span></a></li>`).join('\n')}
</ol>
</nav>
`;

  // THE OPENING (brief 10, docs/PLAN.md, section 4, part 12): the first screen,
  // above the Notice. What the site is and what a person gets from it, in plain
  // words, from content/opening.md: the headline, one line, a sheet for each
  // card, and one way on, to the Notice.
  const openingFile = path.join(CONTENT, 'opening.md');
  const opening = fs.existsSync(openingFile) ? parseFile(fs.readFileSync(openingFile, 'utf8')) : null;
  const openingCards = opening ? splitCards(opening.body).map(renderCard).filter((c) => c.heading) : [];
  const openingHtml = opening && opening.meta.title
    ? `<section class="opening" data-opening aria-labelledby="opening-title">
<p class="filing">${escapeHtml(site.department || 'Department of Qrious Threads')}</p>
<h1 id="opening-title">${inline(opening.meta.title)}</h1>
<p class="opening-line">${inline(opening.meta.line || '')}</p>
<div class="opening-cards" tabindex="0" role="group" aria-label="What this site is: ${openingCards.length} sheets, swipe sideways on a phone">
${openingCards.map((c) => `<section class="sheet"><h2>${inline(c.heading)}</h2>${c.html}</section>`).join('\n')}
</div>
<p class="way-on"><a href="#notice">${escapeHtml(opening.meta['way-on'] || 'Read the Notice')}</a></p>
</section>
`
    : '';
  const nh = openingHtml ? 'h2' : 'h1';

  // Home: the opening, then the Notice, then the thread.
  const notice = stations.find((s) => s.section === 'notice');
  const filed = notice && notice.meta.date ? ` <span>Filed ${longDate(notice.meta.date)}</span>` : '';
  const home = `${openingHtml}<article class="notice" id="notice" aria-labelledby="notice-title">
<div class="notice-sheet">
<p class="letterhead"><span>${escapeHtml(site.department || 'Department of Qrious Threads')}</span><span>${escapeHtml(site.office || 'Office of Working Methods')}</span></p>
<p class="filing">${escapeHtml(notice ? notice.filing : '')}${filed}</p>
<div class="notice-title"><${nh} id="notice-title" class="notice-h">${notice ? inline(notice.title) : 'Notice'}</${nh}><p class="stamp notice-stamp"><span>Free,</span> <span>on one condition</span></p></div>
<div class="notice-body">${notice ? cardsHtml(notice, openingHtml ? 3 : 2) : ''}</div>
</div>
<p class="way-on"><a href="${undertaking ? `#station-${undertaking.id}` : '#thread'}">${escapeHtml(site['way-on'] || 'Follow the thread')}</a></p>
</article>
<section id="thread" class="thread-section" aria-labelledby="thread-title">
<div class="thread-intro">
<h2 id="thread-title">The thread</h2>
<p class="lede">${inline(site['thread-intro'] || '')}</p>
<p class="flick-hint" aria-hidden="true">Flick down for each station. Swipe sideways through its cards.</p>
<p class="new-since" data-new-since hidden></p>
</div>
${threadList}
</section>`;
  add(
    'index.html',
    page({ title: site.title || 'Qrious Coding', url: '/', bodyClass: 'home', main: home, site, build, world: notice ? notice.world : 'pasting', after: map, script: true }),
    '/',
  );

  // The Guide's sheets (brief 10): on the Guide's own page, under its cards.
  const sheets = loadSheets();
  const v = String(build).slice(0, 7);
  const guideTool = undertaking && sheets.length === 7
    ? guideHtml({ sheets, pledge: undertaking.cards[0] ? undertaking.cards[0].html : '', key: undertakingKeyHtml() })
    : '';
  const guideHead = `\n<link rel="stylesheet" href="/assets/guide.css?v=${v}">\n<script src="/assets/guide.js?v=${v}" defer></script>`;
  const pledgeHead = `\n<script src="/assets/pledge.js?v=${v}" defer></script>`;

  // A plain page for every station.
  stations.forEach((s, n) => {
    const prev = stations[n - 1];
    const next = stations[n + 1];
    const along = `<nav class="along" aria-label="Along the thread">
${prev ? `<a rel="prev" href="${prev.url}"><span class="filing">Back</span> ${inline(prev.title)}</a>` : '<a rel="prev" href="/"><span class="filing">Back</span> The start of the thread</a>'}
${next ? `<a rel="next" href="${next.url}"><span class="filing">On</span> ${inline(next.title)}</a>` : `<a rel="next" href="/#thread"><span class="filing">On</span> The loose end</a>`}
</nav>`;
    const details = [s.meta.date ? `<time datetime="${s.meta.date}${s.meta.time ? `T${escapeHtml(s.meta.time)}` : ''}">${whenOf(s.meta)}</time>` : '', s.meta.kind ? escapeHtml(s.meta.kind) : '']
      .filter(Boolean)
      .join(' <span aria-hidden="true">/</span> ');
    const main = `<article class="station-page" data-station-page="${s.id}">
<p class="filing"><a href="/${s.section}/">${escapeHtml(s.sectionTitle)}</a> <span aria-hidden="true">/</span> ${escapeHtml(s.filing)}</p>
<h1>${inline(s.title)}</h1>
${details ? `<p class="details">${details}</p>` : ''}
<div class="cards">${cardsHtml(s)}</div>
${s.section === 'undertaking' ? `${undertakingKeyHtml()}\n` : ''}${s.section === 'guide' ? `${guideTool}\n` : ''}${s.section === 'pledge' ? `${pledgeTakeHtml(site, s)}\n` : ''}${exhibitHtml(s.meta)}
${s.section === 'procedures' ? `${contributionsHtml(site, made)}\n` : ''}${along}
</article>`;
    const description = s.meta.summary || (s.cards[0] ? plainLine(s.cards[0].html) : '');
    add(`${s.section}/${s.slug}/index.html`, page({ title: s.title, description, url: s.url, bodyClass: `station section-${s.section}`, main, site, build, world: s.world, script: s.section === 'undertaking' || s.section === 'guide', head: s.section === 'guide' && guideTool ? guideHead : s.section === 'pledge' ? pledgeHead : '' }), s.url);
  });

  // A page for each part that has stations.
  for (const section of SECTIONS) {
    const items = stations.filter((s) => s.section === section.key);
    if (!items.length) continue;
    const main = `<article class="section-page">
<h1>${escapeHtml(section.title)}</h1>
<ol class="thread">${items.map((s) => `<li class="station"><a href="${s.url}"><span class="filing">${escapeHtml(s.filing)}</span> <span class="station-title">${inline(s.title)}</span></a></li>`).join('\n')}</ol>
</article>`;
    add(`${section.key}/index.html`, page({ title: section.title, description: plainLine(`${section.title}: ${items.map((s) => s.title).join(', ')}.`, 200), url: `/${section.key}/`, bodyClass: `section section-${section.key}`, main, site, build }), `/${section.key}/`);
  }

  // The plain Index: everything, as an ordinary list.
  const indexMain = `<article class="index-page">
<h1>Index</h1>
<p class="lede">Everything on this site, as a plain list.</p>
<ul class="index-list">
<li><a href="/">The start: the Notice and the thread</a></li>
${SECTIONS.filter((sec) => stations.some((s) => s.section === sec.key))
  .map(
    (sec) =>
      `<li><a href="/${sec.key}/">${escapeHtml(sec.title)}</a><ol>${stations
        .filter((s) => s.section === sec.key)
        .map((s) => `<li data-index-entry="${s.id}"><a href="${s.url}">${inline(s.title)}</a></li>`)
        .join('')}</ol></li>`,
  )
  .join('\n')}
</ul>
</article>`;
  add('index/index.html', page({ title: 'Index', url: '/index/', bodyClass: 'index', main: indexMain, site, build }), '/index/');

  // Not found.
  write(
    '404.html',
    page({
      title: 'Not on the thread',
      url: '/404.html',
      bodyClass: 'not-found',
      main: `<article class="station-page"><p class="filing">OWM/404</p><h1>Not on the thread</h1><div class="cards"><section class="card sheet"><p>Nothing is filed at this address. It may have moved, or never existed.</p><p><a href="/">Back to the start</a> or <a href="/index/">see everything in the Index</a>.</p></section></div></article>`,
      site,
      build,
    }),
  );

  const address = (site.address || 'https://qriouscoding.com').replace(/\/$/, '');
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${address}/sitemap.xml\n`);
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${address}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
  );
  // The kit's forms open to read in the browser, as plain text (leg 5).
  // How long a browser may keep each file (leg 8, the walk): pages are asked
  // for fresh every time, so a push shows at once; the styles and the script
  // carry the build's number in their address (?v=), and the fonts and
  // pictures never change under the same name, so those are kept. Each line
  // works only if the server has that part switched on, so it cannot break it.
  write(
    '.htaccess',
    [
      'DirectoryIndex index.html',
      'ErrorDocument 404 /404.html',
      'Options -Indexes',
      'AddType text/plain .md',
      'AddCharset UTF-8 .md',
      '<IfModule mod_expires.c>',
      'ExpiresActive On',
      'ExpiresDefault "access plus 0 seconds"',
      'ExpiresByType text/html "access plus 0 seconds"',
      'ExpiresByType application/json "access plus 0 seconds"',
      'ExpiresByType text/css "access plus 1 year"',
      'ExpiresByType text/javascript "access plus 1 year"',
      'ExpiresByType application/javascript "access plus 1 year"',
      'ExpiresByType font/woff2 "access plus 1 year"',
      'ExpiresByType image/png "access plus 1 month"',
      'ExpiresByType image/webp "access plus 1 month"',
      '</IfModule>',
      '',
    ].join('\n'),
  );
  write('build.json', JSON.stringify({ build, lastMadeLonger: lastDate, pages }, null, 2) + '\n');

  return { stations, pages, build };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { stations, pages } = build();
  console.log(`Built the site in site/: ${stations.length} stations, ${pages.length} pages.`);
}
