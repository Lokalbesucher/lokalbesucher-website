/* Sicherheits-Check 10.12.2026: kleine Prüfungen der Functions ohne Cloudflare.
   Aufruf: node --test scripts/test-sicherheit.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { gesperrt } from '../functions/_middleware.js';
import { zuViele, zeile } from '../functions/_lib/limit.js';
import { ssoAuthorized, ssoSign, basicOk } from '../functions/ki-sichtbarkeits-check/admin.js';
import { onRequestPost as lead } from '../functions/api/lead.js';

const kv = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); } }; };
const req = (pfad, h = {}, body) => new Request('https://lokalbesucher.de' + pfad, { method: body ? 'POST' : 'GET', headers: { 'CF-Connecting-IP': '1.2.3.4', ...h }, body });

test('Präsentations-Liste ist gesperrt, Präsentationen selbst nicht', () => {
  assert.equal(gesperrt('/p-daten/liste.json'), true);
  assert.equal(gesperrt('/P-DATEN/LISTE.JSON'), true);
  assert.equal(gesperrt('/p-daten/abc/m.json'), false);
});

test('Mengenbremse: ab max wird abgelehnt, ohne KV nie', async () => {
  const env = { AI_CHECK_KV: kv() };
  for (let i = 0; i < 3; i++) assert.equal(await zuViele(env, req('/'), 'x', 3), false);
  assert.equal(await zuViele(env, req('/'), 'x', 3), true);
  assert.equal(await zuViele({}, req('/'), 'x', 0), false);
  assert.equal(zeile('a\r\nb\nc'), 'a b c');
});

test('/api/lead: nach 10 Anfragen je IP und Stunde 429', async () => {
  const env = { AI_CHECK_KV: kv() };
  /* ohne KI_DB/ADMIN_DB läuft die Anfrage bis zum CRM und endet mit 502 – entscheidend ist nur, wann 429 kommt */
  for (let i = 0; i < 10; i++) assert.notEqual((await lead({ request: req('/api/lead', {}, JSON.stringify({ email: 'a@b.de' })), env, waitUntil() {} })).status, 429);
  assert.equal((await lead({ request: req('/api/lead', {}, JSON.stringify({ email: 'a@b.de' })), env, waitUntil() {} })).status, 429);
});

test('KI-Admin: Cookie mit fremdem Zweck (z. B. Reporting) wird nicht angenommen', async () => {
  const env = { SSO_SECRET: 'geheim' };
  const fremd = await ssoSign('geheim', { email: 'x@lb.de', exp: Date.now() + 60000 });
  assert.equal(await ssoAuthorized(req('/ki-sichtbarkeits-check/admin', { Cookie: 'lb_ki_sso=' + fremd }), env), null);
  const eigen = await ssoSign('geheim', { aud: 'ki-sitzung', email: 'x@lb.de', exp: Date.now() + 60000 });
  assert.equal(await ssoAuthorized(req('/ki-sichtbarkeits-check/admin', { Cookie: 'lb_ki_sso=' + eigen }), env), true);
});

test('KI-Admin: Basic Auth nach 20 Fehlversuchen je IP gesperrt', async () => {
  const env = { KI_ADMIN_PASSWORD: 'richtig', AI_CHECK_KV: kv() };
  const auth = (pw) => req('/ki-sichtbarkeits-check/admin', { Authorization: 'Basic ' + btoa('x:' + pw) });
  assert.equal(await basicOk(auth('richtig'), env), true);
  for (let i = 0; i < 20; i++) assert.equal(await basicOk(auth('falsch'), env), false);
  assert.equal(await basicOk(auth('richtig'), env), false);
});
