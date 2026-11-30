/* chat.js — eigener Chat auf lokalbesucher.de (30.11.2026). Ersetzt den Leadinfo-Leadbot.
   Lädt verzögert über third-party.js (erst nach Nutzerinteraktion). Keine Cookies, kein Tracking.
   Verlauf nur im Tab (sessionStorage), auf dem Server wird nur gespeichert, wenn der Besucher Kontaktdaten nennt.
   Backend: POST /api/chat (functions/api/chat.js) → Admin-CRM. */
(function () {
  'use strict';
  if (window.__lbChat) return; window.__lbChat = true;
  var KEY = 'lb-chat', WA = 'https://wa.me/4915122358883';
  var HALLO = 'Hi! Ich bin der Chat-Assistent von Lokalbesucher. Frag mich alles zu deinem Google-Profil, Bewertungen oder unseren Preisen. Wenn du magst, meldet sich danach jemand aus dem Team bei dir.';
  var st = { offen: false, start: false, verlauf: [] };
  try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.verlauf)) { st.verlauf = s.verlauf; st.start = !!s.start; } } catch (e) {}
  function merke() { try { sessionStorage.setItem(KEY, JSON.stringify({ start: st.start, verlauf: st.verlauf.slice(-24) })); } catch (e) {} }

  var css = '.lbc-k{position:fixed;right:16px;bottom:16px;z-index:9998;width:54px;height:54px;border-radius:50%;border:0;background:#ffbd59;color:#14243d;box-shadow:0 8px 24px rgba(0,0,0,.28);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s ease-out}' +
    '.lbc-k:hover{transform:translateY(-2px)}.lbc-k:focus-visible{outline:3px solid #fff;outline-offset:3px}.lbc-k svg{width:26px;height:26px}' +
    '.lbc{position:fixed;right:16px;bottom:86px;z-index:9999;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 110px));background:#111328;color:#e8eaf6;border:1px solid #1e2240;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 "DM Sans",Arial,sans-serif}' +
    '.lbc[hidden]{display:none}.lbc-h{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #1e2240;background:#181b35}.lbc-h b{flex:1;font:700 15px Arial,sans-serif}.lbc-h a{color:#3ecf8e;font-size:13px;text-decoration:none}' +
    '.lbc-x{background:none;border:0;color:#e8eaf6;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}.lbc-x:focus-visible{outline:2px solid #ffbd59}' +
    '.lbc-m{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}.lbc-m p{margin:0;padding:9px 12px;border-radius:12px;max-width:86%;white-space:pre-wrap;word-wrap:break-word}' +
    '.lbc-m .a{background:#181b35;border:1px solid #1e2240;align-self:flex-start}.lbc-m .u{background:#ffbd59;color:#14243d;align-self:flex-end}.lbc-m .t{opacity:.7;font-style:italic}' +
    '.lbc-s{padding:14px;border-top:1px solid #1e2240;font-size:12.5px;color:#a9aed0}.lbc-s a{color:#e8eaf6}.lbc-s button{margin-top:10px;width:100%;padding:11px;border:0;border-radius:10px;background:#ffbd59;color:#14243d;font:700 15px Arial,sans-serif;cursor:pointer}' +
    '.lbc-f{display:flex;gap:8px;padding:10px;border-top:1px solid #1e2240}.lbc-f textarea{flex:1;resize:none;height:44px;max-height:120px;background:#0c0e1a;color:#e8eaf6;border:1px solid #1e2240;border-radius:10px;padding:10px;font:inherit}' +
    '.lbc-f textarea:focus{outline:2px solid #ffbd59;outline-offset:1px}.lbc-f button{border:0;border-radius:10px;background:#ffbd59;color:#14243d;font:700 14px Arial,sans-serif;padding:0 14px;cursor:pointer}.lbc-f button:disabled{opacity:.5;cursor:default}' +
    '.lbc-n{font-size:11.5px;color:#a9aed0;padding:0 12px 10px}.lbc-n a{color:inherit}' +
    '@media(max-width:480px){.lbc{right:8px;left:8px;width:auto}}' +
    '@media(prefers-reduced-motion:reduce){.lbc-k{transition:none}}';
  var stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  var k = document.createElement('button'); k.type = 'button'; k.className = 'lbc-k'; k.setAttribute('aria-label', 'Chat öffnen'); k.setAttribute('aria-expanded', 'false'); k.setAttribute('aria-controls', 'lbc');
  k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg>';
  var p = document.createElement('div'); p.className = 'lbc'; p.id = 'lbc'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Chat mit Lokalbesucher');
  p.innerHTML = '<div class="lbc-h"><b>Frag Lokalbesucher</b><a href="' + WA + '" target="_blank" rel="noopener noreferrer">WhatsApp</a><button type="button" class="lbc-x" aria-label="Chat schließen">×</button></div>' +
    '<div class="lbc-m" aria-live="polite"></div><div class="lbc-u"></div>';
  document.body.appendChild(k); document.body.appendChild(p);
  var box = p.querySelector('.lbc-m'), unten = p.querySelector('.lbc-u');

  function blase(cls, t) { var e = document.createElement('p'); e.className = cls; e.textContent = t; box.appendChild(e); box.scrollTop = box.scrollHeight; return e; }
  function zeichne() {
    box.innerHTML = ''; blase('a', HALLO);
    st.verlauf.forEach(function (m) { blase(m.role === 'user' ? 'u' : 'a', m.text); });
    if (!st.start) {
      unten.innerHTML = '<div class="lbc-s">Die Antworten schreibt ein KI-Assistent. Deine Nachrichten gehen dafür an unseren Dienstleister Anthropic (USA). Gespeichert wird bei uns nur, wenn du uns deine Kontaktdaten gibst. Keine Cookies. <a href="/datenschutz/#chat">Datenschutz</a><button type="button">Chat starten</button></div>';
      unten.querySelector('button').onclick = function () { st.start = true; merke(); zeichne(); var t = unten.querySelector('textarea'); if (t) t.focus(); };
    } else {
      unten.innerHTML = '<form class="lbc-f"><label for="lbc-t" style="position:absolute;left:-9999px">Deine Nachricht</label><textarea id="lbc-t" maxlength="1000" placeholder="Deine Frage …" rows="1"></textarea><button type="submit">Senden</button></form><div class="lbc-n">KI-Assistent, Antworten ohne Gewähr · <a href="/datenschutz/#chat">Datenschutz</a></div>';
      var f = unten.querySelector('form'), t = unten.querySelector('textarea'), b = unten.querySelector('button');
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit')); } });
      f.onsubmit = function (e) {
        e.preventDefault(); var text = t.value.trim(); if (!text || b.disabled) return;
        t.value = ''; st.verlauf.push({ role: 'user', text: text }); merke(); blase('u', text);
        var warte = blase('a t', 'schreibt …'); b.disabled = true;
        fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ verlauf: st.verlauf.slice(-24) }) })
          .then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (j) { var a = (j && j.antwort) || 'Da hat gerade etwas nicht geklappt. Schreib uns gern per WhatsApp: +49 151 22358883.'; warte.remove(); st.verlauf.push({ role: 'assistant', text: a }); merke(); blase('a', a); })
          .catch(function () { warte.remove(); blase('a', 'Keine Verbindung. Schreib uns gern per WhatsApp: +49 151 22358883.'); })
          .then(function () { b.disabled = false; t.focus(); });
      };
    }
  }
  function auf(x) { st.offen = x; p.hidden = !x; k.setAttribute('aria-expanded', String(x)); k.setAttribute('aria-label', x ? 'Chat schließen' : 'Chat öffnen'); if (x) { zeichne(); var f = p.querySelector('textarea,.lbc-s button'); if (f) f.focus(); } else k.focus(); }
  /* Lage (Tobias: „nichts dumm überlagern“): über dem WhatsApp-Knopf bzw. der mobilen CTA-Leiste stapeln,
     solange der Cookie-Banner offen ist, ausblenden. */
  function lage() {
    var h = window.innerHeight, w = window.innerWidth, unten = 16, rechts = 16, leiste = 0, wa = null;
    function sicht(e) { if (!e) return null; var r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width && r.height && cs.display !== 'none' && cs.visibility !== 'hidden' ? r : null; }
    var sc = sicht(document.querySelector('.sticky-cta')); if (sc) leiste = Math.round(h - sc.top);
    wa = sicht(document.querySelector('.wa-float')) || sicht(document.querySelector('.whatsapp-float'));
    if (wa && wa.right > w - 160) {
      if (w < 768) { unten = Math.round(h - wa.bottom); rechts = Math.round(w - wa.left + 10); }   /* Handy: neben WhatsApp, nicht höher ins Bild */
      else unten = Math.round(h - wa.top + 12);                                                       /* Desktop: darüber */
    } else if (leiste) unten = leiste + 12;
    k.style.bottom = unten + 'px'; k.style.right = rechts + 'px';
    var pu = Math.max(unten, leiste) + 70; p.style.bottom = pu + 'px';
    p.style.height = 'min(560px, calc(100vh - ' + (pu + 24) + 'px))';
    k.style.display = document.getElementById('lb-cookie-banner') ? 'none' : '';
  }
  lage(); window.addEventListener('resize', lage, { passive: true });
  try { var mo = new MutationObserver(lage); mo.observe(document.body, { childList: true }); } catch (e) {}
  k.onclick = function () { auf(!st.offen); };
  p.querySelector('.lbc-x').onclick = function () { auf(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st.offen) auf(false); });
})();
