/* Kyu Gatha: account, orders aur login. Website ki files seedhi milti hain, sirf /api/ yahan aata hai.
   Is file mein koi password ya secret nahi hai, aur na kabhi daalna hai (repo khula hai). */
const PACK = { skill3d: ['3D Horror', 399], pro: ['Pro', 699], atoz: ['A to Z', 999] }, REF_OFF = 50;
const DIN = 86400, SESSION = 60 * DIN, IT = 20000;
const now = () => Math.floor(Date.now() / 1000);
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const j = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...h } });
const galti = (m, s = 400) => j({ galti: m }, s);

let taiyaar;
function tables(db) {
  return taiyaar ||= db.batch([
    `CREATE TABLE IF NOT EXISTS log (id INTEGER PRIMARY KEY, naam TEXT NOT NULL, phone TEXT UNIQUE, pin TEXT, salt TEXT, google TEXT UNIQUE, email TEXT, bana INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS session (tok TEXT PRIMARY KEY, uid INTEGER NOT NULL, tak INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, uid INTEGER NOT NULL, num TEXT NOT NULL, pack TEXT NOT NULL, amount INTEGER NOT NULL, ref TEXT, haal TEXT NOT NULL DEFAULT 'check', bana INTEGER NOT NULL, UNIQUE(uid, num))`,
    `CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, uid INTEGER NOT NULL UNIQUE)`,
    `CREATE TABLE IF NOT EXISTS rok (k TEXT PRIMARY KEY, n INTEGER NOT NULL, tak INTEGER NOT NULL)`
  ].map(q => db.prepare(q))).catch(e => { taiyaar = null; throw e; });
}
/* k naam ki cheez "sec" mein "max" baar se zyada nahi */
async function zyada(db, k, max, sec) {
  const t = now(), r = await db.prepare(`INSERT INTO rok (k, n, tak) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN tak < ?3 THEN 1 ELSE n + 1 END, tak = CASE WHEN tak < ?3 THEN ?2 ELSE tak END RETURNING n`).bind(k, t + sec, t).first();
  return r.n > max;
}
async function pinHash(pin, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: IT }, k, 256));
}
const barabar = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const cookie = (v, age, url) => `kg_s=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${url.protocol === 'https:' ? '; Secure' : ''}`;
const tokOf = req => (/(?:^|;\s*)kg_s=([0-9a-f]{64})/.exec(req.headers.get('cookie') || '') || [])[1];
async function kaun(req, db) {
  const t = tokOf(req); if (!t) return null;
  return db.prepare('SELECT log.* FROM session JOIN log ON log.id = session.uid WHERE session.tok = ? AND session.tak > ?').bind(await sha(t), now()).first();
}
async function andar(db, uid, env, url) {
  const t = rnd(32); await db.batch([db.prepare('DELETE FROM session WHERE tak < ?').bind(now()), db.prepare('INSERT INTO session VALUES (?, ?, ?)').bind(await sha(t), uid, now() + SESSION)]);
  const u = await db.prepare('SELECT * FROM log WHERE id = ?').bind(uid).first();
  return j(await meri(db, u, env), 200, { 'set-cookie': cookie(t, SESSION, url) });
}
/* har account ka ek random code, pehli baar maangne par banta hai aur phir hamesha wahi rehta hai */
const AK = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', CODE = /^KYU-[A-HJKMNP-Z2-9]{5}$/;
async function codeOf(db, uid) {
  for (let i = 0; i < 6; i++) {
    const r = await db.prepare('SELECT code FROM codes WHERE uid = ?').bind(uid).first(); if (r) return r.code;
    const c = 'KYU-' + [...crypto.getRandomValues(new Uint32Array(5))].map(x => AK[x % AK.length]).join('');
    await db.prepare('INSERT INTO codes (code, uid) VALUES (?, ?) ON CONFLICT DO NOTHING').bind(c, uid).run();
  }
  throw new Error('code nahi bana');
}
const saafCode = c => { const v = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^KYU/, ''); return CODE.test('KYU-' + v) ? 'KYU-' + v : null; };
const codeHai = async (db, c) => !!(c && await db.prepare('SELECT 1 FROM codes WHERE code = ?').bind(c).first());
const maalik = (u, env) => !!(u && u.google && u.email && u.email === env.MAALIK);
async function meri(db, u, env) {
  const g = env.GOOGLE_CLIENT_ID || ''; if (!u) return { user: null, google: g };
  const o = (await db.prepare('SELECT num, pack, amount, haal, bana FROM orders WHERE uid = ? ORDER BY id DESC LIMIT 30').bind(u.id).all()).results;
  return { user: { naam: u.naam, pata: u.phone ? '+91 ' + u.phone.slice(0, 2) + '••••••' + u.phone.slice(-2) : u.email, maalik: maalik(u, env), code: await codeOf(db, u.id) }, google: g, orders: o.map(x => ({ ...x, pack: (PACK[x.pack] || [x.pack])[0] })) };
}
const saafNaam = n => String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40);

/* ---------- Google: ID token ki poori jaanch ---------- */
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function googleKaun(tok, cid) {
  const p = String(tok || '').split('.'); if (p.length !== 3 || !cid) return null;
  let h, b; try { h = JSON.parse(new TextDecoder().decode(b64(p[0]))); b = JSON.parse(new TextDecoder().decode(b64(p[1]))); } catch { return null; }
  if (h.alg !== 'RS256' || b.aud !== cid || !['accounts.google.com', 'https://accounts.google.com'].includes(b.iss) || !(b.exp > now()) || !b.sub) return null;
  const ks = await (await fetch('https://www.googleapis.com/oauth2/v3/certs', { cf: { cacheTtl: 3600, cacheEverything: true } })).json(), k = ks.keys.find(x => x.kid === h.kid); if (!k) return null;
  const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64(p[2]), new TextEncoder().encode(p[0] + '.' + p[1])) ? b : null;
}

async function api(req, env, url) {
  const db = env.DB, path = url.pathname.slice(5), post = req.method === 'POST';
  if (!post && req.method !== 'GET') return galti('Ye tareeka nahi chalta.', 405);
  if (post && req.headers.get('origin') !== url.origin) return galti('Ye request website se nahi aayi.', 403);
  await tables(db);
  if (path === 'me' && !post) return j(await meri(db, await kaun(req, db), env));
  if (path === 'maalik' && !post) {
    if (!maalik(await kaun(req, db), env)) return galti('Ye page sirf maalik ka hai.', 403);
    const o = (await db.prepare('SELECT orders.id, num, pack, amount, ref, haal, orders.bana, naam, phone, email FROM orders JOIN log ON log.id = orders.uid ORDER BY orders.id DESC LIMIT 200').all()).results;
    return j({ orders: o.map(x => ({ ...x, pack: (PACK[x.pack] || [x.pack])[0] })) });
  }
  if (!post) return galti('Nahi mila.', 404);
  const raw = await req.text(); if (raw.length > 6000) return galti('Bahut bada message hai.', 413);
  let d; try { d = JSON.parse(raw || '{}') || {}; } catch { return galti('Message samajh nahi aaya.'); }
  const ip = (await sha('ip' + (req.headers.get('cf-connecting-ip') || '') + Math.floor(now() / DIN))).slice(0, 20);

  if (path === 'code') {
    if (await zyada(db, 'code:' + ip, 400, 900)) return galti('Bahut baar koshish ho gayi. Thodi der baad aaiye.', 429);
    const c = saafCode(d.code); return await codeHai(db, c) ? j({ code: c, kam: REF_OFF }) : galti('Ye code sahi nahi hai. Ek baar milaakar dekhiye.', 404);
  }
  if (path === 'naya' || path === 'login') {
    const phone = String(d.phone || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''), pin = String(d.pin || '');
    if (!/^[6-9]\d{9}$/.test(phone)) return galti('Mobile number 10 ank ka likhiye.');
    if (!/^\d{6}$/.test(pin)) return galti('PIN 6 ank ka hota hai.');
    if (await zyada(db, 'ip:' + ip, 300, 900)) return galti('Bahut zyada koshish ho gayi. 15 minute baad aaiye.', 429);
    if (path === 'naya') {
      const naam = saafNaam(d.naam); if (naam.length < 2) return galti('Apna naam likhiye.');
      if (/^(\d)\1{5}$/.test(pin) || '01234567890'.includes(pin) || '09876543210'.includes(pin)) return galti('Ye PIN bahut aasan hai. Koi aur chuniye.');
      if (await zyada(db, 'naya:' + ip, 400, DIN)) return galti('Aaj is internet se bahut account ban chuke hain. Kal koshish kijiye.', 429);
      const salt = rnd(16), r = await db.prepare('INSERT INTO log (naam, phone, pin, salt, bana) VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING RETURNING id').bind(naam, phone, await pinHash(pin, salt), salt, now()).first();
      return r ? andar(db, r.id, env, url) : galti('Is number se account pehle se hai. Login kijiye.', 409);
    }
    if (await zyada(db, 'ph:' + phone, 6, 900)) return galti('Bahut baar galat PIN. 15 minute baad koshish kijiye.', 429);
    const u = await db.prepare('SELECT * FROM log WHERE phone = ?').bind(phone).first(), h = await pinHash(pin, u ? u.salt : 'khaali');
    if (!u || !barabar(h, u.pin)) return galti('Number ya PIN sahi nahi hai.', 401);
    await db.prepare('DELETE FROM rok WHERE k = ?').bind('ph:' + phone).run(); return andar(db, u.id, env, url);
  }
  if (path === 'google') {
    if (await zyada(db, 'ip:' + ip, 300, 900)) return galti('Thodi der baad koshish kijiye.', 429);
    const g = await googleKaun(d.credential, env.GOOGLE_CLIENT_ID); if (!g) return galti('Google login nahi ho paya. Dobara koshish kijiye.', 401);
    const em = g.email_verified ? String(g.email || '').toLowerCase() : null;
    const r = await db.prepare('INSERT INTO log (naam, google, email, bana) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(google) DO UPDATE SET email = ?3 RETURNING id').bind(saafNaam(g.name) || 'Dost', g.sub, em, now()).first();
    return andar(db, r.id, env, url);
  }
  const u = await kaun(req, db); if (!u) return galti('Pehle login kijiye.', 401);
  if (path === 'logout') { await db.prepare('DELETE FROM session WHERE tok = ?').bind(await sha(tokOf(req))).run(); return j({ user: null, google: env.GOOGLE_CLIENT_ID || '' }, 200, { 'set-cookie': cookie('', 0, url) }); }
  if (path === 'hatao') { await db.batch(['session WHERE uid', 'orders WHERE uid', 'codes WHERE uid', 'log WHERE id'].map(q => db.prepare(`DELETE FROM ${q} = ?`).bind(u.id))); return j({ user: null, google: env.GOOGLE_CLIENT_ID || '' }, 200, { 'set-cookie': cookie('', 0, url) }); }
  if (path === 'order') {
    const rc = saafCode(d.ref), ref = await codeHai(db, rc) ? rc : null;
    if (!Object.hasOwn(PACK, String(d.pack)) || !/^KG-\d{4}$/.test(d.order || '')) return galti('Order sahi nahi hai.');
    if (await zyada(db, 'or:' + u.id, 15, DIN)) return galti('Aaj ke liye bahut order ho gaye.', 429);
    await db.prepare('INSERT INTO orders (uid, num, pack, amount, ref, bana) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING').bind(u.id, d.order, d.pack, PACK[d.pack][1] - (ref ? REF_OFF : 0), ref, now()).run();
    return j(await meri(db, u, env));
  }
  if (path === 'haal') {
    if (!maalik(u, env)) return galti('Ye sirf maalik kar sakta hai.', 403);
    if (!['check', 'ho-gaya', 'nahi-mila'].includes(d.haal)) return galti('Haal sahi nahi hai.');
    await db.prepare('UPDATE orders SET haal = ? WHERE id = ?').bind(d.haal, +d.id || 0).run(); return j({ ok: 1 });
  }
  return galti('Nahi mila.', 404);
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url); if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try { return await api(req, env, url); } catch (e) { console.error(e); return galti('Server mein kuch atak gaya. Thodi der baad koshish kijiye.', 500); }
  }
};
