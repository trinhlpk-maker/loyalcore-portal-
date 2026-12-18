/* Title scale — chuẩn cỡ chữ tiêu đề trên trang (ngoài drawer / dialog).
   Tiêu đề section (card cấp 1, bo góc >= 24px): 20px / 600 / line-height 28px.
   Tiêu đề card con (khối có viền, bo góc 14–23px nằm trong section): 16px / 600 / line-height 24px.
   Chỉ đụng chữ đang 15–22px nằm ở phần đầu khối; hero (44px), chỉ số, nhãn nhỏ và nội dung bảng giữ nguyên. */
(function () {
  if (window.__ubTitleScale) return; window.__ubTitleScale = true;
  var SKIP = '[data-slot=sheet-content],[role=dialog],aside[data-ub-drawer],table,button,a,[role=tablist],nav,label,dl,ol,ul';
  function px(v) { return parseFloat(v) || 0; }
  function leafTitles(box, maxTop, minFs, maxFs, minW) {
    var top = box.getBoundingClientRect().top, out = [];
    var els = box.querySelectorAll('span,h1,h2,h3,h4,div,p');
    for (var i = 0; i < els.length && out.length < 1; i++) {
      var e = els[i]; if (e.closest(SKIP)) continue;
      var t = (e.textContent || '').trim(); if (!t || t.length > 70) continue;
      if (Array.prototype.some.call(e.children, function (c) { return (c.textContent || '').trim() && !c.matches('[data-desc-icon],[data-info-tip],[role=img],svg'); })) continue;
      var r = e.getBoundingClientRect(); if (!r.height || r.top - top > maxTop) continue;
      var cs = getComputedStyle(e), fs = px(cs.fontSize), fw = +cs.fontWeight || 400;
      if (fs < minFs || fs > maxFs || fw < minW) continue;
      out.push(e);
    }
    return out;
  }
  function setT(e, fs, lh) { if (e.__tsDone === fs) return; e.style.setProperty('font-size', fs + 'px', 'important'); e.style.setProperty('line-height', lh + 'px', 'important'); e.style.setProperty('font-weight', '600', 'important'); e.__tsDone = fs; }
  function pass() {
    var main = document.querySelector('main') || document.body;
    var cards = Array.prototype.filter.call(main.querySelectorAll('section,div'), function (c) {
      if (c.closest('[data-slot=sheet-content],[role=dialog],aside[data-ub-drawer]')) return false;
      var cs = getComputedStyle(c); if (px(cs.borderTopLeftRadius) < 24 || cs.display === 'none') return false;
      var r = c.getBoundingClientRect(); if (r.width < 280 || r.height < 60) return false;
      for (var p = c.parentElement; p && p !== main; p = p.parentElement) if (px(getComputedStyle(p).borderTopLeftRadius) >= 24 && p.getBoundingClientRect().width >= 280) return false;
      return true;
    });
    cards.forEach(function (c) {
      leafTitles(c, 90, 16.5, 22.5, 500).forEach(function (e) { setT(e, 20, 28); });
      Array.prototype.forEach.call(c.querySelectorAll('div,section,article,button[role=radio]'), function (k) {
        if (k === c || k.closest(SKIP.replace('button,', ''))) return; var cs = getComputedStyle(k), rad = px(cs.borderTopLeftRadius);
        if (rad < 14 || rad >= 24 || px(cs.borderTopWidth) < 1 && cs.backgroundColor === 'rgba(0, 0, 0, 0)') return;
        var r = k.getBoundingClientRect(); if (r.width < 160 || r.height < 56) return;
        leafTitles(k, 56, 15, 18.5, 600).forEach(function (e) { setT(e, 16, 24); });
      });
      /* tiêu đề nhóm con không có khung (vd. dưới sub-tab) đang 17–19px cũng về 16px */
      if (!c.querySelector('h1')) Array.prototype.forEach.call(c.querySelectorAll('span,h2,h3,h4,div,p'), function (e) {
        if (e.__tsDone || e.closest(SKIP)) return; var t = (e.textContent || '').trim();
        if (!t || t.length > 50 || /^[\d+\-−]/.test(t) || !/[A-Za-zÀ-ỹ]/.test(t)) return;
        if (Array.prototype.some.call(e.children, function (x) { return (x.textContent || '').trim(); })) return;
        var cs = getComputedStyle(e), fs = px(cs.fontSize); if (fs < 16.5 || fs > 19.5 || (+cs.fontWeight || 400) < 500 || !e.getClientRects().length) return;
        setT(e, 16, 24);
      });
    });
  }
  var raf = 0; function sched() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; try { pass(); } catch (e) {} }); }
  function start() { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); window.addEventListener('resize', sched); sched(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

