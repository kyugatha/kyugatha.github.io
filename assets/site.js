/* ===================== YAHAN BADLEIN =====================
   Link aate hi quotes ke beech daalein. Jab tak khaali hai,
   button par "jald" wala message dikhega. */
var LINKS = {
  facebook:  'https://www.facebook.com/profile.php?id=61596124123358',   // Facebook page
  skill3d:   '',   // 3D Horror, 399 ka payment link
  pro:       '',   // Pro, 699 ka payment link
  atoz:      '',   // A to Z Set, 999 ka payment link
  skill2d:   'files/kyu-gatha-2d-horror.zip',   // free 2D skill ki file
  skillmyth: 'files/kyu-gatha-mythology.zip'    // free mythology skill ki file
};
/* WhatsApp number daalte hi khareedne wale button chalu ho jaate hain.
   Desh ka code ke saath, bina + ke. Jaise 91XXXXXXXXXX. UPI ID aur QR index.html mein hain. */
var PAY = { whatsapp: '919816511720' };
/* Referral code se kitne rupaye kam */
var REF_OFF = 50;
/* Nakal rokne ke liye: website sirf in pato par chalti hai, baaki sab yahan bhej diye jaate hain.
   Naya domain lein to uska naam yahan zaroor jodein. */
var ASLI = /(^|\.)kyugatha\.workers\.dev$|^localhost$|^127\.|claude|anthropic/i;
if (location.hostname && !ASLI.test(location.hostname)) location.replace('https://kyugatha-github-io.kyugatha.workers.dev/');
/* GitHub Pages par dukaan chalana mana hai, isliye wahan khareedne wale button band rehte hain. */
if (/\.github\.io$/.test(location.hostname)) PAY.whatsapp = '';
/* ========================================================= */

/* Kyu Gatha: page badalna, back / forward / refresh, chalte buttons, packs, copy */
(function () {
  'use strict';

  var TITLES = {
    home: 'Kyu Gatha | Horror aur mythology video banane ki skills',
    free: 'Free skills | Kyu Gatha',
    mythology: 'Mythology: sab kuch free | Kyu Gatha',
    d2: '2D Horror, free | Kyu Gatha',
    d3: '3D Horror packs | Kyu Gatha',
    account: 'Aapka account | Kyu Gatha',
    legal: 'Terms, privacy aur refund | Kyu Gatha'
  };
  /* har # kis page par khulta hai. Purane link bhi chalte rahein. */
  var PAGE = {
    home: 'home', reels: 'home', creators: 'home', brands: 'home', about: 'home', sawaal: 'home', machine: 'home', skills: 'home', store: 'home',
    free: 'free', jodein: 'free', jald: 'free', request: 'free', thumbnail: 'free', growth: 'free', trial: 'free',
    mythology: 'mythology', mskill: 'mythology', script: 'mythology', awaaz: 'mythology', master: 'mythology', styles: 'mythology', caption: 'mythology', zaroori: 'mythology',
    'horror-2d': 'd2',
    'horror-3d': 'd3', horror: 'd3', packs: 'd3', skill3d: 'd3', pro: 'd3', kit: 'd3', atoz: 'd3', bundle: 'd3', dost: 'd3', tulna: 'd3',
    account: 'account', login: 'account',
    legal: 'legal', terms: 'legal', privacy: 'legal', refund: 'legal', referral: 'legal', copyright: 'legal'
  };
  var SCROLL_TO = { skills: 'creators', store: 'creators', request: 'jald', thumbnail: 'jald', growth: 'jald', trial: 'jald', skill3d: 'pack-skill3d', pro: 'pack-pro', kit: 'pack-pro', atoz: 'pack-atoz', bundle: 'pack-atoz' };

  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement; root.classList.add('js');
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var store = {
    get: function (k, d) { try { var v = sessionStorage.getItem('kg_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { sessionStorage.setItem('kg_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- toast ---------- */
  var toastEl = $('toast'), toastT;
  function toast(m) {
    toastEl.textContent = m; toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }
  window.kgToast = toast;

  /* ---------- buttons: ungli jahan lagi, roshni wahin se ---------- */
  var last = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  function lit(b, x, y) {
    var r = b.getBoundingClientRect();
    b.style.setProperty('--x', (x - r.left) + 'px'); b.style.setProperty('--y', (y - r.top) + 'px');
    b.classList.remove('lit'); void b.offsetWidth; b.classList.add('lit');
    clearTimeout(b._l); b._l = setTimeout(function () { b.classList.remove('lit'); }, 640);
  }
  document.addEventListener('pointerdown', function (e) {
    last = { x: e.clientX, y: e.clientY };
    var b = e.target.closest('.btn,.icon,.moon,.tags button');
    if (b && !b.disabled) lit(b, e.clientX, e.clientY);
  }, { passive: true, capture: true });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var a = document.activeElement; if (!a || !a.getBoundingClientRect) return;
    var r = a.getBoundingClientRect(); last = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    if (a.matches('.btn,.icon,.moon')) lit(a, last.x, last.y);
  });

  /* ---------- jab cheez screen par aaye ---------- */
  function seen(el) {
    el.classList.add('seen');
    if (el.classList.contains('btn')) setTimeout(function () { el.classList.remove('seen'); }, 1300);
  }
  var watch = $$('.cl,.btn,.milega');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { seen(e.target); io.unobserve(e.target); } }); }, { threshold: .2 });
    watch.forEach(function (el) { io.observe(el); });
  } else watch.forEach(seen);

  /* ---------- video: dikhe to chale, warna ruke ---------- */
  var vids = $$('video[data-loop]');
  function play(v) { if (v._band || RM.matches) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (vids.length && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? play(e.target) : e.target.pause(); }); }, { threshold: .15 });
    vids.forEach(function (v) { v.muted = true; vio.observe(v); });
  }
  $$('.rok').forEach(function (b) {
    var v = b.parentNode.querySelector('video');
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      v._band = !v.paused; if (v.paused) { v._band = false; v.play(); } else v.pause();
      b.setAttribute('aria-label', v._band ? 'Chalayein' : 'Rokein');
      b.innerHTML = v._band ? '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    });
  });

  /* ---------- page badalna ---------- */
  var cur = 0, max = 0, pos = {}, pts = {};
  var back = $('nav-back'), fwd = $('nav-fwd'), ref = $('nav-refresh');
  function here() {
    var h = (location.hash || '').slice(1);
    try { h = decodeURIComponent(h); } catch (e) {}
    return PAGE[h] ? h : 'home';
  }
  function save() { store.set('max', max); store.set('pos', pos); store.set('pts', pts); }
  function onoff(b, off) { var was = b.disabled; b.disabled = off; if (was && !off && ready) { b.classList.add('jaga'); setTimeout(function () { b.classList.remove('jaga'); }, 950); } }
  var ready = false, shown = '';
  function buttons() {
    onoff(back, cur === 0 && PAGE[here()] === 'home');
    onoff(fwd, cur >= max);
  }
  function show(h, y, smooth) {
    var page = PAGE[h] || 'home';
    $$('.view').forEach(function (v) { v.hidden = v.id !== 'view-' + page; });
    root.dataset.page = page; document.title = TITLES[page];
    var id = SCROLL_TO[h] || h, target = id !== 'home' && !document.getElementById('view-' + id) && id !== 'horror-2d' && id !== 'horror-3d' && id !== 'horror' ? $(id) : null;
    if (typeof y === 'number') window.scrollTo(0, y);
    else if (target) target.scrollIntoView(smooth && !RM.matches ? { behavior: 'smooth' } : undefined);
    else window.scrollTo(smooth && !RM.matches ? { top: 0, behavior: 'smooth' } : { top: 0 });
    buttons();
    if (shown !== page) { shown = page; document.dispatchEvent(new CustomEvent('kg:page', { detail: page })); }
  }
  /* page usi jagah se khulta hai jahan aapne chhua, aur wahin band hota hai */
  function render(h, y, kind, pt) {
    var same = shown === (PAGE[h] || 'home');
    if (same || !kind || !document.startViewTransition || RM.matches || document.hidden) { show(h, y, same && kind === 'in'); return; }
    pt = pt || { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    root.dataset.vt = kind; root.style.setProperty('--px', pt.x + 'px'); root.style.setProperty('--py', pt.y + 'px');
    var t = document.startViewTransition(function () { show(h, y); });
    var clean = function () { delete root.dataset.vt; }; t.finished.then(clean, clean); if (t.ready && t.ready.catch) t.ready.catch(function () {});
  }
  function go(h) {
    if (h === here() && location.hash) { render(h, undefined, 'in'); return; }
    pos[cur] = window.scrollY; cur += 1; max = cur; pts[cur] = { x: last.x, y: last.y }; save();
    history.pushState({ kg: cur }, '', '#' + h);
    render(h, undefined, 'in', pts[cur]);
  }
  window.addEventListener('popstate', function (e) {
    pos[cur] = window.scrollY;
    if (e.state && typeof e.state.kg === 'number') {
      var was = cur; cur = e.state.kg; save();
      if (cur < was) render(here(), pos[cur] || 0, 'out', pts[was]); else render(here(), pos[cur] || 0, 'in', pts[cur]);
    } else {
      cur += 1; max = cur; save(); history.replaceState({ kg: cur }, ''); render(here());
    }
  });
  function focusPage() { var v = document.querySelector('.view:not([hidden])'); v.tabIndex = -1; v.focus({ preventScroll: true }); }
  document.addEventListener('click', function (ev) {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    var a = ev.target.closest('a[href^="#"]'); if (!a) return;
    var h = a.getAttribute('href').slice(1);
    if (h === 'main') { ev.preventDefault(); focusPage(); return; }
    if (!PAGE[h]) return;
    ev.preventDefault();
    var btn = a.classList.contains('btn') && !RM.matches;
    if (btn) setTimeout(function () { go(h); focusPage(); }, 150); else { go(h); focusPage(); }
  });

  back.addEventListener('click', function () {
    if (cur > 0) { history.back(); return; }
    var h = here(); if (PAGE[h] === 'home') return;
    /* seedhe andar ke page par aaye the: back se home, forward se wapas yahin */
    pos[1] = window.scrollY; pos[0] = 0; pts[1] = { x: last.x, y: last.y };
    history.replaceState({ kg: 0 }, '', '#home'); history.pushState({ kg: 1 }, '', '#' + h);
    cur = 1; max = 1; save(); history.back();
  });
  fwd.addEventListener('click', function () { if (cur < max) history.forward(); });
  ref.addEventListener('click', function () { ref.classList.add('ghoom'); setTimeout(function () { location.reload(); }, 380); });
  window.addEventListener('pagehide', function () { pos[cur] = window.scrollY; save(); });

  /* ---------- khareedna: QR ya UPI ID, phir WhatsApp ---------- */
  var RATE = { skill3d: ['3D Horror', 399], pro: ['Pro', 699], atoz: ['A to Z', 999] };
  var PT = { 1: 'Aapka order', qr: 'QR scan kijiye', upi: 'UPI ID par bhejiye', ss: 'Screenshot bhejiye', zip: 'ZIP WhatsApp par aayegi' };
  var box = $('pay'), ps = '1', how = 'qr', order = '', packK = '', item = null, ref2 = '', due = 0;
  function shareText(c) { return 'https://wa.me/?text=' + encodeURIComponent('Kyu Gatha ke horror pack par ₹' + REF_OFF + ' kam karne ka code: ' + c + '\n\nhttps://kyugatha-github-io.kyugatha.workers.dev/#horror-3d'); }
  window.kgCode = { bhejo: shareText };
  function daam() {
    due = item[1] - (ref2 ? REF_OFF : 0); $$('[data-p=rs]', box).forEach(function (e) { e.textContent = due; });
    $('pay-s').hidden = !ref2; $('pay-s').textContent = '₹' + item[1];
  }
  /* code server se jaancha jaata hai. Ek order par ek hi code, par wahi code kitne bhi orders par chal sakta hai. */
  $('pay-ra').addEventListener('click', function () {
    var v = $('pay-rc').value.trim(), e = $('pay-re'), b = this, mera = order; if (b.disabled) return;
    ref2 = ''; daam(); e.className = 'er'; if (!v) { e.textContent = ''; return; }
    b.disabled = true; e.textContent = 'Dekh rahe hain...'; e.className = 'er ok';
    fetch('/api/code', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: v }) }).then(function (r) { return r.json(); }).then(function (o) {
      if (mera !== order || ps !== '1') return; if (!o.code) { e.className = 'er'; e.textContent = o.galti || 'Code nahi laga. Dobara koshish kijiye.'; return; }
      ref2 = o.code; $('pay-rc').value = ref2; e.textContent = 'Code lag gaya, ₹' + REF_OFF + ' kam ho gaye.'; daam();
    }, function () { if (mera === order) { e.className = 'er'; e.textContent = 'Internet nahi mil raha. Dobara koshish kijiye.'; } }).then(function () { b.disabled = false; });
  });
  $('pay-rc').addEventListener('input', function () { if (ref2 && this.value.trim().toUpperCase() !== ref2) { ref2 = ''; daam(); $('pay-re').textContent = ''; } });
  $('pay-rc').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('pay-ra').click(); } });
  function payGo(k) {
    if (k === 'qr' || k === 'upi') how = k; ps = k;
    $$('[data-s]', box).forEach(function (s) { s.hidden = s.dataset.s !== k; });
    $$('.pk3 li', box).forEach(function (l, i) { l.classList.toggle('on', i <= (k === 'zip' ? 2 : k === 'ss' ? 1 : 0)); });
    $('pay-t').textContent = PT[k]; $('pay-b').style.visibility = k === '1' ? 'hidden' : ''; box.scrollTop = 0; $('pay-t').focus({ preventScroll: true });
  }
  function payOpen(k) {
    item = RATE[k]; packK = k; order = 'KG-' + (1000 + Math.floor(Math.random() * 9000));
    ref2 = ''; $('pay-rc').value = ''; $('pay-re').textContent = ''; daam(); var mc = window.kgMera || ''; $('pay-ap').hidden = !mc; $('pay-na').hidden = !!mc; $('pay-mc').textContent = mc; $('pay-share').href = shareText(mc); $$('[data-p=naam]', box).forEach(function (e) { e.textContent = item[0]; });
    $('pay-on').textContent = order; $('pay-utr').value = ''; $('pay-e').textContent = '';
    if (/^\d{11,15}$/.test(PAY.whatsapp)) $('pay-no').textContent = 'Number: +91 ' + PAY.whatsapp.slice(2) + '.';
    if (box.showModal) box.showModal(); else box.setAttribute('open', ''); payGo('1');
  }
  function payBand() { if (box.close) box.close(); else box.removeAttribute('open'); }
  $$('[data-go]', box).forEach(function (b) { b.addEventListener('click', function () { payGo(b.dataset.go); }); });
  $('pay-b').addEventListener('click', function () { payGo(ps === 'zip' ? 'ss' : ps === 'ss' ? how : '1'); });
  $('pay-x').addEventListener('click', payBand); $('pay-na').querySelector('a').addEventListener('click', payBand); $('pay-ok').addEventListener('click', payBand);
  box.addEventListener('click', function (e) { if (e.target === box) payBand(); });
  window.addEventListener('popstate', function () { if (box.open) payBand(); });
  $('pay-utr').addEventListener('input', function () { this.value = this.value.replace(/\D/g, ''); $('pay-e').textContent = ''; });
  function wa(a, e, u) {
    if (!/^\d{11,15}$/.test(PAY.whatsapp)) { e.preventDefault(); $('pay-e').textContent = 'Ye preview hai. WhatsApp number judte hi yahan se chat khulegi.'; return; }
    a.href = 'https://wa.me/' + PAY.whatsapp + '?text=' + encodeURIComponent('Namaste Kyu Gatha, maine payment kar di hai.\n\nOrder: ' + order + '\nPack: ' + item[0] + '\nAmount: ₹' + due + (ref2 ? '\nReferral code: ' + ref2 + ' (₹' + REF_OFF + ' kam)' : '') + (u ? '\nUTR: ' + u : '\n\nPayment ka screenshot bhej raha/rahi hoon.'));
    if (window.kgOrder) window.kgOrder(order, packK, ref2);
    setTimeout(function () { payGo('zip'); }, 700);
  }
  $('pay-wa').addEventListener('click', function (e) { var u = $('pay-utr').value; $('pay-e').textContent = ''; wa(this, e, u.length === 12 ? u : ''); });
  $('pay-wu').addEventListener('click', function (e) {
    var u = $('pay-utr').value;
    if (u.length !== 12) { e.preventDefault(); $('pay-e').textContent = 'UTR number poore 12 ank ka hota hai. Na mile to screenshot bhej dijiye.'; $('pay-utr').focus(); return; }
    wa(this, e, u);
  });
  $('pay-w').addEventListener('click', function () { payGo(how); });

  /* ---------- LINKS: payment, free file, facebook ---------- */
  $$('[data-link]').forEach(function (a) {
    var u = LINKS[a.dataset.link], t = a.querySelector('.tx');
    if (!u && PAY.whatsapp && RATE[a.dataset.link]) {
      if (t) t.textContent = a.dataset.on; a.removeAttribute('target'); a.href = '#horror-3d'; a.setAttribute('role', 'button');
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); payOpen(a.dataset.link); }); return;
    }
    if (u) {
      a.href = u; if (a.dataset.on && t) t.textContent = a.dataset.on;
      if (/\.(zip|skill)$/i.test(u)) { a.setAttribute('download', ''); a.addEventListener('click', function () { toast('Download shuru. Ab ise Claude mein jodiye.'); }); } else { a.target = '_blank'; a.rel = 'noopener'; }
    } else if (a.dataset.msg) a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toast(a.dataset.msg); });
  });
  $$('.moon').forEach(function (m) { m.addEventListener('click', function () { toast(m.querySelector('b').textContent + ' jald aa raha hai.'); }); });

  /* ---------- copy ---------- */
  function oldCopy(text) {
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', '');
    t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok;
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-copy]'); if (!b) return;
    var el = $(b.getAttribute('data-copy')); if (!el) return;
    var text = el.tagName === 'TEXTAREA' ? el.value : el.textContent, tx = b.querySelector('.tx'), label = b.dataset.label || tx.textContent; b.dataset.label = label;
    function done() {
      tx.textContent = 'Copy ho gaya'; b.classList.add('done'); toast(b.getAttribute('data-msg') || 'Copy ho gaya. Ab Claude mein paste karein.');
      clearTimeout(b._c); b._c = setTimeout(function () { tx.textContent = label; b.classList.remove('done'); }, 2000);
    }
    function fail() { if (oldCopy(text)) done(); else toast('Copy nahi hua. Text ko dabakar select karein.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail); else fail();
  });

  /* ---------- docks: neeche saare page, mythology mein upar uske hisse ---------- */
  function move(dock, k) {
    var links = $$('a', dock), t = dock.querySelector('.thumb');
    links.forEach(function (a, i) { a.classList.toggle('on', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (k < 0) { t.style.opacity = 0; return; } t.style.opacity = 1;
    t.style.width = links[k].offsetWidth + 'px'; t.style.transform = 'translateX(' + links[k].offsetLeft + 'px)';
  }
  var sub = $('dock'), dockM = $('maindock'), lastY = 0;
  var subSecs = $$('a', sub).map(function (a) { return $(a.getAttribute('href').slice(1)); });
  var pages = $$('a', dockM).map(function (a) { return a.dataset.pg.split(' '); });
  function mark() {
    var page = root.dataset.page, line = window.innerHeight * .42, k = 0, y = window.scrollY;
    if (page === 'mythology') { subSecs.forEach(function (s, i) { if (s.getBoundingClientRect().top < line) k = i; }); move(sub, k); }
    var want = page;
    if (page === 'home') [['reels', 'reels'], ['machine', 'machine'], ['brands', 'brands']].forEach(function (q) { var r = $(q[0]).getBoundingClientRect(); if (r.top < line && r.bottom > line) want = q[1]; });
    k = -1; pages.forEach(function (p, i) { if (p.indexOf(want) > -1) k = i; }); move(dockM, k);
    /* neeche jao: dock ek button ban jata hai. Upar aao: poora khul jata hai. */
    var end = document.documentElement.scrollHeight - window.innerHeight; y = Math.max(0, Math.min(y, end));
    if (y < 120) gol(false); else if (y - lastY > 8 && !dockM.contains(document.activeElement)) gol(true); else if (lastY - y > 6) gol(false);
    if (Math.abs(y - lastY) > 6) lastY = y;
  }
  var dockB = $('dockbtn'), khola = 0;
  function gol(on) {
    if (on && Date.now() - khola < 700) return; if (dockM.classList.contains('gol') === on) return;
    dockM.classList.toggle('gol', on); dockB.classList.toggle('on', on); dockB.tabIndex = on ? 0 : -1; dockB.setAttribute('aria-expanded', String(!on)); dockM.inert = on;
  }
  dockB.addEventListener('click', function () { khola = Date.now(); gol(false); lastY = window.scrollY; });
  var tick = false;
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; mark(); }); } }, { passive: true });
  window.addEventListener('resize', mark); document.addEventListener('kg:page', function () { lastY = window.scrollY; khola = Date.now(); gol(false); requestAnimationFrame(mark); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(mark);

  /* ---------- shuruaat ---------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (history.state && typeof history.state.kg === 'number') {
    cur = history.state.kg; max = Math.max(cur, store.get('max', 0)); pos = store.get('pos', {}); pts = store.get('pts', {});
    render(here(), pos[cur] || undefined);
  } else { store.set('max', 0); store.set('pos', {}); store.set('pts', {}); history.replaceState({ kg: 0 }, ''); render(here()); }
  ready = true;
  /* prompts.js ke baad page ki lambai badalti hai, isliye jagah dobara lagao */
  var y0 = pos[cur], chhua = false;
  ['pointerdown', 'wheel', 'touchmove', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { chhua = true; }, { passive: true, once: true }); });
  function wapas() { if (chhua) return; if (history.state && y0) window.scrollTo(0, y0); else if (location.hash) show(here()); }
  document.addEventListener('DOMContentLoaded', wapas);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(wapas, 0); });
})();
