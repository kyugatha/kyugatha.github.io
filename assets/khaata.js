/* Account: login, profile, orders, referral code */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, me = null, gid = '', mode = 'login', gOn = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function api(p, d) {
    return fetch('/api/' + p, d ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) } : {}).then(function (r) {
      return r.json().catch(function () { throw new Error('Account abhi khul nahi raha. Thodi der baad koshish kijiye.'); }).then(function (o) { if (!r.ok) throw new Error(o.galti || 'Kuch atak gaya.'); return o; });
    }, function () { throw new Error('Internet nahi mil raha. Dobara koshish kijiye.'); });
  }
  var HAAL = { check: 'Payment ka jawab WhatsApp par milega', 'ho-gaya': 'Payment mil gayi, ZIP WhatsApp par', 'nahi-mila': 'Payment nahi mili, WhatsApp par likhiye' };
  function lagao(o) {
    if ('google' in o) gid = o.google; me = o.user; var b = $('kh-btn');
    b.classList.toggle('andar', !!me); $('kh-ak').textContent = me ? me.naam.trim().charAt(0).toUpperCase() : ''; b.setAttribute('aria-label', me ? 'Aapka account, ' + me.naam : 'Login ya account');
    $('kh-login').hidden = !!me; $('kh-prof').hidden = !me; $('kh-g').hidden = !gid;
    if (!me) { google(); return; }
    $('kh-naam').textContent = me.naam; $('kh-pata').textContent = me.pata; $('kh-m').hidden = !me.maalik;
    var L = $('kh-or'), os = o.orders || []; L.textContent = ''; $('kh-khaali').hidden = !!os.length;
    os.forEach(function (x) {
      var li = el('li'), a = el('div'); a.appendChild(el('b', '', x.pack)); a.appendChild(el('span', '', x.num + ', ' + new Date(x.bana * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })));
      li.appendChild(a); li.appendChild(el('strong', '', '₹' + x.amount)); li.appendChild(el('em', x.haal, HAAL[x.haal] || x.haal)); L.appendChild(li);
    });
    var ok = os.filter(function (x) { return x.haal !== 'nahi-mila'; }), k = ok.filter(function (x) { return x.haal === 'ho-gaya'; })[0] || ok[ok.length - 1];
    $('kh-code').hidden = !k; $('kh-band').hidden = !!k;
    if (k) { var c = window.kgCode.banao(k.num.slice(3)); $('kh-c').textContent = c; $('kh-wa').href = window.kgCode.bhejo(c); $('kh-cn').textContent = k.haal === 'ho-gaya' ? 'Chalu hai. Dost ko har pack par ₹50 kam lagenge.' : 'Payment verify hote hi chalu ho jayega. Dost ko har pack par ₹50 kam lagenge.'; }
  }
  function badlo(m) {
    mode = m; var n = m === 'naya'; $('kh-t1').setAttribute('aria-pressed', String(!n)); $('kh-t2').setAttribute('aria-pressed', String(n)); $('kh-nd').hidden = !n; $('kh-e').textContent = '';
    $('kh-ok').querySelector('.tx').textContent = n ? 'Account banayein' : 'Login karein'; $('kh-pl').textContent = n ? '6 ank ka PIN banaiye' : 'Aapka 6 ank ka PIN'; $('kh-pin').autocomplete = n ? 'new-password' : 'current-password'; $('kh-ph').textContent = n ? 'Ise yaad rakhiye. Bank ya UPI wala PIN mat rakhiye.' : 'Wahi PIN jo aapne account banate waqt rakha tha.';
  }
  $('kh-t1').addEventListener('click', function () { badlo('login'); }); $('kh-t2').addEventListener('click', function () { badlo('naya'); });
  $('kh-f').addEventListener('submit', function (e) {
    e.preventDefault(); var b = $('kh-ok'); if (b.disabled) return; b.disabled = true; $('kh-e').textContent = '';
    api(mode, { naam: $('kh-n').value, phone: $('kh-no').value, pin: $('kh-pin').value }).then(function (o) { $('kh-pin').value = ''; lagao(o); window.kgToast('Namaste ' + o.user.naam); }, function (x) { $('kh-e').textContent = x.message; }).then(function () { b.disabled = false; });
  });
  $('kh-out').addEventListener('click', function () { api('logout', {}).then(lagao, function (x) { window.kgToast(x.message); }); });
  var pakka = 0; $('kh-del').addEventListener('click', function () {
    if (!pakka) { pakka = setTimeout(function () { pakka = 0; $('kh-del').textContent = 'Account hataayein'; }, 5000); this.textContent = 'Pakka? Ek baar aur dabaiye'; return; }
    clearTimeout(pakka); pakka = 0; this.textContent = 'Account hataayein'; api('hatao', {}).then(function (o) { lagao(o); window.kgToast('Account hata diya.'); }, function (x) { window.kgToast(x.message); });
  });
  function google() {
    if (!gid || gOn || document.documentElement.dataset.page !== 'account') return; gOn = true;
    var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onerror = function () { gOn = false; };
    s.onload = function () { window.google.accounts.id.initialize({ client_id: gid, callback: function (r) { api('google', { credential: r.credential }).then(lagao, function (x) { $('kh-e').textContent = x.message; }); } }); window.google.accounts.id.renderButton($('kh-gb'), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(340, $('kh-gb').offsetWidth || 300) }); };
    document.head.appendChild(s);
  }
  function maalik() {
    api('maalik').then(function (o) {
      var L = $('kh-ml'); L.textContent = ''; if (!o.orders.length) L.appendChild(el('li', '', 'Abhi koi order nahi.'));
      o.orders.forEach(function (x) {
        var li = el('li'), a = el('div'); a.appendChild(el('b', '', x.num + ', ' + x.pack + ', ₹' + x.amount)); a.appendChild(el('span', '', x.naam + ', ' + (x.phone || x.email || '') + (x.ref ? ', code ' + x.ref : ''))); li.appendChild(a);
        var s = document.createElement('select'); s.setAttribute('aria-label', x.num + ' ka haal'); [['check', 'Check karna hai'], ['ho-gaya', 'Payment mil gayi'], ['nahi-mila', 'Payment nahi mili']].forEach(function (q) { var p = el('option', '', q[1]); p.value = q[0]; p.selected = q[0] === x.haal; s.appendChild(p); });
        s.addEventListener('change', function () { api('haal', { id: x.id, haal: s.value }).then(function () { window.kgToast(x.num + ' badal gaya.'); }, function (e) { window.kgToast(e.message); }); }); li.appendChild(s); L.appendChild(li);
      });
    }, function (x) { window.kgToast(x.message); });
  }
  $('kh-md').addEventListener('click', maalik);
  document.addEventListener('kg:page', function (e) { if (e.detail === 'account' && !me) google(); });
  /* khareedte waqt login ho to order apne aap khaate mein */
  window.kgOrder = function (order, pack, ref) { if (me) api('order', { order: order, pack: pack, ref: ref }).then(lagao, function () {}); };
  badlo('login'); api('me').then(lagao, function () { $('kh-e').textContent = ''; });
})();
