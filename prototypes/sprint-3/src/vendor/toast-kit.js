/* toast-kit.js — sprint-2 / sprint-3: every module toast ([data-ub-toast]) uses the DS Sonner look, top-right. */
(function () {
  if (window.__ubToastKit) return; window.__ubToastKit = 1;
  var ic = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><path d='m9 12 2 2 4-4'/></svg>\")";
  var css = [
    '[data-ub-toast]{position:fixed!important;top:20px!important;right:20px!important;left:auto!important;bottom:auto!important;transform:none!important;z-index:1000!important;',
    'width:min(380px,calc(100vw - 40px))!important;max-width:none!important;box-sizing:border-box!important;display:flex!important;align-items:flex-start!important;gap:12px!important;',
    'padding:14px 16px!important;border-radius:16px!important;border:1px solid var(--border)!important;background:var(--popover,var(--background,#fff))!important;color:var(--popover-foreground,var(--foreground))!important;',
    'box-shadow:0 10px 30px -12px rgba(30,10,60,.25),0 4px 12px -6px rgba(30,10,60,.12)!important;font-size:14px!important;line-height:20px!important;font-weight:500!important;text-align:left!important;',
    'animation:ubToastIn .22s ease-out both}',
    '[data-ub-toast]:not(:has(svg))::before{content:"";flex:none;width:18px;height:18px;margin-top:1px;background:var(--status-success-dot,#16a34a);-webkit-mask:' + ic + ' center/contain no-repeat;mask:' + ic + ' center/contain no-repeat}',
    '[data-ub-toast] svg{color:var(--status-success-dot,#16a34a)}',
    '@keyframes ubToastIn{from{opacity:0;translate:0 -8px}to{opacity:1;translate:0 0}}'
  ].join('');
  var st = document.createElement('style'); st.setAttribute('data-ub-toast-kit', ''); st.textContent = css; (document.head || document.documentElement).appendChild(st);
})();

