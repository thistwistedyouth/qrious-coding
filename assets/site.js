// Qrious Coding: the thread (leg 2, docs/PLAN.md, section 3).
// The Undertaking (leg 3, docs/PLAN.md, section 4, 1a) runs first, on the home
// page and on the Undertaking's own page.
// Everything here is an extra. With scripts off every station still shows its
// cards and they still swipe (the browser's own scroll snap), the map still
// works and every station has its own page. Nothing is sent anywhere; the one
// thing kept is the Undertaking's date, on this device, if its key is pressed.

// THE UNDERTAKING. One key: pressed, the date is kept in this browser's own
// storage under one name and nowhere else; "Forget it on this device" removes
// it. Not pressed, the stations beyond are a little dimmer with one line, and
// still open. With scripts off, or no storage, nothing is dimmed.
(function () {
  'use strict';
  var KEY = 'qc-undertaking';
  var keys = Array.prototype.slice.call(document.querySelectorAll('[data-undertaking-key]'));
  var lines = Array.prototype.slice.call(document.querySelectorAll('[data-condition-line]'));
  if (!keys.length && !lines.length) return;
  var store = null;
  try {
    store = window.localStorage;
    store.getItem(KEY);
  } catch (e) {
    store = null;
  }
  if (!store) return;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function made() {
    try {
      var v = store.getItem(KEY);
      return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
    } catch (e) {
      return null;
    }
  }
  function today() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function longDate(iso) {
    var m = iso.split('-');
    return Number(m[2]) + ' ' + MONTHS[Number(m[1]) - 1] + ' ' + m[0];
  }
  function show() {
    var date = made();
    document.body.setAttribute('data-undertaking', date ? 'made' : 'not-yet');
    keys.forEach(function (k) {
      var plain = k.querySelector('[data-undertaking-plain]');
      var key = k.querySelector('[data-undertake]');
      var stamp = k.querySelector('[data-undertaking-stamp]');
      var forget = k.querySelector('[data-undertaking-forget]');
      if (plain) plain.hidden = true;
      if (key) key.hidden = !!date;
      if (forget) forget.hidden = !date;
      if (stamp) {
        stamp.hidden = !date;
        var t = stamp.querySelector('time');
        if (t && date) {
          t.setAttribute('datetime', date);
          t.textContent = longDate(date);
        }
      }
    });
    lines.forEach(function (l) { l.hidden = !!date; });
  }
  keys.forEach(function (k) {
    var key = k.querySelector('[data-undertake]');
    var stamp = k.querySelector('[data-undertaking-stamp]');
    var forget = k.querySelector('[data-undertaking-forget]');
    if (stamp) {
      stamp.setAttribute('tabindex', '-1');
      stamp.setAttribute('role', 'status');
    }
    if (key) key.addEventListener('click', function () {
      try { store.setItem(KEY, today()); } catch (e) { return; }
      show();
      if (stamp) {
        stamp.classList.remove('is-new');
        void stamp.offsetWidth;
        stamp.classList.add('is-new');
        stamp.focus({ preventScroll: true });
      }
    });
    if (forget) forget.addEventListener('click', function () {
      try { store.removeItem(KEY); } catch (e) { /* nothing kept to remove */ }
      if (stamp) stamp.classList.remove('is-new');
      show();
      if (key) key.focus({ preventScroll: true });
    });
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) show(); });
  show();
})();

// NEW SINCE YOUR LAST VISIT (leg 7, docs/steps/07-*.md). This device keeps the
// list of stations the thread has shown it, under one name, and nothing else;
// it is sent nowhere. On a later visit a station not on the list is marked.
// A first visit marks nothing. "Forget it on this device" removes the list.
(function () {
  'use strict';
  var thread = document.querySelector('[data-thread]');
  if (!thread) return;
  var KEY = 'qc-seen';
  var store = null;
  try {
    store = window.localStorage;
    store.getItem(KEY);
  } catch (e) {
    store = null;
  }
  if (!store) return;
  var stations = Array.prototype.slice.call(thread.querySelectorAll('[data-station]'));
  var ids = stations.map(function (li) { return li.getAttribute('data-station'); });
  var before = null;
  try {
    before = JSON.parse(store.getItem(KEY) || 'null');
  } catch (e) {
    before = null;
  }
  var fresh = [];
  if (Array.isArray(before)) {
    var known = {};
    before.forEach(function (id) { known[id] = true; });
    fresh = stations.filter(function (li) { return !known[li.getAttribute('data-station')]; });
  }
  fresh.forEach(function (li) {
    li.classList.add('is-new');
    var mark = li.querySelector('[data-new-mark]');
    if (mark) mark.hidden = false;
    var dot = document.querySelector('[data-map-dot][href="#' + li.id + '"]');
    if (dot) {
      dot.classList.add('is-new');
      var label = dot.querySelector('.map-label');
      if (label) label.appendChild(document.createTextNode(' (new)'));
    }
  });
  var line = document.querySelector('[data-new-since]');
  if (line && fresh.length) {
    var a = document.createElement('a');
    a.href = '#' + fresh[0].id;
    a.textContent = 'Go to the first';
    line.textContent = (fresh.length === 1 ? 'One station is new' : fresh.length + ' stations are new') + ' since your last visit. ';
    line.appendChild(a);
    line.hidden = false;
  }
  try {
    store.setItem(KEY, JSON.stringify(ids));
  } catch (e) {
    return;
  }
  var kept = document.querySelector('[data-kept]');
  if (!kept) return;
  kept.hidden = false;
  var forget = kept.querySelector('[data-forget-seen]');
  var words = kept.querySelector('[data-kept-words]');
  if (forget) forget.addEventListener('click', function () {
    try { store.removeItem(KEY); } catch (e) { return; }
    forget.hidden = true;
    if (words) {
      words.textContent = 'Forgotten. This device keeps no list of what it has shown you now. Your next visit here starts a new one.';
      words.setAttribute('role', 'status');
    }
  });
})();

(function () {
  'use strict';
  var thread = document.querySelector('[data-thread]');
  if (!thread) return;

  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var behaviour = function () { return still.matches ? 'auto' : 'smooth'; };
  var body = document.body;
  var world = document.querySelector('.world');
  var way = document.querySelector('.thread-way');
  var light = document.querySelector('.relay-light');
  var stations = Array.prototype.slice.call(thread.querySelectorAll('[data-station]'));
  var dots = {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-map-dot]'), function (dot) {
    dots[dot.getAttribute('href').slice(1)] = dot;
  });

  // Where you are: the station nearest the upper middle of the screen.
  var here = null;
  function setWorld(name) {
    if (world && world.getAttribute('data-world') !== name) world.setAttribute('data-world', name);
    if (body.getAttribute('data-world') !== name) body.setAttribute('data-world', name);
  }
  function findHere() {
    var line = window.innerHeight * 0.42;
    var found = stations[0];
    for (var i = 0; i < stations.length; i++) {
      if (stations[i].getBoundingClientRect().top <= line) found = stations[i];
      else break;
    }
    if (found === here) return;
    if (here) {
      here.classList.remove('is-here');
      var old = dots[here.id];
      if (old) old.removeAttribute('aria-current');
    }
    here = found;
    here.classList.add('is-here');
    var dot = dots[here.id];
    if (dot) dot.setAttribute('aria-current', 'location');
    setWorld(here.getAttribute('data-world') || 'pasting');
    if (still.matches) restLight();
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      findHere();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  findHere();

  // The relay's light: it runs station to station along the thread by itself.
  function knotY(li) {
    var dot = li.querySelector('.knot-dot');
    var a = (dot || li).getBoundingClientRect();
    var b = way.getBoundingClientRect();
    return a.top - b.top + a.height / 2;
  }
  function relayStations() {
    return stations.filter(function (s) { return s.getAttribute('data-world') === 'relay'; });
  }
  var step = 0;
  function moveLight(li) {
    if (light && way && li) light.style.transform = 'translateY(' + Math.round(knotY(li)) + 'px)';
  }
  function restLight() {
    var list = relayStations();
    if (!list.length) return;
    moveLight(list.indexOf(here) >= 0 ? here : list[list.length - 1]);
  }
  function runLight() {
    if (still.matches || document.hidden || body.getAttribute('data-world') !== 'relay') return;
    var list = relayStations();
    if (!list.length) return;
    step = (step + 1) % list.length;
    moveLight(list[step]);
  }
  restLight();
  window.setInterval(runLight, 2600);

  // Each station is one screen with its cards showing (docs/steps/02b).
  // Here: the dots under the cards, the Back and On buttons, and the keys.
  function cardsOf(li) { return li.querySelector('[data-station-cards]'); }
  function cardIndex(row) {
    var cards = row.children;
    if (!cards.length) return 0;
    var left = row.getBoundingClientRect().left;
    var best = 0;
    var bestGap = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var gap = Math.abs(cards[i].getBoundingClientRect().left - left);
      if (gap < bestGap) { bestGap = gap; best = i; }
    }
    return best;
  }
  function update(li) {
    var row = cardsOf(li);
    if (!row) return;
    var n = row.children.length;
    var i = cardIndex(row);
    for (var c = 0; c < n; c++) {
      var card = row.children[c];
      card.classList.toggle('is-shown', c === i);
      card.classList.toggle('has-more', card.scrollHeight - card.scrollTop - card.clientHeight > 4);
    }
    var pips = li.querySelectorAll('.pips span');
    for (var p = 0; p < pips.length; p++) pips[p].classList.toggle('on', p === i);
    var count = li.querySelector('.card-count');
    var text = n === 1 ? 'One card' : 'Card ' + (i + 1) + ' of ' + n;
    if (count && count.textContent !== text) count.textContent = text;
    var back = li.querySelector('[data-step="-1"]');
    var on = li.querySelector('[data-step="1"]');
    if (back) back.disabled = i === 0;
    if (on) on.disabled = i >= n - 1;
  }
  function goTo(li, i) {
    var row = cardsOf(li);
    if (!row) return;
    var cards = row.children;
    i = Math.max(0, Math.min(cards.length - 1, i));
    row.scrollTo({ left: cards[i].offsetLeft - row.firstElementChild.offsetLeft, behavior: behaviour() });
  }

  stations.forEach(function (li) {
    var row = cardsOf(li);
    if (!row) return;
    var many = row.children.length > 1;
    Array.prototype.forEach.call(li.querySelectorAll('[data-step]'), function (b) {
      if (many) b.hidden = false;
      b.addEventListener('click', function () {
        goTo(li, cardIndex(row) + Number(b.getAttribute('data-step')));
      });
    });
    var waiting = null;
    var later = function () {
      if (waiting) return;
      waiting = window.requestAnimationFrame(function () {
        waiting = null;
        update(li);
      });
    };
    row.addEventListener('scroll', later, { passive: true });
    Array.prototype.forEach.call(row.children, function (card) {
      card.addEventListener('scroll', later, { passive: true });
    });
    window.addEventListener('resize', later);
    update(li);
  });
  thread.setAttribute('data-ready', '');

  // Travel by the arrow keys, from inside a station: Left and Right go card
  // to card; Up and Down go station to station.
  function goStation(from, step) {
    var i = stations.indexOf(from) + step;
    if (i < 0 || i >= stations.length) return false;
    var row = cardsOf(stations[i]);
    if (row) row.focus({ preventScroll: true });
    stations[i].scrollIntoView({ block: 'start', behavior: behaviour() });
    return true;
  }
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var el = document.activeElement;
    if (!el || !thread.contains(el)) return;
    var li = el.closest('[data-station]');
    if (!li) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var down = e.key === 'ArrowDown';
      // A card longer than the screen reads on first (leg 8, the walk): Down
      // shows the rest of the card, and only at its end goes to the next station.
      var cards = cardsOf(li);
      var card = cards && cards.children[cardIndex(cards)];
      if (card && card.scrollHeight - card.clientHeight > 4) {
        var left = down ? card.scrollHeight - card.clientHeight - card.scrollTop : card.scrollTop;
        if (left > 4) {
          e.preventDefault();
          card.scrollBy({ top: (down ? 1 : -1) * Math.min(left, Math.round(card.clientHeight * 0.8)), behavior: behaviour() });
          return;
        }
      }
      if (goStation(li, down ? 1 : -1)) e.preventDefault();
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      var row = cardsOf(li);
      if (!row || row.children.length < 2) return;
      e.preventDefault();
      goTo(li, cardIndex(row) + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
