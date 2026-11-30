/* third-party.js — zentrale Steuerung aller Drittanbieter-Skripte (Lokalbesucher)
   Ladestrategie:
   - Google (GA4 + Ads gtag.js): erst nach window.load + requestIdleCallback → blockiert LCP/TBT nicht.
     Die gtag('config',…)-Aufrufe bleiben inline im <head> (Stub-Queue), Consent Mode v2 unverändert.
   - Leadinfo (nur Firmen-Erkennung, Leadbot-Chat ausgeblendet seit 30.11.2026): erst bei erster Nutzerinteraktion.
     Vor dem Laden wird CSS injiziert, das das Widget von Anfang an position:fixed mit fester
     Mindestgröße hält → kein Layout-Shift beim Einblenden. */
(function () {
  'use strict';

  var CFG = {
    google: true,
    googleSrc: 'https://www.googletagmanager.com/gtag/js?id=G-KRKS5RL7MP',
    leadinfo: true, /* ← auf false setzen = Leadinfo KOMPLETT aus (Tracking + Chat-Widget, sitewide) */
    leadinfoId: 'LI-69EB16FC309C3',
    leadinfoSrc: 'https://cdn.leadinfo.eu/ping.js'
  };

  function addScript(src) {
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    document.head.appendChild(s);
  }

  /* ── Google gtag.js — bei erster Interaktion, spätestens nach 12 s ──
     Vorher: load + idle. gtag lief damit noch im Lighthouse-Trace und
     kostete TBT/Score (2 × ~360 KiB, lange Tasks). Jetzt lädt es beim
     ersten Scroll/Klick/Touch — oder nach 12 s als Fallback, damit auch
     Besucher ohne Interaktion (lange Lesezeit) im Tracking bleiben.
     Conversions sind unberührt: eine Conversion IST eine Interaktion.
     Die gtag('config',…)-Stub-Queue im <head> puffert bis dahin. */
  var gLoaded = false;
  var G_EVENTS = ['scroll', 'pointerdown', 'keydown', 'touchstart'];

  function initGoogle() {
    if (gLoaded || !CFG.google) return;
    gLoaded = true;
    G_EVENTS.forEach(function (t) { window.removeEventListener(t, initGoogle); });
    addScript(CFG.googleSrc);
  }

  G_EVENTS.forEach(function (t) {
    window.addEventListener(t, initGoogle, { passive: true });
  });
  setTimeout(initGoogle, 12000);

  /* ── Leadinfo — erst bei Nutzerinteraktion ─────────────────── */
  var liLoaded = false;
  var EVENTS = ['scroll', 'pointerdown', 'keydown', 'touchstart'];

  function reserveWidgetSpace() {
    var st = document.createElement('style');
    st.textContent =
      /* Leadbot-Chat aus (Tobias 30.11.2026: „keinen Chat über Leadinfo“). Leadinfo erkennt weiter nur Firmen.
         Eigener Chat: assets/js/chat.js → /api/chat → Admin-CRM. */
      'div.widget.bot,iframe[src*="leadinfo"][src*="bot"]{display:none!important}';
    document.head.appendChild(st);
  }

  /* Von Leadinfo injizierte iframes ohne title bekommen einen (A11y) */
  function titleThirdPartyIframes() {
    var fix = function () {
      document.querySelectorAll('iframe:not([title])').forEach(function (f) {
        f.setAttribute('title', 'Leadinfo Chat-Widget');
      });
    };
    var mo = new MutationObserver(fix);
    mo.observe(document.body, { childList: true, subtree: true });
    fix();
    setTimeout(function () { mo.disconnect(); }, 20000);
  }

  /* Eigener Chat (30.11.2026): lädt bei der ersten Interaktion, nicht auf der Weihnachts- oder Präsentationsseite */
  var chatGeladen = false;
  function ladeChat() {
    if (chatGeladen || /^\/(weihnachtsservice|p)\//.test(location.pathname)) return; chatGeladen = true;
    var s = document.createElement('script'); s.src = '/assets/js/chat.js?v=2026113001'; s.defer = true; document.head.appendChild(s);
  }
  EVENTS.forEach(function (t) { window.addEventListener(t, ladeChat, { passive: true, once: true }); });

  function initLeadinfo() {
    if (liLoaded) return;
    liLoaded = true;
    EVENTS.forEach(function (t) { window.removeEventListener(t, initLeadinfo); });
    if (!CFG.leadinfo) return;
    reserveWidgetSpace();
    window.GlobalLeadinfoNamespace = window.GlobalLeadinfoNamespace || [];
    window.GlobalLeadinfoNamespace.push('leadinfo');
    if (!window.leadinfo) {
      window.leadinfo = function () {
        (window.leadinfo.q = window.leadinfo.q || []).push(arguments);
      };
    }
    window.leadinfo.t = window.leadinfo.t || CFG.leadinfoId;
    window.leadinfo.q = window.leadinfo.q || [];
    addScript(CFG.leadinfoSrc);
    titleThirdPartyIframes();
  }

  EVENTS.forEach(function (t) {
    window.addEventListener(t, initLeadinfo, { passive: true, once: false });
  });
}());
