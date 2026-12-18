// ub-boot.js — smooth page-to-page navigation for the v3 portal pages.
// Load it in <head> BEFORE support.js. It:
//  1. paints the shell background + a skeleton of the glass shell on the very first frame (no blank page),
//  2. cross-fades between pages with the browser's cross-document View Transitions (where supported),
//  3. prefetches the HTML of linked pages on hover / when idle so the next page arrives faster,
//  4. fades the skeleton out once UbV3GlassShell has mounted and the page styles are applied.
(function () {
  if (window.__ubBoot) return; window.__ubBoot = true;
  // Modules embedded in the tao-tenant-v3 hub render their content without a second shell
  window.UbPassThrough = window.UbPassThrough || function (p) { return p.children || null; };
  var d = document, de = d.documentElement;
  var dark = false; try { dark = localStorage.getItem('ub-dark') === '1'; } catch (e) {}
  var W = window.innerWidth || 1280;
  var railOpen = W >= 1180; try { var ro = localStorage.getItem('ub-rail-open'); if (ro !== null) railOpen = ro === '1'; } catch (e) {}

  // Same backgrounds and glass tokens as ub-v3-shell-glass.js
  var BG_L = 'radial-gradient(1100px 760px at 0px 0px, rgba(196,170,238,.55) 0%, rgba(214,196,244,.32) 38%, transparent 72%) no-repeat, linear-gradient(135deg, #e4d8f7 0px, #efe8fa 260px, #f8f5fd 520px, #ffffff 820px) no-repeat, #ffffff';
  var BG_D = 'radial-gradient(60% 55% at 0% 0%, rgba(88,28,135,.55) 0%, transparent 70%), radial-gradient(50% 45% at 100% 0%, rgba(59,7,100,.6) 0%, transparent 70%), linear-gradient(180deg, #160f22 0%, #0c0912 100%)';
  var G = dark
    ? { bg: 'rgba(255,255,255,.06)', bd: 'rgba(255,255,255,.12)', sh: 'inset 0 1px 0 rgba(255,255,255,.08), 0 12px 40px -14px rgba(0,0,0,.55)', bar: 'rgba(255,255,255,.08)' }
    : { bg: 'rgba(255,255,255,.42)', bd: 'rgba(255,255,255,.7)', sh: 'inset 0 1px 0 rgba(255,255,255,.8), 0 12px 40px -14px rgba(76,29,149,.22)', bar: 'rgba(132,46,218,.08)' };

  var css = ''
    // Chart & visualization palette (UrBox) — overrides the design-system --chart-* tokens on every portal page
    + 'html:root{--chart-1:#ddd6ff;--chart-2:oklch(0.894 0.057 293.283);--chart-3:oklch(0.969 0.016 293.756);--chart-4:oklch(0.431 0.206 292.581);--chart-5:oklch(0.614 0.234 293.009)}'
    + '@view-transition{navigation:auto}'
    + '::view-transition-old(root),::view-transition-new(root){animation-duration:180ms;animation-timing-function:ease}'
    + 'html,body{background:' + (dark ? '#0c0912' : '#ffffff') + ';margin:0}'
    + '#ub-boot{position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:' + (dark ? BG_D : BG_L) + ';opacity:1;transition:opacity 180ms ease;overflow:hidden}'
    + '#ub-boot.ub-out{opacity:0}'
    + '#ub-boot .g{background:' + G.bg + ';border:1px solid ' + G.bd + ';box-shadow:' + G.sh + ';-webkit-backdrop-filter:blur(28px) saturate(170%);backdrop-filter:blur(28px) saturate(170%);box-sizing:border-box}'
    + '#ub-boot .b{background:' + G.bar + ';border-radius:12px;animation:ubpulse 1.4s ease-in-out infinite}'
    + '@keyframes ubpulse{0%,100%{opacity:1}50%{opacity:.55}}'
    + '@media (prefers-reduced-motion:reduce){#ub-boot .b{animation:none}#ub-boot{transition:none}::view-transition-old(root),::view-transition-new(root){animation:none}}';
  var st = d.createElement('style'); st.id = 'ub-boot-css'; st.textContent = css; (d.head || de).appendChild(st);

  // Skeleton that mirrors the shell: top bar pills, icon rail, page title, KPI row, content card
  var rail = W >= 760, wide = W >= 1180, rw = railOpen ? 248 : 52;
  var pill = function (w, extra) { return '<div class="g" style="height:52px;width:' + w + ';border-radius:999px;flex:none;' + (extra || '') + '"></div>'; };
  var bar = function (w, h, extra) { return '<div class="b" style="width:' + w + ';height:' + h + 'px;' + (extra || '') + '"></div>'; };
  var html = ''
    + '<div style="display:flex;align-items:center;gap:12px;padding:20px 24px 0">'
    +   pill('176px')
    +   '<div style="flex:1;display:flex;justify-content:center">' + (wide ? pill('420px') : '') + '</div>'
    +   pill('112px') + pill('100px') + pill(W >= 760 ? '200px' : '52px')
    + '</div>'
    + '<div style="display:flex;align-items:flex-start">'
    +   (rail ? '<div class="g" style="margin:20px 0 0 24px;width:' + rw + 'px;height:calc(100vh - 112px);border-radius:' + (railOpen ? 24 : 28) + 'px;flex:none"></div>' : '')
    +   '<div style="flex:1;min-width:0;padding:28px 24px;display:flex;flex-direction:column;gap:20px">'
    +     '<div class="g" style="border-radius:28px;padding:28px;display:flex;flex-direction:column;gap:12px">' + bar('min(320px,70%)', 40) + bar('min(520px,90%)', 16) + '</div>'
    +     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:16px">'
    +       [0, 1, 2, 3].map(function () { return '<div class="g" style="height:112px;border-radius:24px;padding:22px 24px;display:flex;flex-direction:column;gap:12px">' + bar('40%', 12) + bar('60%', 28) + '</div>'; }).join('')
    +     '</div>'
    +     '<div class="g" style="height:320px;border-radius:28px;padding:24px 28px;display:flex;flex-direction:column;gap:14px">' + bar('30%', 20) + bar('100%', 12) + bar('92%', 12) + bar('96%', 12) + bar('80%', 12) + '</div>'
    +   '</div>'
    + '</div>';
  var sk = d.createElement('div'); sk.id = 'ub-boot'; sk.setAttribute('aria-hidden', 'true'); sk.innerHTML = html;
  de.appendChild(sk); // body does not exist yet; <html> accepts the overlay and it paints on the first frame

  // Fade the skeleton out when the shell has mounted and the stylesheets are in
  var done = false;
  function sheetsReady() {
    var ls = d.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < ls.length; i++) { try { if (!ls[i].sheet) return false; } catch (e) {} }
    return true;
  }
  function hide() {
    if (done) return; done = true;
    var el = d.getElementById('ub-boot'); if (!el) return;
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('ub-out'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220); }); });
  }
  function whenStyled(t0) {
    if (done) return;
    if (sheetsReady() || Date.now() - t0 > 1200) { hide(); return; }
    setTimeout(function () { whenStyled(t0); }, 40);
  }
  window.addEventListener('ub-shell-ready', function () { whenStyled(Date.now()); });
  // Pages without the glass shell: hide once the page root has real content
  d.addEventListener('DOMContentLoaded', function () {
    var x = d.querySelector('x-dc'), usesShell = !!x && /ub-v3-shell-glass/.test(x.innerHTML), t0 = Date.now();
    if (window.__ubShellReady) { whenStyled(Date.now()); return; }
    (function poll() {
      if (done) return;
      if (Date.now() - t0 > 8000) { hide(); return; } // never leave the skeleton up
      if (!usesShell) { var r = d.getElementById('dc-root'); if (r && r.children.length && r.innerText.trim().length > 20) { whenStyled(Date.now()); return; } }
      setTimeout(poll, 60);
    })();
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) hide(); }); // back/forward cache

  // Prefetch linked pages: on hover/focus, and the main portal pages when the browser is idle
  var seen = {};
  function prefetch(href) {
    try {
      var u = new URL(href, document.baseURI); if (u.origin !== location.origin || !/\.dc\.html$/i.test(u.pathname)) return;
      var key = u.pathname; if (seen[key] || key === location.pathname) return; seen[key] = 1;
      var l = d.createElement('link'); l.rel = 'prefetch'; l.href = u.pathname; d.head.appendChild(l);
    } catch (e) {}
  }
  function onIntent(e) { var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (a) prefetch(a.getAttribute('href')); }
  d.addEventListener('pointerover', onIntent, { passive: true });
  d.addEventListener('focusin', onIntent);
  d.addEventListener('touchstart', onIntent, { passive: true });
  var MAIN = ['client-dashboard-v3.dc.html', 'campaigns-v3.dc.html', 'tao-tenant-v3.dc.html', 'offer-hub-v3.dc.html', 'customer-data-v3.dc.html', 'analytics-v3.dc.html', 'rewards-collections-v3.dc.html', 'customer-value-v3.dc.html'];
  window.addEventListener('load', function () {
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1500); };
    idle(function () { MAIN.forEach(prefetch); });
  });
})();

