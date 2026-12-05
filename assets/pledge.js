/* Qrious Coding: the pledge's copy and share keys (brief 12).
   Loaded by the pledge's own page only. It keeps nothing and sends nothing:
   Copy puts words on this device's clipboard, Share opens this device's own
   share menu. With scripts off the keys stay hidden and the words show as text. */
(function () {
  'use strict';
  var root = document.querySelector('[data-pledge-take]');
  if (!root) return;
  var said = root.querySelector('[data-pledge-said]');
  var say = function (words) {
    if (said) said.textContent = words;
  };

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error('copy'));
    });
  }

  root.querySelectorAll('[data-pledge-copy]').forEach(function (button) {
    var source = document.getElementById(button.getAttribute('data-pledge-copy'));
    if (!source) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      copyText(source.textContent.trim()).then(
        function () {
          say('Copied. Paste it into your project.');
        },
        function () {
          say('This browser would not copy. Select the words above and copy them by hand.');
        },
      );
    });
  });

  var share = root.querySelector('[data-pledge-share]');
  if (share) {
    var address = share.getAttribute('data-address');
    var words = share.getAttribute('data-words');
    share.hidden = false;
    share.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: 'Code for humanity', text: words, url: address }).catch(function () {});
        return;
      }
      copyText(words + ' ' + address).then(
        function () {
          say('The address is copied. Paste it wherever you want to share it.');
        },
        function () {
          say('This browser would not copy. The address is ' + address);
        },
      );
    });
  }
})();
