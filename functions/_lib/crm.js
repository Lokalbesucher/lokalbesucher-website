/* Website-Anfragen ins Admin-CRM (Tobias 30.11.2026: „die Leads aus GHL bekomme ich nie mit, da entgeht uns Geld“).
   Jede Formular-Anfrage landet zusätzlich zur GHL-Weiterleitung als Lead in der Admin-Datenbank (events, kind 'lead',
   data.quelle = 'website') und löst sofort eine Mail an MAIL_TO bzw. info@lokalbesucher.de aus.
   Binding ADMIN_DB = D1 lokalbesucher-admin (wrangler.toml), Mail über Resend (Secret RESEND_API_KEY). */

const s = (v, n = 300) => (v == null || v === '' ? null : String(v).slice(0, n));
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function crmLead(env, request, data, source) {
  const firma = s(data.companyName || data.company || data.firma), name = s(data.name), email = s(data.email), tel = s(data.phone || data.telefon || data.tel);
  if (!email && !tel) return null;
  let mail = false;                       // ohne Kontaktweg kein Lead
  const page = s(request.headers.get('Referer'));
  const extra = {};
  for (const [k, v] of Object.entries(data)) if (!['name', 'email', 'phone', 'telefon', 'tel', 'company', 'companyName', 'firma', 'cf-turnstile-response', 'turnstile'].includes(k) && v != null && v !== '') extra[k] = typeof v === 'string' ? v.slice(0, k === 'chat' ? 6000 : 1000) : v;
  /* feste Felder zuletzt: Formularfelder dürfen quelle/formular nicht überschreiben (Check 10.12.2026) */
  const d = { ...extra, quelle: 'website', formular: source };
  let id = null;
  if (env.ADMIN_DB) {
    try {
      const gclid = s(data.gclid), fbclid = s(data.fbclid);
      const r = await env.ADMIN_DB.prepare('INSERT INTO events (ts, kind, page, firma, name, email, tel, data, gclid, fbclid) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(Date.now(), 'lead', page, firma, name, email, tel, JSON.stringify(d).slice(0, 8000), gclid, fbclid).run();
      id = r.meta && r.meta.last_row_id;
    } catch (e) { console.log('crm', String(e).slice(0, 200)); }
  }
  if (env.RESEND_API_KEY) {
    const zeilen = [['Formular', source], ['Firma', firma], ['Name', name], ['Telefon', tel], ['E-Mail', email], ['Seite', page],
      ...Object.entries(extra).filter(([k]) => !['source', 'page', 'delivery', 'received_at'].includes(k)).slice(0, 12).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])]
      .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6170">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('');
    const link = id ? `https://lokalbesucher.de/admin/vertrieb/${id}` : 'https://lokalbesucher.de/admin/vertrieb';
    try {
      const rm = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: 'Lokalbesucher Website <anfrage@send.lokalbesucher.de>', to: [env.MAIL_TO || 'info@lokalbesucher.de'], reply_to: email || undefined,
          subject: `Neue Anfrage über die Website: ${firma || name || email || tel}`.replace(/[\r\n]+/g, ' '),
          html: `<div style="font:15px/1.5 Arial,sans-serif;color:#14243d"><p>Neue Anfrage über das Formular <b>${esc(source)}</b> auf lokalbesucher.de.</p><table>${zeilen}</table><p><a href="${link}" style="display:inline-block;background:#ffbd59;color:#14243d;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700">Im CRM öffnen</a></p></div>` }) });
      mail = rm.ok; if (!rm.ok) console.log('crm-mail', rm.status, (await rm.text()).slice(0, 200));
    } catch (e) { console.log('crm-mail', String(e).slice(0, 200)); }
  }
  return { id, mail };
}
