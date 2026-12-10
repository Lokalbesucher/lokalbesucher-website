/**
 * Einfache Mengenbremse je IP für öffentliche Formulare (Sicherheits-Check 10.12.2026).
 * Zähler in KV (AI_CHECK_KV) je Art, IP und Stunde. Ohne KV oder IP bremst sie nicht (lokale Tests).
 * Rückgabe true = Grenze erreicht, die Anfrage soll mit 429 abgelehnt werden.
 */
export async function zuViele(env, request, art, max) {
  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!env.AI_CHECK_KV || !ip) return false;
  const k = 'rl:' + art + ':' + ip + ':' + new Date().toISOString().slice(0, 13);
  const n = +(await env.AI_CHECK_KV.get(k)) || 0;
  if (n >= max) return true;
  await env.AI_CHECK_KV.put(k, String(n + 1), { expirationTtl: 3700 });
  return false;
}

/* Betreffzeilen: keine Zeilenumbrüche aus Formularfeldern */
export const zeile = (s) => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ');
