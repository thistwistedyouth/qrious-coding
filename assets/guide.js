// Qrious Coding: THE GUIDE (brief 10, docs/steps/10-the-guide-and-the-opening.md).
// Seven sheets of questions, and the visitor's first files handed back filled
// in. It runs on the Guide's own page only.
// Nothing is sent anywhere. The answers are kept in this browser's own storage
// under one name (qc-guide) and nowhere else; "Forget my answers on this
// device" removes them. The Guide opens once the Undertaking is made on this
// device (the name qc-undertaking, kept by site.js). It is a door, not a lock:
// with no storage it opens anyway and keeps nothing; with scripts off the plain
// sheet shows the seven questions.
(function () {
  'use strict';
  var root = document.querySelector('[data-guide-root]');
  if (!root) return;
  var plain = root.querySelector('[data-guide-plain]');
  var door = root.querySelector('[data-guide-door]');
  var work = root.querySelector('[data-guide]');
  if (!work) return;
  var KEY = 'qc-guide';
  var PLEDGE = 'qc-undertaking';
  var NAMES = ['', 'Who does this help?', 'Pour', 'What exists already?', 'Go fast, or safe?', 'Keep and never', 'The first three legs', 'Your baton'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var now = new Date();
  var TODAY = now.getDate() + ' ' + MONTHS[now.getMonth()] + ' ' + now.getFullYear();
  var S = { step: 1, far: 1, tab: 'baton' };

  var store = null;
  try { store = window.localStorage; store.getItem(KEY); } catch (e) { store = null; }

  function $(id) { return document.getElementById(id); }
  function all(sel) { return Array.prototype.slice.call(work.querySelectorAll(sel)); }
  function val(id) { var el = $(id); return el ? (el.value || '').replace(/^\s+|\s+$/g, '') : ''; }
  function radio(name) { var el = work.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; }
  function checks(name) { return all('input[name="' + name + '"]:checked').map(function (e) { return e.value; }).filter(Boolean); }
  function endStop(s) { return /[.!?]$/.test(s) ? s : s + '.'; }

  // What was poured, as separate wishes: one to a line or a sentence.
  function wishes() {
    var text = val('g-pour') + '\n' + val('g-more');
    var out = [];
    text.replace(/([.!?])\s+/g, '$1\n').split(/\n+/).forEach(function (line) {
      var t = line.replace(/^[\s\-*\d.)]+/, '').replace(/\s+$/, '');
      if (t.length > 3 && out.indexOf(t) < 0) out.push(t);
    });
    return out.slice(0, 14);
  }
  function kept() { return checks('g-keep'); }
  function mode() {
    var d = radio('g-dep'), m = radio('g-money');
    if (kept().length || d === 'yes' || m === 'yes') return 'SAFE';
    if (d === 'no' && m === 'no') return 'GO FAST';
    return '';
  }
  function modeOr() { return mode() || 'SAFE'; }
  function leg(n) { return val('g-leg' + n + 'own') || ($('g-leg' + n) ? $('g-leg' + n).value : '') || '[the next smallest thing that helps]'; }

  // ---- The files handed back ----
  function fileRules() {
    var m = modeOr(), k = kept(), nev = checks('g-never'), own = val('g-own'), coder = radio('g-coder');
    var me = 'I am ' + (val('g-name') || '[your name]') + '. ' + (coder === 'a coder'
      ? 'I write code. Be brief, and still ask me before anything that cannot be undone.'
      : (coder === 'new to code' ? 'I am new to code. ' : 'I am not a coder. ') + 'Explain every step in plain words, explain any jargon the first time, and ask me before anything that cannot be undone.');
    var L = [];
    L.push('WHO DOES THIS HELP?');
    L.push(endStop(val('g-who') || '[who it helps, and how]'));
    L.push('');
    if (m === 'SAFE') {
      L.push('THE MODE: SAFE (said on ' + TODAY + ').');
      L.push('Work lands on a copy that is not live. Nothing goes live until I have looked.');
    } else {
      L.push('THE MODE: GO FAST (nobody depends on this yet; said on ' + TODAY + ').');
      L.push('It flips to SAFE at the first real user, payment or stored personal detail.');
    }
    L.push('');
    L.push('# ' + (val('g-project') || '[Project name]') + ': the rules every session reads first');
    L.push('');
    L.push('## What this is');
    L.push((radio('g-exists') || '[What exists today.]') + (val('g-address') ? ' It lives at ' + val('g-address') + '.' : ''));
    L.push('');
    L.push('## Who I am');
    L.push(me);
    L.push('');
    L.push('## Rules, no exceptions');
    L.push('- No passwords, keys or tokens in any file, any saved change or the chat. If one is needed, tell me where to type it myself.');
    L.push('- Never weaken or go round a safety check.');
    L.push('- Switch an old part off and keep it. Never delete it.');
    L.push(k.length
      ? '- This project may keep: ' + k.join('; ') + '. Nothing else about a person is kept without asking me first.'
      : '- This project keeps nothing about anyone. Ask me before that changes.');
    nev.forEach(function (n) { L.push('- ' + n); });
    if (own) L.push('- ' + endStop(own));
    L.push('- Plan before building: every session spends power and water somewhere. Nothing is built that is not in the plan or a brief in docs/steps/. A new idea costs one line in IDEAS.md first.');
    L.push('');
    L.push('## How a change reaches the live site');
    L.push(m === 'SAFE'
      ? 'Nothing goes live without asking me. Each new part sits behind a switch that is off until I have walked it.'
      : 'Each save may go straight to the live site, each new part behind a switch that is on. Before every save, open the page once and see that it starts.');
    L.push('');
    L.push('## Every session');
    L.push('- Starts by reading STATUS.md and DECISIONS.md, and reads DECISIONS.md before asking me anything.');
    L.push('- First tells me what exists today, from the files, before we discuss what to change.');
    L.push('- Decides small things and lists them as "I decided for you". Asks me about anything that cannot be undone.');
    L.push('- Ends by bringing STATUS.md up to date and giving the report in the shape of docs/REPORT.md.');
    return L.join('\n');
  }
  function batonText() {
    return (val('g-project') || '[Project name]') + ' (repo ' + (val('g-repo') || '[owner/name]') + '). Read CLAUDE.md, STATUS.md, DECISIONS.md and docs/RELAY.md. The first leg in docs/RELAY.md not marked DONE is yours: do it as "How a leg runs" says, then start the next leg yourself with this same prompt, unless your leg is a stop. Begin your report with the relay\'s one line.';
  }
  function fileRelay() {
    var safe = modeOr() === 'SAFE';
    var L = [];
    L.push('# The relay');
    L.push('');
    L.push('## How a leg runs');
    L.push('1. Read CLAUDE.md, STATUS.md, DECISIONS.md and this file. THE FIRST LEG BELOW NOT MARKED DONE IS YOURS.');
    L.push(safe
      ? '2. Where a choice is needed that a user would notice, stop and ask me. Small things: decide, and write them under "I decided for you".'
      : '2. I am not answering. Where a choice is needed, take the one easiest to undo and write it under "I decided for you".');
    L.push('3. Write the leg as a brief in docs/steps/, starting with WHO DOES THIS HELP?, then build it.');
    L.push('4. Run the checks once, and the check that the page still opens.');
    L.push(safe
      ? '5. Save the change to the copy that is not live. Nothing goes live until I say.'
      : '5. Save the change. Then open the live site once and look.');
    L.push('6. Mark the leg DONE below with the date and one line. Bring STATUS.md up to date.');
    L.push('7. Start the next leg yourself with the prompt below, unless this leg is a stop.');
    L.push('8. Stop the relay only for: a step that cannot be undone; anything private about to be saved; the checks still failing after two mends.');
    L.push('');
    L.push('## The legs');
    L.push('1. The rules and the checks. Builds nothing I can see: the rules, the checks, and one check that the page still opens.' + (safe ? ' THEN A STOP: I look before anything goes live.' : ''));
    L.push('2. ' + endStop(leg(2)));
    L.push('3. ' + endStop(leg(3)));
    L.push('4. The walk. Walks every screen and gives me one short checklist. THE END.');
    L.push('');
    L.push('## The prompt (the same for every leg)');
    L.push('');
    L.push('    ' + batonText());
    return L.join('\n');
  }
  function fileSetup() {
    var m = modeOr();
    var L = [];
    L.push('I am ' + (val('g-name') || '[your name]') + '. I am building ' + (val('g-project') || '[what it is]') + '. Who it helps: ' + endStop(val('g-who') || '[who it helps]'));
    L.push('I am ' + (radio('g-coder') || 'not a coder') + '. This is how I would like us to work.');
    L.push('');
    L.push('HOW TO TALK TO ME');
    L.push('Use plain words and exact steps. Explain a technical word the first time you use it.');
    L.push('When I must find or change something myself, give me the exact text to search for.');
    L.push('Lead with the answer. Tell me when a job is big, and whether there is a quicker way.');
    L.push('');
    L.push('BEFORE WE BUILD');
    L.push('First tell me what exists today, from the files, before we discuss what to change.');
    L.push('Let me pour out everything I want. Ask me once whether there is anything else.');
    L.push('Then put every open question on one numbered sheet, each with your recommendation.');
    L.push('I will answer by number. If I leave a line blank, take your recommendation.');
    L.push('If the change can be seen, show me a mock I can click before we plan it.');
    L.push('');
    L.push('WHAT YOU MAY DECIDE');
    L.push('Decide small things yourself and list them at the end as "I decided for you".');
    L.push('Ask me first about anything that cannot be undone, anything that stores something');
    L.push('new about a person, and anything that changes what the project is.');
    L.push('');
    L.push('THE WAY WE WORK: ' + m);
    if (m === 'SAFE') {
      L.push('Build on a copy that is not live, each new part behind a switch that is off.');
      L.push('Stop and show me before anything goes live.');
    } else {
      L.push('Build straight onto the live site, each new part behind a switch that is on.');
      L.push('Do not stop to ask. If you are stuck, write down what you could not settle and carry on.');
    }
    L.push('Never put a password, key or login in a file, a note or this chat. Never weaken a');
    L.push('safety check. Switch old parts off and keep them; do not delete them.');
    L.push('');
    L.push('BIG JOBS: THE RELAY');
    L.push('Break a big job into legs, each small enough for one session, each with a short brief.');
    L.push('The first leg builds nothing I can see. The last leg walks every screen and gives me');
    L.push('one short checklist.');
    L.push('');
    L.push('HOW EVERY SESSION ENDS');
    L.push('1. What changed. 2. Is it live? 3. Try this. 4. I decided for you.');
    L.push('5. Watch out. 6. The next prompt, ready to paste. 7. Whether the job stayed its size.');
    return L.join('\n');
  }
  var FILES = {
    baton: { where: 'Paste this into a new session to start leg 1. The same words start every leg after it.', make: batonText },
    rules: { where: 'This goes at the top of your project, in a file called CLAUDE.md. Every session reads it first.', make: fileRules },
    relay: { where: 'This goes in docs/RELAY.md. Each leg is marked DONE here as it finishes.', make: fileRelay },
    setup: { where: 'If you work in a chat and not in a project, paste this into your AI\'s instructions.', make: fileSetup }
  };

  // ---- Keeping the answers on this device ----
  function snapshot() {
    var f = {}, r = {}, c = {};
    all('[data-g]').forEach(function (el) { if (el.id) f[el.id] = el.value; });
    all('input[type="radio"]:checked').forEach(function (el) { r[el.name] = el.value; });
    all('input[type="checkbox"]:not(:disabled)').forEach(function (el) { (c[el.name] = c[el.name] || []); if (el.checked) c[el.name].push(el.value); });
    return { v: 1, step: S.step, far: S.far, f: f, r: r, c: c };
  }
  var saveTimer = null;
  function save() {
    if (!store) return;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { store.setItem(KEY, JSON.stringify(snapshot())); } catch (e) { /* storage full or refused: carry on without */ }
    }, 250);
  }
  function restore() {
    if (!store) return;
    var d = null;
    try { d = JSON.parse(store.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || d.v !== 1) return;
    Object.keys(d.f || {}).forEach(function (id) { var el = $(id); if (el && el.tagName !== 'SELECT' && typeof d.f[id] === 'string') el.value = d.f[id]; });
    Object.keys(d.r || {}).forEach(function (name) { all('input[type="radio"][name="' + name + '"]').forEach(function (el) { el.checked = el.value === d.r[name]; }); });
    Object.keys(d.c || {}).forEach(function (name) { all('input[type="checkbox"][name="' + name + '"]:not(:disabled)').forEach(function (el) { el.checked = (d.c[name] || []).indexOf(el.value) >= 0; }); });
    fillLegs();
    ['g-leg2', 'g-leg3'].forEach(function (id) { var el = $(id); if (el && d.f && d.f[id]) { el.value = d.f[id]; if (el.value !== d.f[id]) fillLegs(); } });
    S.far = Math.min(7, Math.max(1, Number(d.far) || 1));
    S.step = Math.min(S.far, Math.max(1, Number(d.step) || 1));
  }

  // ---- Drawing ----
  function fillLegs() {
    var w = wishes();
    [2, 3].forEach(function (n) {
      var sel = $('g-leg' + n); if (!sel) return;
      var keep = sel.value;
      sel.innerHTML = '';
      if (!w.length) { var none = document.createElement('option'); none.value = ''; none.textContent = 'Nothing poured yet: go back to sheet 2'; sel.appendChild(none); return; }
      w.forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t.length > 70 ? t.slice(0, 67) + '...' : t; sel.appendChild(o); });
      sel.value = (keep && w.indexOf(keep) >= 0) ? keep : (w[n - 2] || w[0]);
    });
  }
  function wishLine() {
    var n = wishes().length;
    $('g-wishcount').textContent = n ? 'The Office counts ' + n + (n === 1 ? ' wish.' : ' wishes.') + ' They are sorted on sheet 6.' : 'Nothing poured yet.';
  }
  function drawMode() {
    var m = mode(), w = $('g-modewords');
    $('g-modestamp').textContent = m || 'Not yet said';
    if (m === 'GO FAST') w.innerHTML = '<p>Nobody depends on it yet, so:</p><ul><li>Each save goes straight onto the live site.</li><li>Every new part sits behind a switch, and the switch is on.</li><li>A relay runs with no stops until its last leg.</li><li>One small check before every save: open the page and see that it starts.</li></ul><p class="g-dim">It flips to SAFE on the day of its first real user, its first payment, or the first thing it keeps about a person who is not you.</p>';
    else if (m === 'SAFE') w.innerHTML = '<p>Somebody depends on it, or it touches money or people\'s details, so:</p><ul><li>The work lands on a copy that is not live.</li><li>Every new part sits behind a switch, and the switch is off until you have walked it.</li><li>A relay stops after its first leg, before anything goes live.</li><li>When a leg is stuck, it stops and says why.</li></ul>';
    else w.innerHTML = '<p class="g-dim">Answer both lines and the Office stamps the sheet. A blank line is taken as SAFE.</p>';
    $('g-flip').hidden = !(kept().length && radio('g-dep') !== 'yes' && radio('g-money') !== 'yes');
    $('g-stop1').hidden = modeOr() !== 'SAFE';
  }
  function drawOut() {
    all('[data-guide-tab]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-guide-tab') === S.tab ? 'true' : 'false'); });
    $('g-where').textContent = FILES[S.tab].where;
    $('g-out').textContent = FILES[S.tab].make();
    $('g-copied').textContent = '';
  }
  var knots = work.querySelector('[data-guide-knots]');
  var need = work.querySelector('[data-guide-need]');
  var next = work.querySelector('[data-guide-next]');
  var back = work.querySelector('[data-guide-back]');
  function drawKnots() {
    knots.innerHTML = '';
    for (var i = 1; i <= 7; i++) {
      var li = document.createElement('li');
      if (i < S.step) li.className = 'is-done'; else if (i === S.step) li.className = 'is-here';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'g-knot'; b.setAttribute('data-guide-go', i);
      b.setAttribute('aria-label', 'Sheet ' + i + ': ' + NAMES[i] + (i === S.step ? ' (you are here)' : ''));
      if (i === S.step) b.setAttribute('aria-current', 'step');
      b.disabled = i > S.far;
      b.appendChild(document.createElement('i'));
      li.appendChild(b); knots.appendChild(li);
    }
  }
  function draw() {
    all('[data-sheet]').forEach(function (sec) { sec.hidden = Number(sec.getAttribute('data-sheet')) !== S.step; });
    need.hidden = true;
    drawKnots();
    next.hidden = S.step === 7;
    next.textContent = S.step < 7 ? 'On: ' + NAMES[S.step + 1] : '';
    back.hidden = S.step === 1;
    wishLine(); drawMode(); fillLegs();
    if (S.step === 7) drawOut();
  }
  function missing(step) {
    if (step === 1) { if (!val('g-project')) return ['g-project', 'what the project is called']; if (!val('g-who')) return ['g-who', 'who it helps']; }
    if (step === 2 && !wishes().length) return ['g-pour', 'at least one thing you want it to do'];
    if (step === 3) { if (!radio('g-exists')) return [work.querySelector('input[name="g-exists"]'), 'what is there today']; if (!val('g-name')) return ['g-name', 'your first name']; }
    return null;
  }
  function go(n, quiet) {
    S.step = n; if (n > S.far) S.far = n;
    draw(); save();
    if (quiet) return;
    var h = $('g-t' + n);
    if (root.scrollIntoView) root.scrollIntoView({ block: 'start' });
    if (h) h.focus({ preventScroll: true });
  }

  // ---- Wiring ----
  back.addEventListener('click', function () { go(S.step - 1); });
  next.addEventListener('click', function () {
    var miss = missing(S.step);
    if (miss) {
      need.textContent = 'The Office cannot go on without ' + miss[1] + '.';
      need.hidden = false;
      var el = typeof miss[0] === 'string' ? $(miss[0]) : miss[0]; if (el) el.focus();
      return;
    }
    go(S.step + 1);
  });
  knots.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-guide-go]') : null;
    if (b && !b.disabled) go(Number(b.getAttribute('data-guide-go')));
  });
  function onChange(e) {
    var t = e.target;
    if (t.name === 'g-keep') {
      var none = work.querySelector('input[name="g-keep"][data-none]');
      if (t === none && t.checked) all('input[name="g-keep"]').forEach(function (c) { if (c !== t) c.checked = false; });
      else if (t.checked) none.checked = false;
      if (!all('input[name="g-keep"]:checked').length) none.checked = true;
    }
    need.hidden = true;
    if (t.id === 'g-pour' || t.id === 'g-more') wishLine(); else drawMode();
    save();
  }
  work.addEventListener('input', onChange);
  work.addEventListener('change', onChange);
  all('[data-guide-tab]').forEach(function (b) { b.addEventListener('click', function () { S.tab = b.getAttribute('data-guide-tab'); drawOut(); }); });
  work.querySelector('[data-guide-copy]').addEventListener('click', function () {
    var out = $('g-out'), said = $('g-copied');
    function selectIt() {
      var r = document.createRange(); r.selectNodeContents(out);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      said.textContent = 'Selected. Press Ctrl and C (or Cmd and C) to copy.';
    }
    try { navigator.clipboard.writeText(out.textContent).then(function () { said.textContent = 'Copied.'; }, selectIt); } catch (err) { selectIt(); }
  });
  var forget = work.querySelector('[data-guide-forget]');
  forget.addEventListener('click', function () {
    try { if (store) store.removeItem(KEY); } catch (e) { /* nothing kept to remove */ }
    if (saveTimer) clearTimeout(saveTimer);
    all('[data-g]').forEach(function (el) { if (el.tagName !== 'SELECT') el.value = ''; });
    all('input[type="radio"], input[type="checkbox"]:not(:disabled)').forEach(function (el) { el.checked = el.defaultChecked; });
    S.step = 1; S.far = 1; S.tab = 'baton';
    draw();
    var h = $('g-t1'); if (h) h.focus({ preventScroll: true });
  });

  // ---- The door ----
  function pledged() {
    if (!store) return true; // no storage: nothing can be kept, so nothing is asked
    try { return /^\d{4}-\d{2}-\d{2}$/.test(store.getItem(PLEDGE) || ''); } catch (e) { return true; }
  }
  var opened = false;
  function showDoor() {
    var inside = pledged();
    if (plain) plain.hidden = true;
    if (door) door.hidden = inside;
    work.hidden = !inside;
    if (inside && !opened) { opened = true; restore(); draw(); }
  }
  if (!store) {
    var keptWords = work.querySelector('[data-guide-kept]');
    if (keptWords) keptWords.textContent = 'This browser will not keep anything, so your answers last only while this page is open.';
    forget.hidden = true;
  }
  if (door) door.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-undertake]')) setTimeout(function () {
      showDoor();
      if (!work.hidden) { var h = $('g-t' + S.step); if (h) h.focus({ preventScroll: true }); }
    }, 0);
  });
  window.addEventListener('storage', function (e) { if (e.key === PLEDGE) showDoor(); });
  showDoor();
})();
