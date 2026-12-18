/* desc-tooltip.js v4 (10/11/2026) — v4 thêm nguồn 5: phần tử gắn data-as-tip (mô tả do trang chỉ định) → ẩn, ⓘ đặt sau tiêu đề gần nhất phía trước (tiêu đề ≥ 15px đậm, hoặc phần tử data-tip-title), dò ngược tối đa 4 cấp cha.
   v3 (10/11/2026) — v3 thêm nguồn 4: trong drawer [data-ub-drawer] (gắn bởi dw-sync.py), mọi mô tả dưới tiêu đề drawer / tiêu đề nhóm
   và mọi dòng gợi ý dưới ô nhập (kể cả khi không nằm trong <label>, kể cả dòng có số như giới hạn) đều thành ⓘ. Bộ đếm ký tự (12/120) giữ nguyên.
   v2 (02/11/2026) — UI sạch: mọi dòng mô tả / caption dưới tiêu đề và mọi dòng gợi ý dưới nhãn trường form
   được gom thành biểu tượng ⓘ đặt sau tiêu đề / nhãn; nội dung hiện bằng tooltip khi hover hoặc focus. Nạp qua helmet ở mọi trang v3.
   Ba nguồn tooltip:
   1. Mô tả dưới tiêu đề — cặp (tiêu đề, mô tả) là hai con duy nhất của một khối; tiêu đề = H1–H4 hoặc chữ đậm ≥ 15px.
      Gồm cả banner đầu trang (chữ trắng): biểu tượng lấy màu theo tiêu đề.
   2. Gợi ý dưới nhãn trường — chữ muted nằm trong <label> sau ô nhập, hoặc ngay sau <label>; biểu tượng đặt sau chữ nhãn.
   3. data-info-tip="…" gắn tay trên phần tử bất kỳ.
   Không chuyển: thông báo lỗi / trạng thái (role=alert|status|note), chữ trong bảng, chữ có nút / link / ô nhập bên trong,
   và dòng mang số liệu (≥ 2 chữ số: mã, ngày, số tiền) — đó là dữ liệu, không phải mô tả. */
(function () {
  if (window.__descTip) return; window.__descTip = true;
  var css = document.createElement('style');
  css.textContent = '[data-desc-tip]{display:none!important}[data-desc-row]{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;column-gap:8px!important}' +
    '[data-desc-icon]{display:inline-flex;align-items:center;justify-content:center;flex:none;width:20px;height:20px;border-radius:999px;color:inherit;opacity:.6;cursor:help;outline:none;vertical-align:middle;transition:opacity .12s}' +
    '[data-desc-icon]:hover,[data-desc-icon]:focus-visible{opacity:1}[data-desc-icon]:focus-visible{box-shadow:0 0 0 3px color-mix(in srgb,var(--ring,#842eda) 50%,transparent)}' +
    '[data-desc-icon=field]{width:16px;height:16px;margin-left:4px}[data-desc-icon=field] svg{width:14px;height:14px}' +
    'h1>[data-desc-icon],[data-desc-icon=hero]{width:24px;height:24px}[data-desc-icon=hero] svg{width:20px;height:20px}' +
    '/* v3: mọi field trong platform bo tròn 100px (style chung); textarea bo 16px */' +
    'input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):not([type=file]):not([type=hidden]):not([style*="border:none"]):not([style*="border:0"]),select:not([style*="opacity:0"]),[data-slot=input-group],[data-slot=select-trigger],[data-slot=native-select],[data-slot=combobox-chips],.pr-in:not(textarea){border-radius:100px!important}' +
    'textarea:not([style*="border:none"]):not([data-slot=input-group-control]){border-radius:16px!important}' +
    '#desc-tip-bubble{position:fixed;z-index:2147483000;max-width:320px;padding:8px 12px;border-radius:10px;background:var(--foreground,#111);color:var(--background,#fff);font:500 12px/18px var(--font-sans,inherit);box-shadow:var(--shadow-md);pointer-events:none;opacity:0;transition:opacity .12s}';
  document.head.appendChild(css);
  var SVG = '<svg viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Zm16-40a8 8 0 0 1-8 8 16 16 0 0 1-16-16v-40a8 8 0 0 1 0-16 16 16 0 0 1 16 16v40a8 8 0 0 1 8 8Zm-32-92a12 12 0 1 1 12 12 12 12 0 0 1-12-12Z"/></svg>';
  var bubble = null, icons = [];
  function getBubble() { if (!bubble) { bubble = document.createElement('div'); bubble.id = 'desc-tip-bubble'; bubble.setAttribute('role', 'tooltip'); document.body.appendChild(bubble); } return bubble; }
  function show(icon) {
    var b = getBubble(); b.textContent = (icon._desc && icon._desc.textContent || '').replace(/\s+/g, ' ').trim(); if (!b.textContent) return;
    b.style.left = '0px'; b.style.top = '0px'; b.style.opacity = '0';
    var r = icon.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8), y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = r.top - h - 8;
    b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.opacity = '1'; icon.setAttribute('aria-describedby', 'desc-tip-bubble');
  }
  function hide(icon) { if (bubble) bubble.style.opacity = '0'; if (icon && icon.removeAttribute) icon.removeAttribute('aria-describedby'); }

  var TITLE = /^H[1-4]$/, INTERACTIVE = 'a,button,input,select,textarea,svg,img,video,[role=button],[role=switch],[role=checkbox],[tabindex]';
  function leafText(el) { return !el.querySelector('*:not([aria-hidden=true])'); }
  function isTitle(el) {
    if (!el || el.hasAttribute('data-desc-icon')) return false; if (TITLE.test(el.tagName)) return true;
    if (el.tagName !== 'SPAN' && el.tagName !== 'DIV' && el.tagName !== 'STRONG') return false;
    if (!leafText(el)) return false;
    var cs = getComputedStyle(el); return parseInt(cs.fontWeight, 10) >= 600 && parseFloat(cs.fontSize) >= 15 && el.textContent.trim().length > 0;
  }
  function isData(txt) { return (txt.match(/\d/g) || []).length >= 2 || /\{\{/.test(txt); }
  function baseDesc(el, maxFont) {
    if (el.hasAttribute('data-desc-tip') || el.hasAttribute('data-desc-icon')) return false;
    if (el.tagName !== 'SPAN' && el.tagName !== 'P' && el.tagName !== 'DIV' && el.tagName !== 'SMALL') return false;
    var txt = el.textContent.replace(/\s+/g, ' ').trim(); if (txt.length < 12 || isData(txt)) return false;
    if (el.querySelector(INTERACTIVE)) return false;
    if (el.closest('[role=alert],[role=status],[role=note],[role=tooltip],table,[role=table],[data-slot=table],[data-no-desc-tip],.cw-pv,[aria-label*="preview" i]')) return false; // v3: không đụng khung preview (mô phỏng UI thật)
    var cs = getComputedStyle(el); if (parseFloat(cs.fontSize) > maxFont || parseInt(cs.fontWeight, 10) >= 600) return false;
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return true;
  }
  function makeIcon(desc, kind, inInteractive) {
    var ic = document.createElement('span'); ic.setAttribute('data-desc-icon', kind || '1');
    if (!inInteractive) ic.tabIndex = 0; // không lồng phần tử focus được vào nút / link / label có ô nhập
    ic.setAttribute('role', 'img'); ic.setAttribute('aria-label', 'Thông tin thêm: ' + desc.textContent.replace(/\s+/g, ' ').trim());
    ic.innerHTML = SVG; ic._desc = desc;
    ic.addEventListener('mouseenter', function (e) { show(e.currentTarget); }); ic.addEventListener('mouseleave', function (e) { hide(e.currentTarget); });
    ic.addEventListener('focus', function (e) { if ((function (el) { try { return el.matches(':focus-visible'); } catch (x) { return true; } })(e.currentTarget)) show(e.currentTarget); }); ic.addEventListener('blur', function (e) { hide(e.currentTarget); });
    icons.push(ic); return ic;
  }
  // 1. Mô tả dưới tiêu đề
  function passTitles() {
    var all = document.querySelectorAll('span,p,div,small');
    for (var k = 0; k < all.length; k++) {
      var d = all[k], p = d.parentElement; if (!p || p.childElementCount > 3 || d.hasAttribute('data-desc-tip')) continue; // lọc cấu trúc trước, rẻ
      var kids = Array.prototype.filter.call(p.children, function (c) { return !c.hasAttribute('data-desc-icon'); });
      if (kids.length !== 2 || kids[1] !== d || !isTitle(kids[0]) || !baseDesc(d, 18)) continue;
      var t = kids[0]; if (t.nextElementSibling && t.nextElementSibling.hasAttribute('data-desc-icon')) continue;
      var cd = getComputedStyle(p).display; if (cd !== 'flex' && cd !== 'block' && cd !== 'grid') continue;
      var hero = t.tagName === 'H1', inI = !!t.closest('button,a,[role=button]');
      t.insertAdjacentElement('afterend', makeIcon(d, hero ? 'hero' : '1', inI));
      d.setAttribute('data-desc-tip', '1'); p.setAttribute('data-desc-row', '1');
    }
  }
  // 2. Gợi ý dưới nhãn trường form
  function fieldTitle(label) { var f = label.firstElementChild; return f && /^(SPAN|DIV|STRONG)$/.test(f.tagName) && f.textContent.trim() && !f.querySelector('input,select,textarea') ? f : null; }
  function passFields() {
    var labels = document.querySelectorAll('label');
    for (var k = 0; k < labels.length; k++) {
      var lb = labels[k], ft = fieldTitle(lb); if (!ft || ft.querySelector('[data-desc-icon]')) continue;
      var cands = [], ctl = lb.querySelector('input,select,textarea');
      if (ctl) { var c = ctl.closest('label > *') || ctl; for (var n = c.nextElementSibling; n; n = n.nextElementSibling) cands.push(n); }
      if (lb.nextElementSibling) cands.push(lb.nextElementSibling);
      for (var j = 0; j < cands.length; j++) {
        var h = cands[j]; if (!/muted-foreground/.test(h.getAttribute('style') || '') || !baseDesc(h, 14)) continue;
        ft.appendChild(makeIcon(h, 'field', true)); h.setAttribute('data-desc-tip', '1'); break;
      }
    }
  }
  // 4. Drawer — quy tắc chặt hơn, chỉ chạy trong [data-ub-drawer]
  var probe = null;
  function mutedColor() { if (!probe) { probe = document.createElement('span'); probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;color:var(--muted-foreground)'; document.body.appendChild(probe); } return getComputedStyle(probe).color; }
  var CTRL = 'input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=hidden]):not([type=color]):not([type=range]),select,textarea';
  var LABELISH = 'label,[data-slot=label],[data-slot=field-label],.cm-lbl,.pr-lbl';
  function dwDesc(el, muted) {
    if (el.hasAttribute('data-desc-tip') || el.hasAttribute('data-desc-icon') || el.hasAttribute('data-info-tip')) return false;
    if (!/^(SPAN|P|DIV|SMALL)$/.test(el.tagName) || !leafText(el)) return false;
    var txt = el.textContent.replace(/\s+/g, ' ').trim(); if (txt.length < 8 || /^\d[\d.,\s]*\/\s*\d[\d.,]*$/.test(txt)) return false;
    if (el.closest('button,a,[role=button],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=alert],[role=status],[role=note],[role=tooltip],table,[data-slot=table],[data-no-desc-tip],[data-ds="File Input"],.cw-pv,[aria-label*="preview" i],[aria-label="Blocks"]')) return false;
    var cs = getComputedStyle(el); if (cs.color !== muted || parseFloat(cs.fontSize) > 15 || parseInt(cs.fontWeight, 10) >= 600 || cs.display === 'none') return false;
    if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') return false; // pill / badge / hộp ghi chú
    return true;
  }
  function labelText(lb) { var t = lb.querySelector('span,strong,div'); if (lb.querySelector(CTRL) && t && !t.querySelector(CTRL)) return t; return lb; }
  function passDrawers() {
    var dws = document.querySelectorAll('[data-ub-drawer]'); if (!dws.length) return; var muted = mutedColor();
    for (var i = 0; i < dws.length; i++) {
      var dw = dws[i], head = dw.querySelector('[data-ub-dw-head]');
      // 4a. mô tả dưới tiêu đề drawer
      if (head) {
        var tid = dw.getAttribute('aria-labelledby'), t = tid ? document.getElementById(tid) : null;
        if (!t || !head.contains(t)) { var big = head.querySelectorAll('span,h1,h2,h3,div'); for (var b = 0; b < big.length; b++) { if (leafText(big[b]) && parseFloat(getComputedStyle(big[b]).fontSize) >= 18) { t = big[b]; break; } } }
        if (t) { var hs = head.querySelectorAll('span,p,div,small');
          for (var h = 0; h < hs.length; h++) { var d = hs[h]; if (d === t || t.contains(d) || !(t.compareDocumentPosition(d) & 4) || !dwDesc(d, muted)) continue;
            var ic = makeIcon(d, '1', false); ic.style.marginLeft = '8px'; t.style.overflow = 'visible'; t.appendChild(ic); d.setAttribute('data-desc-tip', '1'); } }
      }
      // 4b. gợi ý dưới ô nhập + mô tả dưới tiêu đề nhóm
      var all = dw.querySelectorAll('span,p,div,small');
      for (var k = 0; k < all.length; k++) {
        var el = all[k]; if (head && head.contains(el)) continue; if (!dwDesc(el, muted)) continue;
        var target = null, a = el.parentElement;
        for (var up = 0; up < 3 && a && a !== dw && !target; up++, a = a.parentElement) {
          var ctls = Array.prototype.filter.call(a.querySelectorAll(CTRL), function (c) { return getComputedStyle(c).opacity !== '0'; });
          if (ctls.length === 1 && (ctls[0].compareDocumentPosition(el) & 4)) {
            var lbs = a.querySelectorAll(LABELISH);
            for (var q = 0; q < lbs.length; q++) { if (!lbs[q].contains(el) && (lbs[q].compareDocumentPosition(ctls[0]) & 4 || lbs[q].contains(ctls[0]))) { target = labelText(lbs[q]); break; } }
          } else if (ctls.length > 1) break;
        }
        if (target) { target.appendChild(makeIcon(el, 'field', !!target.closest('label'))); el.setAttribute('data-desc-tip', '1'); continue; }
        // tiêu đề nhóm: phần tử liền trước là chữ đậm ≥ 15px
        var prev = el.previousElementSibling; if (prev && prev.querySelector && prev.querySelector('[data-desc-icon]') == null) { var tt = isTitle(prev) ? prev : (prev.children.length && isTitle(prev.lastElementChild) ? prev.lastElementChild : null);
          if (!tt && prev.children.length) { var c0 = prev.querySelector('span,strong,h2,h3,h4'); if (c0 && isTitle(c0)) tt = c0; }
          if (tt) { var ic2 = makeIcon(el, '1', !!tt.closest('button,a,[role=button]')); ic2.style.marginLeft = '6px'; tt.appendChild(ic2); el.setAttribute('data-desc-tip', '1'); } }
      }
    }
  }
  // 5. Mô tả trang chỉ định bằng data-as-tip
  function findTitle(d) {
    var n = d;
    for (var lv = 0; lv < 4 && n; lv++) {
      for (var p = n.previousElementSibling; p; p = p.previousElementSibling) {
        if (p.hasAttribute('data-desc-icon') || p.hasAttribute('data-desc-tip')) continue;
        if (p.hasAttribute('data-tip-title') || isTitle(p)) return p;
        var cand = p.querySelectorAll('[data-tip-title],h1,h2,h3,h4,span,strong,div');
        for (var i = cand.length - 1; i >= 0; i--) { var c = cand[i]; if (c.closest('[data-desc-tip]')) continue; if (c.hasAttribute('data-tip-title') || isTitle(c)) return c; }
      }
      n = n.parentElement;
    }
    return null;
  }
  function passMarked() {
    var ds = document.querySelectorAll('[data-as-tip]:not([data-desc-tip])');
    for (var k = 0; k < ds.length; k++) {
      var d = ds[k]; if (!d.textContent.trim()) continue; var t = findTitle(d); if (!t) continue;
      var ic = makeIcon(d, t.tagName === 'H1' ? 'hero' : '1', !!t.closest('button,a,[role=button],label')); ic.style.marginLeft = '6px'; ic.style.verticalAlign = 'middle';
      if (t.hasAttribute('data-tip-after')) t.insertAdjacentElement('afterend', ic); else { if (t.tagName === 'H1') ic.style.marginLeft = '10px'; t.appendChild(ic); }
      d.setAttribute('data-desc-tip', '1');
    }
  }
  function pass() {
    icons = icons.filter(function (i) { if (!i._desc.isConnected || !i.isConnected) { if (i._desc && i._desc.removeAttribute) i._desc.removeAttribute('data-desc-tip'); i.remove(); return false; } return true; });
    passDrawers(); passFields(); passTitles(); passMarked();
  }
  function ownTip(e) { var t = e.target.closest && e.target.closest('[data-info-tip]'); if (!t) return null; t._desc = { textContent: t.getAttribute('data-info-tip') }; return t; }
  document.addEventListener('mouseover', function (e) { var t = ownTip(e); if (t) show(t); });
  document.addEventListener('mouseout', function (e) { var t = ownTip(e); if (t) hide(t); });
  document.addEventListener('focusin', function (e) { var t = ownTip(e); if (t && (function (el) { try { return el.matches(':focus-visible'); } catch (x) { return true; } })(e.target)) show(t); });
  document.addEventListener('focusout', function (e) { var t = ownTip(e); if (t) hide(t); });
  var raf = 0; function sched() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; try { pass(); } catch (e) {} }); }
  new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', sched); sched();
})();

