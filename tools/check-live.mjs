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

const missing = [];
for (const p of local.pages) {
  const r = await get(address + p);
  if (r.status !== 200) missing.push(`${p} (${r.status || r.error})`);
}
if (missing.length) {
  console.log(`PART: the live site has this build but these pages do not open: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`LIVE: ${address} has build ${String(local.build).slice(0, 7)}, and all ${local.pages.length} pages open.`);
