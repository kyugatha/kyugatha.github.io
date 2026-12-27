/* Laalten wala hero, chalte ank, kahani ki machine, aur referral code */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- laalten: ungli jahan, roshni wahan ---------- */
  var L = $('laalten'), im = L && L.querySelector('.lim');
  if (im) {
    var x = 62, y = 50, tx = x, ty = y, chhua = 0, on = true, raf = 0;
    var set = function () { im.style.setProperty('--lx', x.toFixed(2) + '%'); im.style.setProperty('--ly', y.toFixed(2) + '%'); };
    var idhar = function (e) {
      var r = im.getBoundingClientRect(); if (e.clientY > r.bottom + 40) return;
      tx = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); ty = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)); chhua = performance.now(); $('ish').classList.add('gaya');
      if (RM) { x = tx; y = ty; set(); }
    };
    L.addEventListener('pointermove', idhar, { passive: true }); L.addEventListener('pointerdown', idhar, { passive: true });
    L.addEventListener('touchmove', function (e) { idhar(e.touches[0]); }, { passive: true });
    var chal = function (t) {
      raf = 0; if (!on) return;
      if (t - chhua > 2600) { tx = 50 + Math.sin(t / 2100) * 36; ty = 50 + Math.sin(t / 1300) * 14; }
      var k = t - chhua > 2600 ? .03 : .16; x += (tx - x) * k; y += (ty - y) * k; set(); raf = requestAnimationFrame(chal);
    };
    set();
    if (!RM) {
      chhua = -9999; raf = requestAnimationFrame(chal);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (q) { on = q[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(chal); }).observe(im);
    }
  }

  /* ---------- ank jo chadhte hain ---------- */
  if (!RM && 'IntersectionObserver' in window) document.querySelectorAll('[data-gin]').forEach(function (b) {
    var n = +b.dataset.gin, d = String(n).indexOf('.') > -1 ? 1 : 0;
    var o = new IntersectionObserver(function (q) {
      if (!q[0].isIntersecting) return; o.disconnect(); var t0 = performance.now();
      (function f(t) { var k = Math.min(1, Math.max(0, (t - t0) / 1100)); k = 1 - Math.pow(1 - k, 3); b.textContent = (n * k).toFixed(d); if (k < 1) requestAnimationFrame(f); })(t0);
    }, { threshold: .5 }); o.observe(b);
  });

  /* ---------- kahani ki machine ---------- */
  var K = [
    ['Band padi aata chakki', 'Raat ka aakhri bus stop', 'Hostel ka kamra 13', 'Pahaad ki purani surang', 'Gaon ka khaali school', 'Raat ki train ka khaali dibba', 'Purani haveli ka aangan', 'Band cinema hall'],
    ['ek chaabi, jiska koi taala nahi', 'geeli chappal ki ek jodi', 'bina bijli ke bajta radio', 'apne aap hilta jhoola', 'kisi bachche ki cassette', 'ek aadhi jali chitthi', 'ulti chalti ghadi', 'ek purani family photo'],
    ['Teesri dastak par darwaaza mat kholna', 'Apna naam sunkar peeche mat mudna', 'Raat do baje ke baad ginti mat karna', 'Sheeshe mein teen second se zyada mat dekhna', 'Andhere mein jawab mat dena', 'Mehmaan se uska naam mat poochhna'],
    ['awaaz apni hi nikalti hai', 'photo mein ek chehra badh jaata hai', 'darwaaza andar se band milta hai', 'ginti mein ek insaan zyada nikalta hai', 'jo bacha raha tha, wahi mara hua tha', 'subah kisi ko wo jagah yaad nahi rehti']
  ], P = [0, 1, 2, 3].map(function (i) { return $('m' + i); }), cur = [0, 0, 0, 0], T = 0;
  function rakho(i) { P[i].textContent = K[i][cur[i]]; }
  function likho() {
    var a = K.map(function (l, i) { return l[cur[i]]; });
    $('mout').textContent = 'Is idea par ek horror reel ki kahani likho.\n\nJagah: ' + a[0] + '\nWahan milta hai: ' + a[1] + '\nNiyam: ' + a[2] + '\nPhir ek raat: ' + a[3] + '\n\nPehla vaakya hi hook ho. Beech mein ek mod aaye, aur ant mein ek sawaal chhoote. 60 se 90 second ki awaaz ke hisaab se likho, asaan Hindi mein. Pehle teen alag hook do, main ek chunoonga.';
  }
  function nayi(dheere) {
    clearInterval(T); var old = cur.slice();
    cur = K.map(function (l, i) { var n; do n = Math.floor(Math.random() * l.length); while (n === old[i]); return n; }); likho();
    if (RM || !dheere) { P.forEach(function (_, i) { rakho(i); }); return; }
    var t = 0; P.forEach(function (p) { p.parentNode.classList.add('ghoom2'); });
    T = setInterval(function () {
      t++; P.forEach(function (p, i) {
        if (t < 7 + i * 5) p.textContent = K[i][(t + i * 3) % K[i].length];
        else if (t === 7 + i * 5) { rakho(i); p.parentNode.classList.remove('ghoom2'); p.parentNode.classList.remove('ruka'); void p.offsetWidth; p.parentNode.classList.add('ruka'); }
      }); if (t > 23) clearInterval(T);
    }, 70);
  }
  if (P[0]) { nayi(false); $('ghuma').addEventListener('click', function () { nayi(true); }); }

  /* ---------- mera referral code ---------- */
  var on1 = $('d-on');
  if (on1) {
    var nikaalo = function () {
      var n = on1.value.replace(/\D/g, ''); $('d-e').textContent = '';
      if (n.length !== 4) { $('d-out').hidden = true; $('d-e').textContent = 'Order number KG- aur 4 ank ka hota hai, jaise KG-1234.'; return; }
      var c = window.kgCode.banao(n); $('d-c').textContent = c; $('d-wa').href = window.kgCode.bhejo(c); $('d-out').hidden = false;
    };
    $('d-go').addEventListener('click', nikaalo); on1.addEventListener('keydown', function (e) { if (e.key === 'Enter') nikaalo(); });
  }
})();
