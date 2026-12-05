// The shared part of the build and the checks: reading content/ and turning
// a plain text file into cards. The rules are in docs/PLAN.md, section 13.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CONTENT = path.join(ROOT, 'content');
export const SITE = path.join(ROOT, 'site');

// The parts of the site, in the order of the thread. Each folder in content/
// that is listed here gives stations; a new file in one adds a station.
// world: the world a part's stations travel through, unless a file's own
// "world:" line says otherwise (docs/PLAN.md, section 3 and section 13).
export const SECTIONS = [
  { key: 'notice', title: 'The Notice', code: 'NOT', world: 'pasting' },
  { key: 'undertaking', title: 'The Undertaking', code: 'UND', world: 'pasting' },
  { key: 'pledge', title: 'The Pledge', code: 'PLG', world: 'pasting' },
  { key: 'journey', title: 'The Journey', code: 'JNY', world: 'pasting' },
  { key: 'procedures', title: 'The Procedures', code: 'PRC', world: 'repo' },
  { key: 'forms', title: 'The Forms', code: 'FRM', world: 'repo' },
  { key: 'guide', title: 'The Guide', code: 'GDE', world: 'repo' },
  { key: 'evidence', title: 'The Evidence', code: 'EVD', world: 'relay' },
  { key: 'journal', title: 'The Journal', code: 'JNL', world: 'relay' },
];

// The three worlds, in the order of the journey.
export const WORLDS = ['pasting', 'repo', 'relay'];

// Reads a content file: labelled lines at the top, a blank line, then the words.
export function parseFile(text) {
  const lines = text.replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n');
  const meta = {};
  let i = 0;
  for (; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === '') break;
    const m = line.match(/^([a-z][a-z0-9-]*):\s*(.*)$/);
    if (!m) break;
    meta[m[1]] = m[2].trim();
  }
  const body = lines.slice(i).join('\n').trim();
  return { meta, body };
}

// Splits the words into cards: a blank line starts a new card,
// except inside a block of code fenced by three backticks.
export function splitCards(body) {
  const cards = [];
  let current = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (line.trim().startsWith('```')) inFence = !inFence;
    if (!inFence && line.trim() === '') {
      if (current.length) cards.push(current);
      current = [];
    } else {
      current.push(line);
    }
  }
  if (current.length) cards.push(current);
  return cards;
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Inline marks: `code`, **strong**, *emphasis*, [words](address).
export function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = escapeHtml(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, words, href) => {
    const outside = /^https?:\/\//.test(href);
    return `<a href="${href}"${outside ? ' rel="noopener"' : ''}>${words}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, n) => `<code>${escapeHtml(codes[Number(n)])}</code>`);
  return s;
}

// Turns one card's lines into HTML.
export function renderCard(lines) {
  const out = [];
  let para = [];
  let list = null;
  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) out.push(`<${list.tag}>${list.items.map((x) => `<li>${inline(x)}</li>`).join('')}</${list.tag}>`);
    list = null;
  };
  let heading = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();
    if (t.startsWith('```')) {
      flushPara();
      flushList();
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++]);
      out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }
    if (i === 0 && t.startsWith('## ')) {
      heading = t.slice(3);
      continue;
    }
    // A picture alone on its line (leg 4): ![what it shows](file in content/exhibits "caption").
    // A tap opens it full size, for a wide screenshot on a small phone.
    const pic = t.match(/^!\[([^\]]*)\]\(([^)\s"]+)(?:\s+"([^"]*)")?\)$/);
    if (pic) {
      flushPara();
      flushList();
      const src = /^(https?:)?\//.test(pic[2]) ? pic[2] : `/exhibits/${pic[2]}`;
      const caption = pic[3] ? `<figcaption>${inline(pic[3])}</figcaption>` : '';
      out.push(`<figure class="exhibit card-picture" data-exhibit="picture"><a href="${escapeHtml(src)}" title="Open the picture full size"><img src="${escapeHtml(src)}" alt="${escapeHtml(pic[1])}" loading="lazy" decoding="async"></a>${caption}</figure>`);
      continue;
    }
    const ul = t.match(/^[-*]\s+(.*)$/);
    const ol = t.match(/^\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      const tag = ul ? 'ul' : 'ol';
      if (!list || list.tag !== tag) {
        flushList();
        list = { tag, items: [] };
      }
      list.items.push((ul || ol)[1]);
      continue;
    }
    if (t.startsWith('> ')) {
      flushPara();
      flushList();
      out.push(`<blockquote><p>${inline(t.slice(2))}</p></blockquote>`);
      continue;
    }
    if (list && /^\s+/.test(line)) {
      list.items[list.items.length - 1] += ' ' + t;
      continue;
    }
    flushList();
    para.push(t);
  }
  flushPara();
  flushList();
  return { heading, html: out.join('\n') };
}

function orderOf(meta, file) {
  if (meta.order && !Number.isNaN(Number(meta.order))) return Number(meta.order);
  const m = file.match(/^(\d+)/);
  return m ? Number(m[1]) : 999;
}

// Reads every station from content/, in thread order.
export function loadContent() {
  const siteFile = path.join(CONTENT, 'site.md');
  const site = fs.existsSync(siteFile) ? parseFile(fs.readFileSync(siteFile, 'utf8')) : { meta: {}, body: '' };
  const stations = [];
  for (const section of SECTIONS) {
    const dir = path.join(CONTENT, section.key);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
    const items = files.map((file) => {
      const { meta, body } = parseFile(fs.readFileSync(path.join(dir, file), 'utf8'));
      const slug = file.replace(/\.md$/, '');
      return {
        section: section.key,
        sectionTitle: section.title,
        file: `content/${section.key}/${file}`,
        slug,
        id: `${section.key}-${slug}`,
        url: `/${section.key}/${slug}/`,
        title: meta.title || slug,
        order: orderOf(meta, file),
        world: WORLDS.includes(meta.world) ? meta.world : section.world,
        meta,
        cards: splitCards(body).map(renderCard),
      };
    });
    items.sort((a, b) =>
      section.key === 'journal'
        ? `${a.meta.date || ''} ${a.meta.time || ''} ${a.slug}`.localeCompare(`${b.meta.date || ''} ${b.meta.time || ''} ${b.slug}`)
        : a.order - b.order || a.slug.localeCompare(b.slug),
    );
    items.forEach((item, n) => {
      item.filing = item.meta.number || `OWM/${section.code}/${String(n + 1).padStart(3, '0')}`;
    });
    stations.push(...items);
  }
  // By the clock (leg 6, docs/steps/06-the-evidence.md): a station with
  // "kind: clock" gets, after its own cards, the journal's entries in time order.
  const journal = stations.filter((s) => s.section === 'journal');
  for (const s of stations.filter((x) => x.meta.kind === 'clock')) s.cards.push(...clockCards(journal));
  return { site: site.meta, siteBody: site.body, stations };
}

// One card per hour on the journal's first day, then one card per day.
const KINDS = { idea: 'an idea', decision: 'a decision', leg: 'a leg of the relay', snag: 'a snag', change: 'a change', aside: 'an aside' };
export function clockCards(journal) {
  const firstDay = journal.map((s) => s.meta.date).filter(Boolean)[0];
  const groups = new Map();
  for (const s of journal) {
    const date = s.meta.date || '';
    const hour = (s.meta.time || '').slice(0, 2);
    const key = date === firstDay && hour ? `${longDate(date)}, from ${hour}:00` : longDate(date) || 'Undated';
    if (!groups.has(key)) groups.set(key, []);
    const kind = KINDS[s.meta.kind] ? `, ${KINDS[s.meta.kind]}` : '';
    groups.get(key).push(`- ${s.meta.time ? `**${s.meta.time}** ` : ''}[${s.title}](${s.url})${kind}`);
  }
  return [...groups].map(([heading, lines]) => renderCard([`## ${heading}`, ...lines]));
}

// "2026-12-04" as "4 December 2026".
export function longDate(iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso || '';
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}`;
}
