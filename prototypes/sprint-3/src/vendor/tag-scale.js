/* Tag scale — chuẩn hoá tag / badge trên mọi trang (vùng nội dung, drawer, dialog).
   Hai cỡ: nhỏ cao 20px chữ 10px (tag đang ≤ 22px, dùng trong bảng, thẻ dày), lớn cao 24px chữ 12px (tag đang ≥ 23px).
   Tag nào cũng có viền 1px; tag chưa có viền lấy viền theo màu chữ của chính nó. Màu, bo góc, chấm trạng thái giữ nguyên. */
(function () {
  if (window.__ubTagScale) return; window.__ubTagScale = true;
  var ROOT = 'main,[data-slot=sheet-content],[role=dialog],aside[data-ub-drawer]';
  var NOT = 'button,a,[role=tab],[role=switch],input,select,textarea,label,nav,[data-no-tag-scale]';
  function px(v) { return parseFloat(v) || 0; }
  function isTag(e, cs) {
    if (!/flex/.test(cs.display)) return false;
    var r = e.getBoundingClientRect(); if (r.height < 15 || r.height > 27 || r.width < 16 || r.width > 240) return false;
    if (px(cs.borderTopLeftRadius) < 5) return false;
    var t = (e.textContent || '').trim(); if (!t || t.length > 32) return false;
    var bg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent', bd = px(cs.borderTopWidth) > 0;
    if (!bg && !bd) return false;
    var kids = e.querySelectorAll('*');
    for (var i = 0; i < kids.length; i++) { var k = kids[i], kc = getComputedStyle(k); if (/flex/.test(kc.display) && k.getBoundingClientRect().height > 14 && (k.textContent || '').trim().length > 1) return false; }
    return true;
  }
  function fix(e) {
    if (e.__tg) return; var cs = getComputedStyle(e); if (e.closest(NOT) || !isTag(e, cs)) return;
    var big = e.getBoundingClientRect().height >= 23, h = big ? 24 : 20, fs = big ? 12 : 10, padX = big ? 10 : 8;
    var st = e.style;
    st.setProperty('box-sizing', 'border-box', 'important');
    st.setProperty('height', h + 'px', 'important'); st.setProperty('min-height', h + 'px', 'important'); st.setProperty('max-height', h + 'px', 'important');
    st.setProperty('font-size', fs + 'px', 'important'); st.setProperty('line-height', (h - 2) + 'px', 'important');
    st.setProperty('padding-top', '0', 'important'); st.setProperty('padding-bottom', '0', 'important');
    var w = e.getBoundingClientRect().width, round = px(cs.borderTopLeftRadius) >= h / 2 - 1;
    var short = (e.textContent || '').trim().length <= 2;
    if (short && round) { st.setProperty('min-width', h + 'px', 'important'); st.setProperty('padding-left', '6px', 'important'); st.setProperty('padding-right', '6px', 'important'); st.setProperty('justify-content', 'center', 'important'); }
    else { st.setProperty('padding-left', padX + 'px', 'important'); st.setProperty('padding-right', padX + 'px', 'important'); }
    if (px(cs.borderTopWidth) === 0) st.setProperty('border', '1px solid color-mix(in oklab, currentColor 28%, transparent)', 'important');
    else { st.setProperty('border-width', '1px', 'important'); st.setProperty('border-style', 'solid', 'important'); }
    var svgs = e.querySelectorAll('svg'); for (var i = 0; i < svgs.length; i++) { var s = big ? 12 : 10; svgs[i].style.setProperty('width', s + 'px', 'important'); svgs[i].style.setProperty('height', s + 'px', 'important'); }
    e.__tg = h;
  }
  function pass() { var roots = document.querySelectorAll(ROOT); for (var r = 0; r < roots.length; r++) { var els = roots[r].querySelectorAll('span,div'); for (var i = 0; i < els.length; i++) { try { fix(els[i]); } catch (x) {} } } }
  var raf = 0; function sched() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; pass(); }); }
  function start() { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); window.addEventListener('resize', sched); sched(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

