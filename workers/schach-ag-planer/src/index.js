// Schach-AG-Planer: private Seite mit Passwort. © Dr. Edmund Bruns
import { DurableObject } from 'cloudflare:workers';

const PFAD = /^(plan\/(einstellungen|stand|kalender)|(termine|anwesend)\/\d{4}-\d{2}-\d{2}(-[b-z])?|gruppe\/\d{4}-[12](-[b-z])?)$/; // -b, -c ... = weitere Kurse im selben Halbjahr
const TAGE = 180;
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const summe = async t => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
const gleich = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const zufall = () => hex(crypto.getRandomValues(new Uint8Array(32)));
async function ableiten(pw, salz) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salz), iterations: 100000 }, k, 256));
}

export class Speicher extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.s = ctx.storage; }
  async hatPasswort() { return !!(await this.s.get('pw')); }
  async neueSitzung() { const t = zufall(); await this.s.put('sitzung:' + await summe(t), Date.now() + TAGE * 864e5); return t; }
  async einrichten(pw) {
    if (await this.hatPasswort()) return null;
    const salz = zufall(); await this.s.put('pw', { salz, wert: await ableiten(pw, salz) });
    return this.neueSitzung();
  }
  // Nach 8 Fehlversuchen ist die Anmeldung 15 Minuten gesperrt.
  async anmelden(pw) {
    const f = (await this.s.get('fehler')) || { n: 0, bis: 0 };
    if (f.bis > Date.now()) return { gesperrt: true };
    const p = await this.s.get('pw'); if (!p) return {};
    if (gleich(await ableiten(pw, p.salz), p.wert)) { await this.s.delete('fehler'); return { sitzung: await this.neueSitzung() }; }
    const n = f.n + 1; await this.s.put('fehler', n >= 8 ? { n: 0, bis: Date.now() + 9e5 } : { n, bis: 0 });
    return n >= 8 ? { gesperrt: true } : {};
  }
  async gueltig(t) { const k = 'sitzung:' + await summe(t), bis = await this.s.get(k); if (!bis) return false; if (bis < Date.now()) { await this.s.delete(k); return false; } return true; }
  async abmelden() { for (const k of (await this.s.list({ prefix: 'sitzung:' })).keys()) await this.s.delete(k); }
  async alles() { return Object.fromEntries([...(await this.s.list({ prefix: 'd:' }))].map(([k, v]) => [k.slice(2), v])); }
  async setzen(p, v) { await this.s.put('d:' + p, v); if (/^(gruppe|anwesend)/.test(p) && !(await this.s.getAlarm())) await this.s.setAlarm(Date.now() + 7 * 864e5); }
  async loeschen(p) { await this.s.delete('d:' + p); }
  // Kinderlisten und Anwesenheit loeschen sich nach dem Halbjahr: 1. Halbjahr am 1. Mai, 2. Halbjahr am 1. Oktober.
  async alarm() {
    const heute = new Date().toISOString().slice(0, 10); let rest = 0;
    const frist = (j, h) => h === 1 ? `${j + 1}-05-01` : `${j + 1}-10-01`;
    for (const k of (await this.s.list({ prefix: 'd:' })).keys()) {
      let m, ende;
      if ((m = k.match(/^d:gruppe\/(\d{4})-([12])(-[b-z])?$/))) ende = frist(+m[1], +m[2]);
      else if ((m = k.match(/^d:anwesend\/(\d{4})-(\d{2})/))) { const j = +m[1], mo = +m[2]; ende = mo >= 8 ? frist(j, 1) : mo === 1 ? frist(j - 1, 1) : frist(j - 1, 2); }
      else continue;
      if (heute >= ende) await this.s.delete(k); else rest++;
    }
    if (rest) await this.s.setAlarm(Date.now() + 7 * 864e5);
  }
}

const KOPF = {
  'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer',
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};
const antwort = (body, status = 200, mehr = {}) => new Response(body, { status, headers: { ...KOPF, ...mehr } });
const json = (o, status = 200, mehr = {}) => antwort(JSON.stringify(o), status, { 'Content-Type': 'application/json; charset=utf-8', ...mehr });
const cookie = t => `__Host-planer=${t}; Path=/; Max-Age=${TAGE * 86400}; HttpOnly; Secure; SameSite=Lax`;

export default {
  async fetch(req, env) {
    const eu = env.LOKAL ? env.SPEICHER : env.SPEICHER.jurisdiction('eu'), url = new URL(req.url), sp = eu.get(eu.idFromName('planer'));
    const p = url.pathname, schreibt = req.method !== 'GET' && req.method !== 'HEAD';
    const roboter = (req.headers.get('Authorization') || '').match(/^Bearer (.{20,100})$/)?.[1];
    if (roboter) { // Sonntagslauf: darf lesen und nur die Kalenderdaten schreiben
      if (!env.SONNTAG_PRUEFSUMME || !gleich(await summe(roboter), env.SONNTAG_PRUEFSUMME)) return json({ fehler: 'kein Zugang' }, 401);
      if (req.method === 'GET' && p === '/api/daten') return json(Object.fromEntries(Object.entries(await sp.alles()).filter(([k]) => /^(plan|termine)\//.test(k))));
      if (req.method === 'PUT' && p === '/api/doc/plan/kalender') return speichern(req, sp, 'plan/kalender');
      if (req.method === 'GET' && (p === '/stunden.json' || p === '/kalender-lesen.txt' || p === '/kalender.json')) { const r = await env.SEITE.fetch(new Request(url.origin + p)); return new Response(r.body, r); }
      return json({ fehler: 'nicht erlaubt' }, 403);
    }
    if (schreibt && req.headers.get('Origin') !== url.origin) return json({ fehler: 'fremde Herkunft' }, 403);
    if (req.method === 'POST' && (p === '/api/einrichten' || p === '/api/anmelden')) {
      if (Number(req.headers.get('Content-Length') || 0) > 2000) return json({ fehler: 'zu lang' }, 413);
      const b = await req.json().catch(() => ({})), pw = String(b.passwort || '').slice(0, 200);
      if (p === '/api/einrichten') {
        if (!gleich(await summe(String(b.start || '')), env.START_PRUEFSUMME)) return json({ fehler: 'Der Startlink stimmt nicht.' }, 403);
        if (pw.length < 10) return json({ fehler: 'Nimm mindestens 10 Zeichen.' }, 400);
        const t = await sp.einrichten(pw); return t ? json({ ok: 1 }, 200, { 'Set-Cookie': cookie(t) }) : json({ fehler: 'Es gibt schon ein Passwort. Melde dich damit an.' }, 409);
      }
      const e = await sp.anmelden(pw);
      if (e.sitzung) return json({ ok: 1 }, 200, { 'Set-Cookie': cookie(e.sitzung) });
      return e.gesperrt ? json({ fehler: 'Zu viele Versuche. Versuche es in 15 Minuten noch einmal.' }, 429) : json({ fehler: 'Das Passwort stimmt nicht.' }, 401);
    }
    const t = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)__Host-planer=([0-9a-f]{64})/)?.[1];
    if (!t || !(await sp.gueltig(t))) {
      if (p.startsWith('/api/') || schreibt) return json({ fehler: 'nicht angemeldet' }, 401);
      return p === '/' ? antwort(TUER, 200, { 'Content-Type': 'text/html; charset=utf-8' }) : antwort('Nicht angemeldet', 401, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    if (p === '/api/daten' && req.method === 'GET') return json(await sp.alles());
    if (p.startsWith('/api/doc/') && req.method === 'PUT') return speichern(req, sp, p.slice(9));
    if (p.startsWith('/api/doc/') && req.method === 'DELETE') { // nur zum Loeschen eines Kurses
      const d = p.slice(9); if (!PFAD.test(d) || d.startsWith('plan/')) return json({ fehler: 'unbekannt' }, 404);
      await sp.loeschen(d); return json({ ok: 1 });
    }
    if (p === '/api/abmelden' && req.method === 'POST') { await sp.abmelden(); return json({ ok: 1 }, 200, { 'Set-Cookie': '__Host-planer=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' }); }
    if (schreibt || p.startsWith('/api/')) return json({ fehler: 'unbekannt' }, 404);
    const r = await env.SEITE.fetch(req), a = new Response(r.body, r); for (const k in KOPF) a.headers.set(k, KOPF[k]); return a;
  },
};
async function speichern(req, sp, pfad) {
  if (!PFAD.test(pfad)) return json({ fehler: 'unbekannt' }, 404);
  const text = await req.text(); if (text.length > 500000) return json({ fehler: 'zu lang' }, 413);
  let v; try { v = JSON.parse(text); } catch { return json({ fehler: 'kein JSON' }, 400); }
  if (!v || typeof v !== 'object' || Array.isArray(v)) return json({ fehler: 'kein Objekt' }, 400);
  await sp.setzen(pfad, v); return json({ ok: 1 });
}

const TUER = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Schach-AG-Planer</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#14555f;color:#fff;font:18px/1.5 system-ui,sans-serif;display:grid;place-items:center;padding:20px}main{width:100%;max-width:420px}h1{font-size:36px;line-height:1.1;margin:0 0 22px}label{font-weight:700}input{width:100%;min-height:56px;font-size:20px;padding:10px 14px;border:0;border-radius:10px;margin:8px 0 14px;background:#fff;color:#14282c}button{width:100%;min-height:56px;font:700 19px system-ui;border:0;border-radius:10px;background:#ffc53d;color:#2b1c0c;cursor:pointer}:focus-visible{outline:3px solid #fff;outline-offset:3px}#m{min-height:28px;margin-top:14px;font-weight:600}</style></head><body><main><h1>Schach-AG-Planer</h1>
<form id="f"><input type="text" name="username" autocomplete="username" value="Schach-AG-Planer" hidden><label for="pw" id="l">Gib dein Passwort ein.</label><input id="pw" type="password" autocomplete="current-password" required><button>Öffnen</button></form><p id="m" role="alert"></p></main>
<script>const s=location.hash.startsWith('#start-')?location.hash.slice(7):'',$=i=>document.getElementById(i);
if(s){$('l').textContent='Lege dein Passwort fest, mindestens 10 Zeichen.';$('pw').autocomplete='new-password'}
$('f').onsubmit=async e=>{e.preventDefault();$('m').textContent='';try{const r=await fetch(s?'/api/einrichten':'/api/anmelden',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({passwort:$('pw').value,start:s})});if(r.ok){history.replaceState(null,'','/');location.reload();return}$('m').textContent=(await r.json()).fehler}catch(x){$('m').textContent='Keine Verbindung. Versuche es noch einmal.'}}</script></body></html>`;
