/* chat.js — eigener Chat auf lokalbesucher.de (30.11.2026). Ersetzt den Leadinfo-Leadbot.
   Seit 10.12.2026 ist das Locally, unsere KI: blauer Pin (wie im Admin src/locally-look.js), atmet, wippt, blinzelt, hüpft beim Öffnen,
   lauscht beim Tippen. Nur CSS, prefers-reduced-motion schaltet es ab. Gelb bleibt für die Knöpfe (CTA).
   Lädt verzögert über third-party.js (erst nach Nutzerinteraktion). Keine Cookies, kein Tracking.
   Verlauf nur im Tab (sessionStorage), auf dem Server wird nur gespeichert, wenn der Besucher Kontaktdaten nennt.
   Backend: POST /api/chat (functions/api/chat.js) → Admin-CRM. */
(function () {
  'use strict';
  if (window.__lbChat) return; window.__lbChat = true;
  var KEY = 'lb-chat', WA = 'https://wa.me/4915122358883';
  var HALLO = 'Hi, ich bin Locally, die KI von Lokalbesucher. Frag mich alles zu deinem Google-Profil, Bewertungen oder unseren Preisen. Wenn du magst, meldet sich danach jemand aus dem Team bei dir.';
  var PIN = '<svg class="lo-svg" viewBox="26 11 98 127" aria-hidden="true"><g class="lo-figur"><circle cx="75" cy="62" r="40" fill="#0c0e1a"/><path fill="#4f82ff" d="M 75 13.31 C 49.47 13.31 28.77 34.00 28.77 59.53 C 28.77 60.21 28.79 60.90 28.82 61.57 C 28.82 61.57 29.10 71.63 31.94 78.57 C 35.50 88.76 44.78 107.01 68.94 133.61 C 72.24 137.24 77.93 137.28 81.28 133.71 C 92.46 121.78 115.12 95 120.28 68.83 C 120.44 68.03 120.58 67.22 120.71 66.41 C 120.71 66.39 120.71 66.37 120.71 66.35 C 120.79 65.87 120.85 65.39 120.90 64.92 C 121.11 63.15 121.21 61.35 121.21 59.53 C 121.21 34.00 100.52 13.31 75 13.31 Z M 53.32 53.01 C 53.32 50.23 55.58 47.97 58.37 47.97 C 61.15 47.97 63.41 50.23 63.41 53.01 C 63.41 55.79 61.15 58.05 58.37 58.05 C 55.58 58.05 53.32 55.79 53.32 53.01 Z M 73.29 95.67 C 66.98 95.67 61.19 93.50 56.60 89.87 L 58.53 87.10 C 62.54 89.98 67.45 91.66 72.76 91.66 C 81.74 91.66 89.59 86.83 93.85 79.62 L 97.02 81.44 C 92.49 89.91 83.56 95.67 73.29 95.67 Z M 99.92 53.45 C 93.55 50.01 89.28 53.45 89.28 53.45 L 88.13 52.16 C 88.33 51.41 89.95 49.59 94.48 49.39 C 99.59 49.38 101.17 51.92 101.17 51.92 Z M 99.92 53.45"/><ellipse class="lo-lid" cx="58.37" cy="53.01" rx="5.6" ry="5.6" fill="#4f82ff"/></g></svg>';
  var st = { offen: false, start: false, verlauf: [] };
  try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.verlauf)) { st.verlauf = s.verlauf; st.start = !!s.start; } } catch (e) {}
  function merke() { try { sessionStorage.setItem(KEY, JSON.stringify({ start: st.start, verlauf: st.verlauf.slice(-24) })); } catch (e) {} }

  var css = '.lbc-k{position:fixed;right:16px;bottom:16px;z-index:9998;width:54px;height:54px;border-radius:50%;border:0;background:#111328;color:#4f82ff;box-shadow:0 8px 24px rgba(0,0,0,.28),0 0 0 2px #4f82ff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s ease-out;padding:6px 0 4px}' +
    '.lbc-k:hover{transform:translateY(-2px)}.lbc-k:focus-visible{outline:3px solid #8fb0ff;outline-offset:3px}.lbc-k .lo-lebt{width:32px;height:42px;display:block}.lbc-h .lo-lebt{width:22px;height:29px;display:block;flex:none}' +
    '.lo-svg{display:block;width:100%;height:100%;overflow:visible}.lo-figur{transform-box:fill-box;transform-origin:50% 92%;animation:lo-atmen 4.2s ease-in-out infinite}.lo-lid{transform-box:fill-box;transform-origin:50% 0;transform:scaleY(0);animation:lo-blinzeln 5.8s ease-in-out infinite}' +
    '.lo-lebt{animation:lo-wippen 3.4s ease-in-out infinite}.lo-lebt .lo-svg{transition:rotate .25s ease-out}.lo-lebt.lo-lauscht .lo-svg{rotate:-7deg}.lo-lebt.lo-hops .lo-svg{animation:lo-hops .3s ease-out}.lo-lebt.lo-denkt .lo-figur{animation-duration:1.4s}' +
    '@keyframes lo-atmen{0%,100%{scale:1}50%{scale:1.035}}@keyframes lo-wippen{0%,100%{translate:0 0}50%{translate:0 -3px}}@keyframes lo-blinzeln{0%,93%,100%{transform:scaleY(0)}95.5%{transform:scaleY(1)}}@keyframes lo-hops{0%{translate:0 0;scale:1}45%{translate:0 -6px;scale:1.08}100%{translate:0 0;scale:1}}' +
    '.lbc{position:fixed;right:16px;bottom:86px;z-index:9999;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 110px));background:#111328;color:#e8eaf6;border:1px solid #1e2240;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 "DM Sans",Arial,sans-serif}' +
    '.lbc[hidden]{display:none}.lbc-h{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:2px solid #4f82ff;background:#181b35}.lbc-h b{flex:1;font:700 15px Arial,sans-serif}.lbc-h a{color:#3ecf8e;font-size:13px;text-decoration:none}' +
    '.lbc-x{background:none;border:0;color:#e8eaf6;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}.lbc-x:focus-visible{outline:2px solid #8fb0ff}' +
    '.lbc-m{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}.lbc-m p{margin:0;padding:9px 12px;border-radius:12px;max-width:86%;white-space:pre-wrap;word-wrap:break-word}' +
    '.lbc-m .a{background:#161c3d;border:1px solid #262b52;border-left:3px solid #4f82ff;align-self:flex-start}.lbc-m .u{background:#2a55c9;color:#fff;align-self:flex-end}.lbc-m .t{opacity:.7;font-style:italic}' +
    '.lbc-s{padding:14px;border-top:1px solid #1e2240;font-size:12.5px;color:#a9aed0}.lbc-s a{color:#e8eaf6}.lbc-s button{margin-top:10px;width:100%;padding:11px;border:0;border-radius:10px;background:#ffbd59;color:#14243d;font:700 15px Arial,sans-serif;cursor:pointer}' +
    '.lbc-f{display:flex;gap:8px;padding:10px;border-top:1px solid #1e2240}.lbc-f textarea{flex:1;resize:none;height:44px;max-height:120px;background:#0c0e1a;color:#e8eaf6;border:1px solid #1e2240;border-radius:10px;padding:10px;font:inherit}' +
    '.lbc-f textarea:focus{outline:2px solid #4f82ff;outline-offset:1px}.lbc-f button{border:0;border-radius:10px;background:#ffbd59;color:#14243d;font:700 14px Arial,sans-serif;padding:0 14px;cursor:pointer}.lbc-f button:disabled{opacity:.5;cursor:default}' +
    '.lbc-n{font-size:11.5px;color:#a9aed0;padding:0 12px 10px}.lbc-n a{color:inherit}' +
    '@media(max-width:480px){.lbc{right:8px;left:8px;width:auto}}' +
    '@media(prefers-reduced-motion:reduce){.lbc-k{transition:none}.lo-figur,.lo-lid,.lo-lebt,.lo-lebt.lo-hops .lo-svg{animation:none}.lo-lebt .lo-svg{transition:none}}';
  var stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  var k = document.createElement('button'); k.type = 'button'; k.className = 'lbc-k'; k.setAttribute('aria-label', 'Chat mit Locally öffnen'); k.setAttribute('aria-expanded', 'false'); k.setAttribute('aria-controls', 'lbc');
  k.innerHTML = '<span class="lo-lebt">' + PIN + '</span>';
  var p = document.createElement('div'); p.className = 'lbc'; p.id = 'lbc'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Chat mit Locally, der KI von Lokalbesucher');
  p.innerHTML = '<div class="lbc-h"><span class="lo-lebt" id="lbc-pin">' + PIN + '</span><b>Frag Locally</b><a href="' + WA + '" target="_blank" rel="noopener noreferrer">WhatsApp</a><button type="button" class="lbc-x" aria-label="Chat schließen">×</button></div>' +
    '<div class="lbc-m" aria-live="polite"></div><div class="lbc-u"></div>';
  document.body.appendChild(k); document.body.appendChild(p);
  var box = p.querySelector('.lbc-m'), unten = p.querySelector('.lbc-u');
  function pin(kl, an) { var e = document.getElementById('lbc-pin'); if (!e) return; if (kl === 'lo-hops') { e.classList.remove(kl); void e.offsetWidth; } e.classList.toggle(kl, an !== false); }
  var lt = null;

  function blase(cls, t) { var e = document.createElement('p'); e.className = cls; e.textContent = t; box.appendChild(e); box.scrollTop = box.scrollHeight; return e; }
  function zeichne() {
    box.innerHTML = ''; blase('a', HALLO);
    st.verlauf.forEach(function (m) { blase(m.role === 'user' ? 'u' : 'a', m.text); });
    if (!st.start) {
      unten.innerHTML = '<div class="lbc-s">Die Antworten schreibt Locally, unser KI-Assistent. Deine Nachrichten gehen dafür an unseren Dienstleister Anthropic (USA). Gespeichert wird bei uns nur, wenn du uns deine Kontaktdaten gibst. Keine Cookies. <a href="/datenschutz/#chat">Datenschutz</a><button type="button">Chat starten</button></div>';
      unten.querySelector('button').onclick = function () { st.start = true; merke(); zeichne(); var t = unten.querySelector('textarea'); if (t) t.focus(); };
    } else {
      unten.innerHTML = '<form class="lbc-f"><label for="lbc-t" style="position:absolute;left:-9999px">Deine Nachricht</label><textarea id="lbc-t" maxlength="1000" placeholder="Deine Frage …" rows="1"></textarea><button type="submit">Senden</button></form><div class="lbc-n">KI-Assistent, Antworten ohne Gewähr · <a href="/datenschutz/#chat">Datenschutz</a></div>';
      var f = unten.querySelector('form'), t = unten.querySelector('textarea'), b = unten.querySelector('button');
      t.addEventListener('input', function () { pin('lo-lauscht'); clearTimeout(lt); lt = setTimeout(function () { pin('lo-lauscht', false); }, 900); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit')); } });
      f.onsubmit = function (e) {
        e.preventDefault(); var text = t.value.trim(); if (!text || b.disabled) return;
        t.value = ''; st.verlauf.push({ role: 'user', text: text }); merke(); blase('u', text);
        var warte = blase('a t', 'Locally schreibt …'); b.disabled = true; pin('lo-denkt');
        fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ verlauf: st.verlauf.slice(-24) }) })
          .then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (j) { var a = (j && j.antwort) || 'Da hat gerade etwas nicht geklappt. Schreib uns gern per WhatsApp: +49 151 22358883.'; warte.remove(); pin('lo-denkt', false); pin('lo-hops'); st.verlauf.push({ role: 'assistant', text: a }); merke(); blase('a', a); })
          .catch(function () { warte.remove(); pin('lo-denkt', false); blase('a', 'Keine Verbindung. Schreib uns gern per WhatsApp: +49 151 22358883.'); })
          .then(function () { b.disabled = false; t.focus(); });
      };
    }
  }
  function auf(x) { st.offen = x; p.hidden = !x; k.setAttribute('aria-expanded', String(x)); k.setAttribute('aria-label', x ? 'Chat schließen' : 'Chat mit Locally öffnen'); if (x) { zeichne(); pin('lo-hops'); var f = p.querySelector('textarea,.lbc-s button'); if (f) f.focus(); } else k.focus(); }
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
