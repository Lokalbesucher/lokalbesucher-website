/**
 * POST /api/lead — serverseitiger Proxy fuer alle Lead-Formulare.
 *
 * Warum ueberhaupt ein Proxy?
 *  - services.leadconnectorhq.com und hooks.zapier.com stehen auf gaengigen
 *    Adblocker-/Trackingschutz-Listen. Der Browser-Request stirbt dann lokal,
 *    ohne dass wir davon je erfahren — der Lead ist weg. Same-Origin /api/lead
 *    wird nicht geblockt.
 *  - Serverseitig koennen wir sauber wiederholen und echte Statuscodes lesen
 *    (statt mode:"no-cors" mit undurchsichtiger Antwort).
 *
 * Antwort:
 *   200 {ok:true, via:"<ziel>"}       — zugestellt
 *   502 {ok:false, reason:"..."}      — nicht zugestellt; der Client faellt
 *                                       dann auf Direktversand bzw. Mailto zurueck
 */

import { logLead, markLeadDelivery } from '../_lib/kilog.js';
import { crmLead } from '../_lib/crm.js';
import { zuViele } from '../_lib/limit.js';

/* Höchstens so viele Anfragen je IP und Stunde (Check 10.12.2026). Darüber 429: lead.js im Browser fällt dann auf
   den Mail-Link zurück, eine echte Anfrage geht also nicht verloren; Skripte fluten aber weder CRM noch Postfach. */
const MAX_JE_STUNDE = 10;

/* Seit 30.11.2026 keine Weiterleitung an GoHighLevel/Zapier mehr (Tobias: „alles in mein CRM, nichts mehr in GHL“).
   Jede Anfrage: Protokoll (KI_DB.leads) + Admin-CRM (events) + Sofort-Mail, siehe _lib/crm.js. */

const MAX_BODY = 16 * 1024;

const json = (obj, status) => new Response(JSON.stringify(obj), {
  status,
  headers: { 'Content-Type': 'application/json;charset=utf-8', 'Cache-Control': 'no-store' }
});

export async function onRequestPost(ctx) {
  const { request, env } = ctx;
  let data;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ ok: false, reason: 'payload-too-large' }, 413);
    data = JSON.parse(raw);
  } catch {
    return json({ ok: false, reason: 'bad-json' }, 400);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ ok: false, reason: 'bad-payload' }, 400);
  }
  if (await zuViele(env, request, 'lead', MAX_JE_STUNDE)) return json({ ok: false, reason: 'limit' }, 429);

  /* Historisch gewachsen: manche Formulare schicken "Google Business Agentur",
     andere "google-business-agentur". Beides muss dasselbe Ziel treffen. */
  const source = typeof data.source === 'string' ? data.source : '';
  const key = source.trim().toLowerCase().replace(/\s+/g, '-');

  /* ZUERST in unsere eigene Tabelle (D1) schreiben, DANN weiterleiten. Faellt
     der Webhook aus, steht die Anfrage trotzdem unter
     /ki-sichtbarkeits-check/admin — kein Lead geht mehr still verloren. */
  const leadId = await logLead(env, request, { ...data, source: source || 'unbekannt' }, key || 'default');
  const mark = (ok, why) => {
    const p = markLeadDelivery(env, leadId, ok, why);
    if (ctx.waitUntil) ctx.waitUntil(p);
  };

  const r = await crmLead(env, request, data, source || 'unbekannt');
  if (r && (r.id || r.mail)) { mark(true); return json({ ok: true, via: 'crm' }, 200); }
  const reason = 'crm-fehler';
  mark(false, reason);
  return json({ ok: false, reason }, 502);
}
