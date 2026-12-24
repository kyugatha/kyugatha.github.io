/* Peeche ka chalta asmaan: dhund, laalten ki roshni, chingaari, phool, aur andhere mein aankhein.
   Har page ki apni duniya hai (W). */
(function () {
  'use strict';
  var W = {
    home:      { a: [.022, .032, .092], b: [.085, .135, .37], c: [1, .5, .1],   k: .62, ray: 0,  p: 'aag',   eyes: '#ffe14a' },
    skills:    { a: [.028, .03, .1],    b: [.15, .13, .43],   c: [1, .68, .16], k: .62, ray: 0,  p: 'aag',   eyes: '#ffe14a' },
    mythology: { a: [.095, .03, .12],   b: [.42, .125, .2],   c: [1, .62, .14], k: .62, ray: 1,  p: 'phool' },
    horror:    { a: [.022, .01, .024],  b: [.22, .028, .06],  c: [.95, .13, .05], k: .7, ray: 0, p: 'aag',   eyes: '#ff3a22' },
    d2:        { a: [.018, .036, .13],  b: [.1, .19, .5],     c: [.93, .84, .6], k: .5, ray: 0,  p: 'taare' },
    d3:        { a: [.034, .014, .018], b: [.27, .075, .05],  c: [1, .4, .07],  k: .58, ray: 0,  p: 'aag',   eyes: '#ffe14a' },
    legal:     { a: [.022, .032, .092], b: [.07, .11, .3],    c: [1, .6, .2],   k: .3,  ray: 0,  p: 'taare' }
  };
  var gl0 = document.getElementById('bg'), c2 = document.getElementById('bg2'); if (!gl0 || !c2) return;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = W[document.documentElement.dataset.page] || W.home, now = { a: w.a.slice(), b: w.b.slice(), c: w.c.slice(), k: w.k, ray: w.ray };
  var gl = gl0.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }), U = {}, prog;
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision mediump float;uniform vec2 r,m;uniform float t,k,ray;uniform vec3 a,b,c;' +
    'float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 p){float v=0.,s=.5;for(int i=0;i<4;i++){v+=s*n(p);p=p*2.03+vec2(17.1,9.2);s*=.5;}return v;}' +
    'void main(){vec2 u=gl_FragCoord.xy/r,p=u;float as=r.x/r.y;p.x*=as;p+=20.;' +
    'vec2 q=vec2(fb(p*2.1+vec2(t*.05,t*.02)),fb(p*2.1+vec2(5.2,1.3)-t*.045));' +
    'float f=fb(p*2.+q*1.9+vec2(t*.07,-t*.03));float s=smoothstep(.28,.82,f);' +
    'vec3 col=mix(a,b,s);vec2 d=(u-m)*vec2(as,1.);float l=exp(-dot(d,d)*9.);col+=c*l*k*(.25+.95*s);' +
    'if(ray>.01){vec2 o=(u-vec2(.5,1.12))*vec2(as,1.);float g=atan(o.x,-o.y);float y=.5+.5*sin(g*22.+t*.22+q.x*2.);float z=.5+.5*sin(g*13.-t*.16);col+=c*ray*.2*y*z*smoothstep(1.35,.1,length(o));}' +
    'col*=1.08-.62*dot(u-.5,u-.5)*2.;col+=(h(gl_FragCoord.xy+t)-.5)/160.;gl_FragColor=vec4(col,1.);}';
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  if (gl) {
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var L = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(L); gl.vertexAttribPointer(L, 2, gl.FLOAT, false, 0, 0);
      ['r', 'm', 't', 'k', 'ray', 'a', 'b', 'c'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    } else { gl = null; gl0.style.display = 'none'; }
  } else gl0.style.display = 'none';

  var x = c2.getContext('2d'), vw, vh, dpr;
  function size() {
    vw = window.innerWidth; vh = window.innerHeight; dpr = Math.min(1.75, window.devicePixelRatio || 1);
    c2.width = vw * dpr; c2.height = vh * dpr; var s = vw > 900 ? .28 : .4; gl0.width = Math.max(2, vw * s | 0); gl0.height = Math.max(2, vh * s | 0); if (gl) gl.viewport(0, 0, gl0.width, gl0.height);
  }
  size(); var lw = vw; window.addEventListener('resize', function () { if (window.innerWidth !== lw || Math.abs(window.innerHeight - vh) > 140) { lw = window.innerWidth; size(); } });

  /* chhote kan */
  function spr(c0, c1) { var s = document.createElement('canvas'); s.width = s.height = 48; var g = s.getContext('2d'), r = g.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, c0); r.addColorStop(.28, c1); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 48, 48); return s; }
  var AAG = spr('rgba(255,240,190,1)', 'rgba(255,130,30,.55)'), DHOOL = spr('rgba(255,250,220,1)', 'rgba(255,200,80,.45)'), TARA = spr('rgba(255,255,255,1)', 'rgba(170,195,255,.4)');
  var N = Math.round(Math.max(24, Math.min(64, vw * vh / 13000))), P = [], R = Math.random;
  function mk(i, first) { return { x: R() * vw, y: first ? R() * vh : vh + 20, s: .35 + R() * R() * 1.5, v: .25 + R() * .8, f: R() * 6.28, w: .6 + R() * 1.6, r: R() * 6.28, q: i % 3 }; }
  for (var i = 0; i < N; i++) P.push(mk(i, true));
  var PH = ['#ffb11f', '#ff7d1a', '#ffd552'];
  function kan(t, dt) {
    var kind = w.p, up = kind === 'aag';
    x.globalCompositeOperation = kind === 'phool' ? 'source-over' : 'lighter';
    P.forEach(function (o, i) {
      if (up) { o.y -= o.v * 26 * dt; o.x += Math.sin(t * o.w + o.f) * 14 * dt; if (o.y < -20) P[i] = mk(i); }
      else if (kind === 'phool') { o.y += o.v * 30 * dt; o.x += Math.sin(t * .7 * o.w + o.f) * 22 * dt; o.r += dt * o.w * .8; if (o.y > vh + 24) { P[i] = mk(i); P[i].y = -20; } }
      var a = .35 + .65 * Math.abs(Math.sin(t * o.w * 1.3 + o.f)), z;
      if (up) { if (i > N * .62) return; z = 13 * o.s; x.globalAlpha = a * .85; x.drawImage(AAG, o.x - z, o.y - z, z * 2, z * 2); }
      else if (kind === 'taare') { z = 7 * o.s; x.globalAlpha = a * .8; x.drawImage(TARA, o.x - z, o.y - z, z * 2, z * 2); }
      else if (i % 4 < 1) { x.save(); x.translate(o.x, o.y); x.rotate(o.r); x.scale(1, .35 + .65 * Math.abs(Math.cos(t * o.w + o.f))); x.globalAlpha = .55; x.fillStyle = PH[o.q]; z = 3.5 + 4 * o.s; x.beginPath(); x.moveTo(0, -z); x.bezierCurveTo(z, -z * .7, z * .8, z * .8, 0, z); x.bezierCurveTo(-z * .8, z * .8, -z, -z * .7, 0, -z); x.fill(); x.restore(); }
      else { z = 9 * o.s; x.globalAlpha = a * .8; x.globalCompositeOperation = 'lighter'; x.drawImage(DHOOL, o.x - z, o.y - z, z * 2, z * 2); x.globalCompositeOperation = 'source-over'; }
    });
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }

  /* andhere mein aankhein: sirf khaali jagah par khulti hain, aapki ungli ko dekhti hain */
  var E = [], next = 1.2, mx = .5, my = .4, tx = .5, ty = .4, touched = -9;
  var KHALI = 'html,body,main,section,.wrap,#main,.foot,.sh';
  function khaali(px, py) { for (var k = -1; k < 2; k++) { var el = document.elementFromPoint(px + k * 34, py); if (el && !el.matches(KHALI)) return false; } return true; }
  function eyes(t) {
    if (w.eyes && t > next && E.length < 3) {
      next = t + 1.4 + R() * 2.2; var s = .55 + R() * .75, px = 36 + R() * (vw - 72), py = vh * (.14 + R() * .8);
      if (khaali(px, py)) E.push({ x: px, y: py, s: s, t: t, d: 2.6 + R() * 3.2, b: 1 + R() * 1.2, c: w.eyes });
    }
    E = E.filter(function (e) {
      var q = t - e.t; if (q > e.d) return false;
      var o = Math.min(1, q / .22) * Math.min(1, (e.d - q) / .16); if (Math.abs(q - e.b) < .09) o *= Math.abs(q - e.b) / .09; if (o <= .02) return true;
      var dx = (mx * vw - e.x) / vw, dy = ((1 - my) * vh - e.y) / vh;
      for (var k = -1; k < 2; k += 2) {
        x.save(); x.translate(e.x + k * 15 * e.s, e.y); x.rotate(k * -.12); x.globalAlpha = .82;
        x.shadowColor = e.c; x.shadowBlur = 16 * dpr * e.s; x.fillStyle = e.c; x.beginPath(); x.ellipse(0, 0, 8.5 * e.s, 6.4 * e.s * o, 0, 0, 6.29); x.fill(); x.shadowBlur = 0;
        x.fillStyle = '#120500'; x.beginPath(); x.ellipse(Math.max(-3.4, Math.min(3.4, dx * 9)) * e.s, Math.max(-2, Math.min(2, dy * 6)) * e.s * o, 2.3 * e.s, 4.6 * e.s * o, 0, 0, 6.29); x.fill(); x.restore();
      }
      return true;
    });
    x.globalAlpha = 1;
  }
  /* badi roshni sirf mouse ke saath chalti hai; phone par tap se nahi hilti */
  window.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; tx = e.clientX / vw; ty = 1 - e.clientY / vh; touched = performance.now() / 1000; }, { passive: true });
  window.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; tx = e.clientX / vw; ty = 1 - e.clientY / vh; touched = performance.now() / 1000; }, { passive: true });

  function mix(o, n, k) { for (var j = 0; j < 3; j++) o[j] += (n[j] - o[j]) * k; }
  function draw(t, dt) {
    var e = Math.min(1, dt * 2.6); mix(now.a, w.a, e); mix(now.b, w.b, e); mix(now.c, w.c, e); now.k += (w.k - now.k) * e; now.ray += (w.ray - now.ray) * e;
    if (t - touched > 3.5) { tx = .5 + .42 * Math.sin(t * .21); ty = .55 + .32 * Math.sin(t * .29 + 1); }
    mx += (tx - mx) * Math.min(1, dt * 2.2); my += (ty - my) * Math.min(1, dt * 2.2);
    if (gl) { gl.uniform2f(U.r, gl0.width, gl0.height); gl.uniform2f(U.m, mx, my); gl.uniform1f(U.t, t % 900); gl.uniform1f(U.k, now.k); gl.uniform1f(U.ray, now.ray); gl.uniform3fv(U.a, now.a); gl.uniform3fv(U.b, now.b); gl.uniform3fv(U.c, now.c); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, vw, vh); kan(t, dt); eyes(t);
  }
  document.addEventListener('kg:page', function (e) {
    w = W[e.detail] || W.home; E = []; next = 0;
    /* daayre wala transition ho to rang turant badle */
    if (document.documentElement.dataset.vt || RM) { now.a = w.a.slice(); now.b = w.b.slice(); now.c = w.c.slice(); now.k = w.k; now.ray = w.ray; }
    if (RM) draw(12, .01); else if (document.documentElement.dataset.vt) draw(prev / 1000, .001);
  });
  var prev = 0;
  if (RM) { draw(12, 1); return; }
  (function loop(n) { requestAnimationFrame(loop); if (document.hidden) { prev = n || 0; return; } n = n || 0; if (n - prev < 30) return; var dt = Math.min(.08, (n - prev) / 1000); prev = n; draw(n / 1000, dt); })(0);
})();
