// Qrious Coding: the thread (leg 2, docs/PLAN.md, section 3).
// Everything here is an extra. With scripts off every station still opens
// (each is a details element), the map still works and every station has its
// own page. Nothing is stored and nothing is sent anywhere.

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

  // A station opens in place; closing it puts you back where you were.
  function cardsOf(details) { return details.querySelector('[data-station-cards]'); }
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
  function update(details) {
    var row = cardsOf(details);
    if (!row) return;
    var n = row.children.length;
    var i = cardIndex(row);
    var count = details.querySelector('.card-count');
    if (count) count.textContent = n === 1 ? 'One card' : 'Card ' + (i + 1) + ' of ' + n;
    var back = details.querySelector('[data-step="-1"]');
    var on = details.querySelector('[data-step="1"]');
    if (back) back.disabled = i === 0;
    if (on) on.disabled = i >= n - 1;
  }
  function goTo(details, i) {
    var row = cardsOf(details);
    if (!row) return;
    var cards = row.children;
    i = Math.max(0, Math.min(cards.length - 1, i));
    var target = cards[i];
    row.scrollTo({ left: target.offsetLeft - row.firstElementChild.offsetLeft, behavior: behaviour() });
  }
  function close(details) {
    var y = details._openedAt;
    details.open = false;
    if (typeof y === 'number') window.scrollTo({ top: y, behavior: 'auto' });
    var summary = details.querySelector('summary');
    if (summary) summary.focus({ preventScroll: true });
  }

  stations.forEach(function (li) {
    var details = li.querySelector('details');
    if (!details) return;
    var row = cardsOf(details);
    var many = row && row.children.length > 1;
    Array.prototype.forEach.call(details.querySelectorAll('[data-step]'), function (b) {
      if (many) b.hidden = false;
      b.addEventListener('click', function () {
        goTo(details, cardIndex(row) + Number(b.getAttribute('data-step')));
      });
    });
    var closer = details.querySelector('[data-close]');
    if (closer) {
      closer.hidden = false;
      closer.addEventListener('click', function () { close(details); });
    }
    details.querySelector('summary').addEventListener('click', function (e) {
      if (details.open) {
        e.preventDefault();
        close(details);
      }
    });
    details.addEventListener('toggle', function () {
      if (details.open) {
        details._openedAt = window.scrollY;
        update(details);
      }
      onScroll();
      if (still.matches) restLight();
    });
    if (row) {
      var waiting = null;
      row.addEventListener('scroll', function () {
        if (waiting) return;
        waiting = window.requestAnimationFrame(function () {
          waiting = null;
          update(details);
        });
      }, { passive: true });
    }
  });

  // Travel by the arrow keys: Up and Down go station to station from a knot;
  // Left and Right go card to card in an open station; Escape closes it.
  function summaries() {
    return stations.map(function (s) { return s.querySelector('summary'); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var el = document.activeElement;
    if (!el || !thread.contains(el)) return;
    var details = el.closest('details');
    if (e.key === 'Escape' && details && details.open) {
      e.preventDefault();
      close(details);
      return;
    }
    if (el.tagName === 'SUMMARY' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      var list = summaries();
      var i = list.indexOf(el) + (e.key === 'ArrowDown' ? 1 : -1);
      if (i < 0 || i >= list.length) return;
      e.preventDefault();
      list[i].focus({ preventScroll: true });
      list[i].scrollIntoView({ block: 'center', behavior: behaviour() });
      return;
    }
    if (details && details.open && el.tagName !== 'SUMMARY' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      var row = cardsOf(details);
      if (!row || row.children.length < 2) return;
      e.preventDefault();
      goTo(details, cardIndex(row) + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
