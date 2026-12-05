// Reads the live site and compares it with what was built.
// Run: node tools/check-live.mjs            (reads https://qriouscoding.com)
//  or: node tools/check-live.mjs <address>
// It says in plain words whether the live site has the latest build.
// A green run on GitHub is not proof; this is the look that is.

import fs from 'node:fs';
import path from 'node:path';
import { SITE } from './lib.mjs';

let address = (process.argv[2] || 'https://qriouscoding.com').replace(/\/$/, '');
const tries = Number(process.env.LIVE_TRIES || 3);
const local = JSON.parse(fs.readFileSync(path.join(SITE, 'build.json'), 'utf8'));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'Cache-Control': 'no-cache' } });
    return { status: res.status, text: await res.text() };
  } catch (err) {
    return { status: 0, text: '', error: err.cause?.code || err.message };
  }
}

// No padlock yet? Then the secure address fails; read the plain one and say so.
if (address.startsWith('https://')) {
  const probe = await get(address + '/');
  if (probe.status === 0) {
    const plain = address.replace('https://', 'http://');
    const p2 = await get(plain + '/');
    if (p2.status !== 0) {
      console.log(`NO PADLOCK YET: ${address} does not open securely (${probe.error}); reading ${plain} instead.`);
      address = plain;
    }
  }
}

let live = null;
for (let i = 1; i <= tries; i++) {
  const r = await get(`${address}/build.json?${Date.now()}`);
  if (r.status === 200) {
    try {
      live = JSON.parse(r.text);
    } catch {
      live = null;
    }
  }
  if (live && live.build === local.build) break;
  if (i < tries) await wait(10000);
  else if (!live) {
    console.log(`NOT YET: ${address} does not serve this site yet (${r.error || 'answer ' + r.status}).`);
    console.log('If the server login is not entered in GitHub yet, this is expected.');
    process.exit(1);
  }
}

if (live.build !== local.build) {
  console.log(`DIFFERENT: ${address} has build ${String(live.build).slice(0, 7)}, this build is ${String(local.build).slice(0, 7)}.`);
  process.exit(1);
}

// The host answers 429 (too many at once) when pages are asked for quickly,
// and the site has more pages each week. So the pages are read one at a time,
// slowly, and a 429 is waited out and asked again. A page that still answers
// 429 is there but could not be read: it is noted, and does not fail the run.
// A page that is missing or broken does (docs/GOTCHAS.md, number 23).
const missing = [];
const busy = [];
for (const p of local.pages) {
  let r = await get(address + p);
  for (let again = 0; r.status === 429 && again < 3; again++) {
    await wait(20000);
    r = await get(address + p);
  }
  if (r.status === 429) busy.push(p);
  else if (r.status !== 200) missing.push(`${p} (${r.status || r.error})`);
  await wait(1500);
}
if (missing.length) {
  console.log(`PART: the live site has this build but these pages do not open: ${missing.join(', ')}`);
  process.exit(1);
}
if (busy.length) console.log(`NOTE: the host said "too many at once" for ${busy.length} of ${local.pages.length} pages, so they were not read this time: ${busy.join(', ')}`);
console.log(`LIVE: ${address} has build ${String(local.build).slice(0, 7)}, and ${busy.length ? `${local.pages.length - busy.length} of ${local.pages.length}` : `all ${local.pages.length}`} pages open.`);

// The walk's notes (leg 8, docs/steps/08-the-walk-and-the-stop.md). Each says
// what it found in plain words; none of them fails the run.
const note = (ok, good, bad) => console.log(`${ok ? 'GOOD' : 'NOTE'}: ${ok ? good : bad}`);
if (address.startsWith('https://')) {
  const plain = address.replace('https://', 'http://');
  let to = '';
  try {
    const r = await fetch(plain + '/', { redirect: 'manual' });
    to = r.headers.get('location') || '';
  } catch {}
  note(to.startsWith('https://'), 'the padlock is on, and the plain address sends visitors to the secure one.', `${plain}/ does not send visitors to the secure address (Force HTTPS at the host).`);
} else {
  note(false, '', 'no padlock yet: switch on the free certificate at the host (procedure 5, step 5).');
}
try {
  const r = await fetch(address + '/', { headers: { 'Accept-Encoding': 'gzip, br' } });
  await r.arrayBuffer();
  note(/gzip|br/.test(r.headers.get('content-encoding') || ''), 'pages travel compressed.', 'pages travel uncompressed, so the first load is about four times heavier.');
  note(/max-age=0|no-cache/.test(r.headers.get('cache-control') || ''), 'pages are asked for fresh each time, so a push shows at once.', 'the server does not say how long to keep a page (the .htaccess rules for it are not switched on).');
} catch {}
const stray = await get(address + '/public_html/build.json');
note(stray.status !== 200, 'no stray copy of the site in a folder inside the folder.', `a stray copy of the site is still at ${address}/public_html/: delete that inner folder at the host (docs/GOTCHAS.md, number 1).`);
