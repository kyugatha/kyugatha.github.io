/* Har touch ka asar. Horror mein panja, home par aankh, mythology mein phool, 2D mein chamgaadad. */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas'); c.id = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  var x = c.getContext('2d'), vw, vh, d, F = [], run = false, R = Math.random, TAU = Math.PI * 2;
  function size() { vw = window.innerWidth; vh = window.innerHeight; d = Math.min(1.75, window.devicePixelRatio || 1); c.width = vw * d; c.height = vh * d; }
  size(); window.addEventListener('resize', size);
  var Z = .56;   /* saare tap effect ka size: 1 = bada, .56 = chhota */
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, out = function (v) { v = 1 - clamp(v); return 1 - v * v * v; };

  /* garam chingaari */
  function chingari(px, py, n, cols, v, g, life) {
    for (var i = 0; i < n; i++) { var a = R() * TAU, s = v * Z * (.25 + R()); F.push({ k: 'c', x: px, y: py, u: Math.cos(a) * s, w: Math.sin(a) * s, g: g * Z, t: 0, d: life * (.45 + R() * .6), r: .8 + R() * 1.5, c: cols[i % cols.length] }); }
  }
  var DRAW = {
    c: function (e, q, dt) {
      e.w += e.g * dt; e.u *= .985; var ox = e.x, oy = e.y; e.x += e.u * dt; e.y += e.w * dt;
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = (1 - q) * .95; x.strokeStyle = e.c; x.lineWidth = e.r * (1 - q * .6); x.lineCap = 'round'; x.beginPath(); x.moveTo(ox - e.u * .018, oy - e.w * .018); x.lineTo(e.x, e.y); x.stroke();
    },
    /* roshni ka jhatka */
    g: function (e, q) {
      var r = e.r * Z * out(q * 1.4), a = Math.pow(1 - q, 2), g = x.createRadialGradient(e.x, e.y, 0, e.x, e.y, r); g.addColorStop(0, e.c[0]); g.addColorStop(.35, e.c[1]); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = a; x.fillStyle = g; x.beginPath(); x.arc(e.x, e.y, r, 0, TAU); x.fill();
      if (e.o) { x.globalAlpha = a * .8; x.strokeStyle = e.o; x.lineWidth = 2 * (1 - q) + .4; x.beginPath(); x.arc(e.x, e.y, r * .92, 0, TAU); x.stroke(); }
    },
    /* panja: chaar garam khurach */
    p: function (e, q) {
      x.save(); x.translate(e.x, e.y); x.rotate(e.a); x.scale(e.m * Z, Z);
      for (var i = 0; i < 4; i++) {
        var s = clamp((e.t - i * .022) / .1), L = e.l * [.82, 1, .96, .7][i], ox = (i - 1.5) * 25, fade = 1 - clamp((q - .3) / .7); if (s <= 0) continue;
        var y0 = -L / 2, y1 = y0 + L * out(s), w = 7.5 * (1 - .45 * q), bend = 17 + i * 3;
        var path = function (ww) { x.beginPath(); x.moveTo(ox + bend * .3, y0); x.quadraticCurveTo(ox + bend + ww, (y0 + y1) / 2, ox - bend * .15, y1); x.quadraticCurveTo(ox + bend - ww, (y0 + y1) / 2, ox + bend * .3, y0); x.fill(); };
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = .9 * fade; x.fillStyle = '#120202'; path(w + 5);
        x.globalCompositeOperation = 'lighter'; x.shadowColor = e.c[1]; x.shadowBlur = 24 * Z * d * fade; x.globalAlpha = fade; x.fillStyle = e.c[1]; path(w * 1.05); x.shadowBlur = 0; x.globalAlpha = fade * clamp(1 - q * 1.7); x.fillStyle = e.c[0]; path(w * .5);
      }
      x.restore();
    },
    /* aankh: andhera phat kar khulta hai */
    a: function (e, q) {
      var o = q < .2 ? out(q / .2) : q > .78 ? 1 - out((q - .78) / .2) : 1; if (q > .46 && q < .54) o *= Math.abs(q - .5) / .04; if (o <= .01) return;
      var w = 46, h = 25 * o; x.save(); x.translate(e.x, e.y - 4); x.rotate(e.a); x.scale(Z * 1.06, Z * 1.06);
      var lid = function (ww, hh) { x.beginPath(); x.moveTo(-ww, 0); x.quadraticCurveTo(0, -hh * 2, ww, 0); x.quadraticCurveTo(0, hh * 1.7, -ww, 0); x.closePath(); };
      x.globalAlpha = .96; x.shadowColor = e.c[1]; x.shadowBlur = 30 * Z * d; x.fillStyle = '#080205'; lid(w + 7, h + 5 * o); x.fill(); x.shadowBlur = 0; lid(w, h); x.clip();
      x.fillStyle = '#1b0508'; x.fillRect(-60, -40, 120, 80); var lx = Math.sin(q * 9 + e.a * 9) * 11, g = x.createRadialGradient(lx, 0, 2, lx, 0, 23); g.addColorStop(0, '#fff6b0'); g.addColorStop(.4, e.c[0]); g.addColorStop(.8, e.c[1]); g.addColorStop(1, 'rgba(60,5,0,1)');
      x.fillStyle = g; x.beginPath(); x.arc(lx, 0, 22, 0, TAU); x.fill(); x.strokeStyle = 'rgba(60,10,0,.55)'; x.lineWidth = 1.1; for (var i = 0; i < 18; i++) { var a = i / 18 * TAU; x.beginPath(); x.moveTo(lx + Math.cos(a) * 9, Math.sin(a) * 9); x.lineTo(lx + Math.cos(a) * 20, Math.sin(a) * 20); x.stroke(); }
      x.fillStyle = '#050102'; x.beginPath(); x.ellipse(lx, 0, 4.2 + 3 * (1 - o), 16, 0, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(lx - 7, -7, 2.8, 0, TAU); x.fill(); x.restore();
    },
    /* phool ka mandal */
    m: function (e, q) {
      var r = 12 + 62 * out(q), a = Math.pow(1 - q, 1.4); x.save(); x.translate(e.x, e.y); x.rotate(e.a + q * .9); x.scale(Z, Z); x.globalCompositeOperation = 'lighter'; x.globalAlpha = a; x.strokeStyle = '#ffd24a'; x.fillStyle = 'rgba(255,140,30,.28)'; x.lineWidth = 2;
      for (var k = 0; k < 2; k++) { var n = k ? 8 : 12, rr = k ? r * .55 : r; for (var i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU + k * .2); x.beginPath(); x.moveTo(0, -rr * .35); x.quadraticCurveTo(rr * .2, -rr * .7, 0, -rr); x.quadraticCurveTo(-rr * .2, -rr * .7, 0, -rr * .35); x.fill(); x.stroke(); x.restore(); } }
      x.restore();
    },
    /* gende ki pankhudi */
    f: function (e, q, dt) { e.w += 190 * Z * dt; e.x += e.u * dt; e.y += e.w * dt; e.a += e.v * dt; x.save(); x.translate(e.x, e.y); x.rotate(e.a); x.scale(1, .4 + .6 * Math.abs(Math.cos(e.t * 7 + e.v))); x.globalAlpha = 1 - q; x.fillStyle = e.c; x.beginPath(); x.moveTo(0, -e.r); x.bezierCurveTo(e.r, -e.r * .7, e.r * .8, e.r * .8, 0, e.r); x.bezierCurveTo(-e.r * .8, e.r * .8, -e.r, -e.r * .7, 0, -e.r); x.fill(); x.restore(); },
    /* chamgaadad */
    b: function (e, q, dt) {
      e.x += e.u * dt; e.y += e.w * dt; e.w -= 60 * dt; e.u += Math.sin(e.t * 9 + e.a) * 90 * dt; var fl = Math.sin(e.t * 30 + e.a), s = e.r * (.55 + .6 * out(q * 3));
      x.save(); x.translate(e.x, e.y); x.rotate(Math.max(-.5, Math.min(.5, e.u / 420))); x.globalAlpha = 1 - Math.pow(q, 3); x.shadowColor = 'rgba(160,190,255,.95)'; x.shadowBlur = 9 * d; x.fillStyle = '#05071a';
      x.beginPath(); for (var k = -1; k < 2; k += 2) { var h = -fl * 11 * s; x.moveTo(0, -2 * s); x.quadraticCurveTo(k * 9 * s, h - 8 * s, k * 23 * s, h); x.quadraticCurveTo(k * 17 * s, h * .4 + 2 * s, k * 14 * s, h * .4 + 8 * s); x.quadraticCurveTo(k * 9 * s, 2 * s, k * 6 * s, 8 * s); x.quadraticCurveTo(k * 2 * s, 5 * s, 0, 8 * s); x.closePath(); } x.fill();
      x.beginPath(); x.ellipse(0, 1 * s, 3.4 * s, 6 * s, 0, 0, TAU); x.moveTo(-3 * s, -4 * s); x.lineTo(-2.6 * s, -9 * s); x.lineTo(0, -5 * s); x.lineTo(2.6 * s, -9 * s); x.lineTo(3 * s, -4 * s); x.fill(); x.shadowBlur = 0; x.fillStyle = '#ffe14a'; x.beginPath(); x.arc(-1.3 * s, -2.4 * s, .8 * s, 0, TAU); x.arc(1.3 * s, -2.4 * s, .8 * s, 0, TAU); x.fill(); x.restore();
    }
  };
  var AAG = ['#fff0b0', '#ffb02a', '#ff6a1a', '#ff3a1c'], NEEL = ['#ffffff', '#cfe0ff', '#fff2c4'];
  var EFFECT = {
    panja: function (px, py, c0) {
      F.push({ k: 'g', x: px, y: py, t: 0, d: .5, r: 120, c: ['rgba(255,120,60,.55)', 'rgba(255,30,10,.22)'] });
      F.push({ k: 'p', x: px, y: py, t: 0, d: .85, a: (R() < .5 ? -1 : 1) * (.25 + R() * .3), m: R() < .5 ? -1 : 1, l: 132 + R() * 30, c: c0 || ['#fff2c8', '#ff2a12'] }); chingari(px, py, 12, AAG, 260, 420, .75);
    },
    aankh: function (px, py) { F.push({ k: 'g', x: px, y: py, t: 0, d: .6, r: 105, c: ['rgba(255,190,70,.4)', 'rgba(255,70,20,.18)'], o: 'rgba(255,170,60,.8)' }); F.push({ k: 'a', x: px, y: py, t: 0, d: .95, a: (R() - .5) * .5, c: ['#ffd21f', '#ff5a12'] }); chingari(px, py, 9, AAG, 210, -60, .8); },
    phool: function (px, py) {
      F.push({ k: 'g', x: px, y: py, t: 0, d: .7, r: 110, c: ['rgba(255,220,120,.55)', 'rgba(255,140,30,.2)'] }); F.push({ k: 'm', x: px, y: py, t: 0, d: .8, a: R() * 6 }); chingari(px, py, 8, ['#fff3b8', '#ffd24a', '#ffb02a'], 190, 60, .8);
      for (var i = 0; i < 7; i++) { var a = -Math.PI / 2 + (R() - .5) * 2.6, s = (120 + R() * 150) * Z; F.push({ k: 'f', x: px, y: py, u: Math.cos(a) * s, w: Math.sin(a) * s, a: R() * 6, v: (R() - .5) * 12, t: 0, d: 1 + R() * .5, r: 4 + R() * 3, c: ['#ffb11f', '#ff7d1a', '#ffd552'][i % 3] }); }
    },
    chamgaadad: function (px, py) {
      F.push({ k: 'g', x: px, y: py, t: 0, d: .6, r: 110, c: ['rgba(255,244,205,.6)', 'rgba(120,150,255,.22)'], o: 'rgba(230,238,255,.8)' });
      for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2.5) * .5 + (R() - .5) * .3, s = (150 + R() * 130) * Z; F.push({ k: 'b', x: px, y: py, u: Math.cos(a) * s, w: Math.sin(a) * s, a: R() * 6, t: 0, d: 1.05 + R() * .5, r: (.75 + R() * .5) * .66 }); } chingari(px, py, 7, NEEL, 170, 40, .7);
    }
  };
  var KAUN = { home: 'aankh', skills: 'aankh', legal: 'aankh', mythology: 'phool', horror: 'panja', d3: 'panja', d2: 'chamgaadad' };
  var prev = 0;
  function loop(n) {
    var dt = Math.min(.05, (n - prev) / 1000 || .016); prev = n; x.setTransform(d, 0, 0, d, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.shadowBlur = 0; x.clearRect(0, 0, vw, vh);
    F = F.filter(function (e) { e.t += dt; var q = e.t / e.d; if (q >= 1) return false; DRAW[e.k](e, q, dt); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.shadowBlur = 0; return true; });
    if (F.length) requestAnimationFrame(loop); else { run = false; x.clearRect(0, 0, vw, vh); }
  }
  function chalo() { if (!run) { run = true; prev = performance.now(); requestAnimationFrame(loop); } }
  var lastT = 0;
  document.addEventListener('pointerdown', function (e) {
    if (e.button || e.target.closest('input,textarea,pre')) return; var now = performance.now(); if (now - lastT < 90) return; lastT = now; if (F.length > 260) F.splice(0, 120);
    EFFECT[KAUN[document.documentElement.dataset.page] || 'aankh'](e.clientX, e.clientY); chalo();
  }, { passive: true, capture: true });
  /* ungli ghaseetne par peeche chingaari */
  var lx = 0, ly = 0, lm = 0;
  function nishaan(px, py) {
    var n = performance.now(); if (n - lm < 28) return; var q = Math.hypot(px - lx, py - ly); if (q < 7) return; lx = px; ly = py; lm = n; if (F.length > 200) return;
    var pg = document.documentElement.dataset.page; chingari(px, py, 1, pg === 'mythology' ? ['#ffe28a', '#ffb02a'] : pg === 'd2' ? NEEL   : AAG, 90, pg === 'mythology' ? 120 : -70, .6); chalo();
  }
  document.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) nishaan(t.clientX, t.clientY); }, { passive: true });
  document.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') nishaan(e.clientX, e.clientY); }, { passive: true });
})();
