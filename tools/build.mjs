// The build: turns content/ into the finished site in site/.
// Run it with: node tools/build.mjs
// The names it uses are in docs/PLAN.md, section 13.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ROOT, CONTENT, SITE, SECTIONS, loadContent, escapeHtml, inline, longDate } from './lib.mjs';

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

function cardsHtml(station) {
  return station.cards
    .map(
      (card, n) =>
        `<section class="card sheet" data-card="${n + 1}">${card.heading ? `<h2>${inline(card.heading)}</h2>` : ''}${card.html}</section>`,
    )
    .join('\n');
}

function page({ title, description, url, bodyClass, main, site, build }) {
  const name = site.title || 'Qrious Coding';
  const fullTitle = title === name ? name : `${title} | ${name}`;
  const address = (site.address || 'https://qriouscoding.com').replace(/\/$/, '');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(fullTitle)}</title>
<meta name="description" content="${escapeHtml(description || site.description || '')}">
<link rel="canonical" href="${address}${url}">
<meta name="build" content="${build}">
<meta name="theme-color" content="#0e1117">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to the words</a>
<header class="masthead">
<a class="brand" href="/"><span class="brand-name">${escapeHtml(name)}</span><span class="brand-line">${escapeHtml(site.line || '')}</span></a>
<a class="index-link" href="/index/" data-index-link>Index</a>
</header>
<main id="main">
${main}
</main>
<footer class="foot">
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

  const pages = [];
  const add = (rel, html, url) => {
    write(rel, html);
    pages.push(url);
  };

  const threadList = `<ol class="thread" data-thread>
${stations
  .map(
    (s) =>
      `<li class="station" data-station="${s.id}" data-section="${s.section}"><a href="${s.url}"><span class="filing">${escapeHtml(s.filing)}</span> <span class="station-title">${inline(s.title)}</span></a></li>`,
  )
  .join('\n')}
<li class="loose-end" data-loose-end><span class="filing">Still being made longer</span> <span>Last made longer on <time datetime="${lastDate}">${longDate(lastDate)}</time>.</span></li>
</ol>`;

  // Home: the Notice as the first screen, then the thread as a plain list.
  const notice = stations.find((s) => s.section === 'notice');
  const firstAfterNotice = stations.find((s) => s.section !== 'notice');
  const home = `<article class="notice" aria-labelledby="notice-title">
<p class="filing">${escapeHtml(notice ? notice.filing : '')}</p>
<h1 id="notice-title">${notice ? inline(notice.title) : 'Notice'}</h1>
<div class="cards">${notice ? cardsHtml(notice) : ''}</div>
<p class="way-on"><a href="#thread">${escapeHtml(site['way-on'] || 'Follow the thread')}</a></p>
</article>
<section id="thread" class="thread-plain" aria-labelledby="thread-title">
<h2 id="thread-title">The thread</h2>
<p class="lede">${inline(site['thread-intro'] || '')}</p>
${threadList}
</section>`;
  add('index.html', page({ title: site.title || 'Qrious Coding', url: '/', bodyClass: 'home', main: home, site, build }), '/');

  // A plain page for every station.
  stations.forEach((s, n) => {
    const prev = stations[n - 1];
    const next = stations[n + 1];
    const along = `<nav class="along" aria-label="Along the thread">
${prev ? `<a rel="prev" href="${prev.url}"><span class="filing">Back</span> ${inline(prev.title)}</a>` : '<a rel="prev" href="/"><span class="filing">Back</span> The start of the thread</a>'}
${next ? `<a rel="next" href="${next.url}"><span class="filing">On</span> ${inline(next.title)}</a>` : `<a rel="next" href="/#thread"><span class="filing">On</span> The loose end</a>`}
</nav>`;
    const details = [s.meta.date ? `<time datetime="${s.meta.date}">${longDate(s.meta.date)}</time>` : '', s.meta.kind ? escapeHtml(s.meta.kind) : '']
      .filter(Boolean)
      .join(' <span aria-hidden="true">/</span> ');
    const main = `<article class="station-page" data-station-page="${s.id}">
<p class="filing"><a href="/${s.section}/">${escapeHtml(s.sectionTitle)}</a> <span aria-hidden="true">/</span> ${escapeHtml(s.filing)}</p>
<h1>${inline(s.title)}</h1>
${details ? `<p class="details">${details}</p>` : ''}
<div class="cards">${cardsHtml(s)}</div>
${exhibitHtml(s.meta)}
${along}
</article>`;
    const description = s.meta.summary || (s.cards[0] ? s.cards[0].html.replace(/<[^>]+>/g, '').slice(0, 155) : '');
    add(`${s.section}/${s.slug}/index.html`, page({ title: s.title, description, url: s.url, bodyClass: `station section-${s.section}`, main, site, build }), s.url);
  });

  // A page for each part that has stations.
  for (const section of SECTIONS) {
    const items = stations.filter((s) => s.section === section.key);
    if (!items.length) continue;
    const main = `<article class="section-page">
<h1>${escapeHtml(section.title)}</h1>
<ol class="thread">${items.map((s) => `<li class="station"><a href="${s.url}"><span class="filing">${escapeHtml(s.filing)}</span> <span class="station-title">${inline(s.title)}</span></a></li>`).join('\n')}</ol>
</article>`;
    add(`${section.key}/index.html`, page({ title: section.title, url: `/${section.key}/`, bodyClass: `section section-${section.key}`, main, site, build }), `/${section.key}/`);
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
  write('.htaccess', 'DirectoryIndex index.html\nErrorDocument 404 /404.html\nOptions -Indexes\n');
  write('build.json', JSON.stringify({ build, lastMadeLonger: lastDate, pages }, null, 2) + '\n');

  return { stations, pages, build };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { stations, pages } = build();
  console.log(`Built the site in site/: ${stations.length} stations, ${pages.length} pages.`);
}
