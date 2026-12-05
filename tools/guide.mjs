// The Guide (brief 10, docs/steps/10-the-guide-and-the-opening.md; docs/PLAN.md,
// section 4, part 11). Seven sheets of questions on the Guide's own page, and
// the visitor's first files handed back filled in. The words at the top of each
// sheet are content/guide/_sheets.md; the fields are here. Nothing is sent
// anywhere: there is no form element, and the script (assets/guide.js) keeps
// the answers on the visitor's own device only.
// With scripts off the plain sheet shows: the seven questions and where the
// blank forms are. The script hides it and shows the door or the sheets.

import fs from 'node:fs';
import path from 'node:path';
import { CONTENT, parseFile, splitCards, escapeHtml, inline } from './lib.mjs';

// Reads content/guide/_sheets.md: seven cards, each a title, the Office's line
// and a line that begins "You should see:".
export function loadSheets() {
  const file = path.join(CONTENT, 'guide', '_sheets.md');
  if (!fs.existsSync(file)) return [];
  const { body } = parseFile(fs.readFileSync(file, 'utf8'));
  return splitCards(body)
    .filter((lines) => lines[0].trim().startsWith('## '))
    .map((lines) => {
      const rest = lines.slice(1).map((l) => l.trim());
      const see = rest.find((l) => /^You should see:/i.test(l)) || '';
      return {
        title: lines[0].trim().slice(3),
        office: rest.filter((l) => !/^You should see:/i.test(l)).join(' '),
        see: see.replace(/^You should see:\s*/i, ''),
      };
    });
}

const pill = (type, name, value, label, extra = '') =>
  `<label><input type="${type}" name="${name}" value="${escapeHtml(value)}"${extra}><span class="g-pill">${escapeHtml(label)}</span></label>`;

const group = (id, question, cls, items, hint = '') =>
  `<div class="g-field"><span class="g-q" id="${id}">${escapeHtml(question)}</span>${hint ? `<span class="g-hint">${escapeHtml(hint)}</span>` : ''}
<div class="g-pills${cls ? ' ' + cls : ''}" role="group" aria-labelledby="${id}">
${items.join('\n')}
</div></div>`;

const text = (id, label, hint = '', big = '') =>
  `<div class="g-field"><label for="${id}">${escapeHtml(label)}</label>${hint ? `<span class="g-hint">${escapeHtml(hint)}</span>` : ''}
${big ? `<textarea id="${id}" data-g${big === 'tall' ? ' class="g-tall"' : ''} autocomplete="off"></textarea>` : `<input type="text" id="${id}" data-g autocomplete="off">`}</div>`;

export function guideHtml({ sheets, pledge, key }) {
  if (sheets.length !== 7) return '';
  const head = (n) => `<p class="filing">Sheet ${n} of 7</p>
<h3 id="g-t${n}" tabindex="-1">${inline(sheets[n - 1].title)}</h3>
<p class="g-office">${inline(sheets[n - 1].office)}</p>`;
  const see = (n, id = '') => `<p class="g-see"><b>You should see</b><span${id ? ` id="${id}"` : ''}>${inline(sheets[n - 1].see)}</span></p>`;
  const sheet = (n, inner) => `<section class="g-sheet" data-sheet="${n}" aria-labelledby="g-t${n}" hidden>
${head(n)}
${inner}
</section>`;

  const s1 = sheet(1, `<div class="sheet">
${text('g-project', 'What is the project called?', 'A working name is fine.')}
${text('g-who', 'Who does it help, and how?', 'One or two sentences. A person, a place or the planet.', 'area')}
${see(1)}
</div>`);

  const s2 = sheet(2, `<div class="sheet">
${text('g-pour', 'Everything you want it to do', 'One thought to a line helps. Half thoughts are welcome.', 'tall')}
${text('g-more', 'Anything else?', 'The Office asks once. Leave it empty if that was everything.', 'area')}
<p class="g-see"><b>You should see</b><span id="g-wishcount" aria-live="polite">Nothing poured yet.</span></p>
</div>`);

  const s3 = sheet(3, `<div class="sheet">
${group('g-q-exists', 'What is there today?', 'g-col', [
    pill('radio', 'g-exists', 'Nothing is built yet. There is only the idea.', 'Nothing yet, only the idea'),
    pill('radio', 'g-exists', 'There are notes and sketches, and nothing that runs yet.', 'Notes, sketches or a document'),
    pill('radio', 'g-exists', 'There is a site or an app that runs today.', 'A site or an app that runs'),
    pill('radio', 'g-exists', 'There are pieces made in AI chats, not yet joined up.', 'Pieces made in AI chats, not joined up'),
  ])}
${text('g-address', 'Its address, if it has one')}
${text('g-repo', 'Its name on GitHub, if it has one', 'Like yourname/project. Leave it empty if you do not have one yet: procedure 1 shows how.')}
</div>
<div class="sheet">
<h4>And you</h4>
${text('g-name', 'Your first name')}
${group('g-q-coder', 'With code, I am', '', [
    pill('radio', 'g-coder', 'not a coder', 'Not a coder', ' checked'),
    pill('radio', 'g-coder', 'new to code', 'New to code'),
    pill('radio', 'g-coder', 'a coder', 'A coder'),
  ])}
${see(3)}
</div>`);

  const s4 = sheet(4, `<div class="sheet">
${group('g-q-dep', 'Does anybody but you depend on this today?', '', [pill('radio', 'g-dep', 'no', 'No'), pill('radio', 'g-dep', 'yes', 'Yes')])}
${group('g-q-money', 'Does it take money, or keep anything about another person?', '', [pill('radio', 'g-money', 'no', 'No'), pill('radio', 'g-money', 'yes', 'Yes')])}
</div>
<div class="sheet" aria-live="polite">
<p><span class="stamp g-mode" id="g-modestamp">Not yet said</span></p>
<div id="g-modewords"><p class="g-dim">Answer both lines and the Office stamps the sheet. A blank line is taken as SAFE.</p></div>
<p class="g-dim">The two ways in full: <a href="/forms/4-the-two-ways/">Go fast, or safe</a>.</p>
</div>`);

  const s5 = sheet(5, `<div class="sheet">
${group('g-q-keep', 'What may it keep about a person?', 'g-col g-box', [
    pill('checkbox', 'g-keep', '', 'Nothing about anyone', ' data-none checked'),
    pill('checkbox', 'g-keep', 'a name or an email address', 'A name or an email address'),
    pill('checkbox', 'g-keep', 'words, pictures or sound a person gives it', 'Words, pictures or sound a person gives it'),
    pill('checkbox', 'g-keep', 'payments', 'Payments'),
    pill('checkbox', 'g-keep', "details of a person's health or private life", 'Anything about health or private life'),
  ])}
<p class="g-see" id="g-flip" hidden><b>The flip</b><span>That flips this project to SAFE. The Office has changed the stamp on sheet 4.</span></p>
</div>
<div class="sheet">
${group('g-q-never', 'It must never', 'g-col g-box', [
    pill('checkbox', 'g-fixed', '1', 'Put a password, key or login in a file, a note or a chat', ' checked disabled'),
    pill('checkbox', 'g-fixed', '2', 'Weaken or go round a safety check', ' checked disabled'),
    pill('checkbox', 'g-fixed', '3', 'Delete an old part: switch it off and keep it', ' checked disabled'),
    pill('checkbox', 'g-never', "Never show one person's details to another person.", "Show one person's details to another"),
    pill('checkbox', 'g-never', 'Never send a message in my name without asking me first.', 'Send a message in my name without asking'),
    pill('checkbox', 'g-never', "Never claim to replace a professional's care or advice.", "Claim to replace a professional's care"),
  ], 'The first three are in every project. Tick any others that fit, or write your own.')}
${text('g-own', 'A rule of your own', 'Begin it with the word Never.')}
${see(5)}
</div>`);

  const s6 = sheet(6, `<div class="sheet">
<div class="g-leg"><span class="g-n" aria-hidden="true">1</span><div>
<h4>The rules and the checks</h4>
<p>Writes the rules file, the checks, and one check that the page still opens. The same in every relay, so the Office has filled it in.</p></div>
<p class="g-stop" id="g-stop1" hidden><span class="stamp">Then a stop: you look before anything goes live</span></p></div>
<div class="g-leg"><span class="g-n" aria-hidden="true">2</span><div>
<h4>The smallest thing that helps</h4>
<div class="g-field"><label for="g-leg2">From what you poured</label><select id="g-leg2" data-g></select></div>
${text('g-leg2own', 'Or in your own words')}</div></div>
<div class="g-leg"><span class="g-n" aria-hidden="true">3</span><div>
<h4>The next smallest</h4>
<div class="g-field"><label for="g-leg3">From what you poured</label><select id="g-leg3" data-g></select></div>
${text('g-leg3own', 'Or in your own words')}</div></div>
${see(6)}
</div>`);

  const s7 = sheet(7, `<div class="sheet">
<div class="g-tabs" role="group" aria-label="Your files">
<button type="button" data-guide-tab="baton" aria-pressed="true">The baton</button>
<button type="button" data-guide-tab="rules" aria-pressed="false">CLAUDE.md</button>
<button type="button" data-guide-tab="relay" aria-pressed="false">docs/RELAY.md</button>
<button type="button" data-guide-tab="setup" aria-pressed="false">The set-up prompt</button>
</div>
<p class="g-where" id="g-where"></p>
<pre class="g-out" id="g-out" tabindex="0" aria-label="The file, ready to copy"></pre>
<div class="g-copyrow"><button type="button" class="g-ghost" data-guide-copy>Copy this</button><span class="g-copied" id="g-copied" aria-live="polite"></span></div>
</div>
<div class="sheet">
<h4>What to do with them</h4>
<ol>
<li>Put <code>CLAUDE.md</code> at the top of your project (<a href="/procedures/2-write-the-rules-once/">procedure 2</a>).</li>
<li>Put the relay in <code>docs/RELAY.md</code> (<a href="/procedures/8-the-relay/">procedure 8</a>).</li>
<li>Start a new session and paste the baton.</li>
</ol>
${see(7)}
</div>
<div class="sheet sheet-watch">
<h4>Watch for: a public project</h4>
<p>In a public project every file is public, these included. Before you save them, read each once for a name, an address or anything about a real person's life.</p>
</div>`);

  const plain = `<div class="g-plain" data-guide-plain>
<div class="sheet">
<h3>The seven questions, on paper</h3>
<p>The Guide fills the forms in for you, and that needs scripts, which are switched off here. Its seven questions are below. Answer them in a note, then copy the blank forms from <a href="/forms/1-the-kit/">the kit</a> and <a href="/forms/2-the-set-up-prompt/">the set-up prompt</a> and fill them from your answers.</p>
<ol>
${sheets.map((s) => `<li><strong>${inline(s.title)}</strong> ${inline(s.office)}</li>`).join('\n')}
</ol>
</div>
</div>`;

  const door = `<div class="g-door" data-guide-door hidden>
<div class="sheet">
<h3>Before you go in</h3>
<p>The Guide opens once the Undertaking is made on this device.</p>
${pledge}
</div>
${key}
</div>`;

  return `<section class="guide" id="the-guide" data-guide-root aria-labelledby="guide-title">
<h2 id="guide-title">The seven sheets</h2>
${plain}
${door}
<div class="g-work" data-guide hidden>
<nav aria-label="The seven sheets"><ol class="g-knots" data-guide-knots></ol></nav>
${[s1, s2, s3, s4, s5, s6, s7].join('\n')}
<p class="g-need" data-guide-need role="alert" hidden></p>
<div class="g-way"><button type="button" class="g-back" data-guide-back>Back</button><button type="button" class="g-on" data-guide-next>On</button></div>
<p class="g-kept"><span data-guide-kept>Your answers are kept in this browser on this device and nowhere else.</span> <button type="button" class="forget" data-guide-forget>Forget my answers on this device</button></p>
</div>
</section>`;
}
