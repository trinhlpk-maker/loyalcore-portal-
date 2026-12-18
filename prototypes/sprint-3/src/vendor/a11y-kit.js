/* a11y-kit.js v2 (17/11/2026) — WCAG 2.2 AA, dùng chung cho các trang v3 (nạp qua <script> ở head).
   #1 Dialog (role=dialog|alertdialog + aria-modal): đưa focus vào dialog khi mở, giữ Tab trong dialog,
      Esc đóng (bấm nút Close / Cancel của dialog), đóng xong trả focus về phần tử đã mở dialog.
   #2 Ô nhập / select / textarea chưa có tên truy cập: gán aria-label từ nhãn hiển thị gần nhất trong cùng field.
   #6 Menu (role=menu) và listbox mở từ nút aria-expanded: phím ↑ ↓ Home End di chuyển, Esc đóng và trả focus
      về nút mở, bấm ra ngoài thì đóng.
   #7 Vùng cuộn không có phần tử focus được: tabindex=0 + role=region + aria-label.
   #8 Focus không bị header / thanh sticky che: scroll-padding + cuộn phần tử vào giữa khi bị che.
   #9 <html lang> và document.title (tiêu đề h1 + " · LoyalCore") khi trang chưa khai.
   #10 <img> thiếu alt → alt=""; logo dựng bằng background-image → aria-hidden.
   #11 Thông báo lỗi màu destructive cạnh ô nhập → aria-describedby + aria-invalid + role=alert.
   #12 Nhãn có dấu * đỏ → aria-required=true.
   Script chỉ đọc DOM và mô phỏng thao tác người dùng sẵn có (click nút đóng / nút mở) — không đổi nghiệp vụ. */
(function () {
  if (window.__a11yKit) return; window.__a11yKit = true;
  var css = document.createElement('style');
  css.textContent =
    'input[type=checkbox],input[type=radio]{accent-color:var(--primary)}select{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}' +
    ':where(a,button,[role=button],[role=tab],[role=menuitem],[role=option],input,select,textarea,[tabindex]):focus-visible{outline:2px solid var(--ring,#842eda)!important;outline-offset:2px!important}';
  (document.head || document.documentElement).appendChild(css);

  var FOC = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"]),[contenteditable=true]';
  var vis = function (e) { return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length) && getComputedStyle(e).visibility !== 'hidden'; };
  var focusables = function (root) { return Array.prototype.filter.call(root.querySelectorAll(FOC), vis); };
  var lastFocus = null;
  document.addEventListener('focusin', function (e) { if (!e.target.closest('[aria-modal=true]')) lastFocus = e.target; }, true);
  document.addEventListener('mousedown', function (e) { var b = e.target.closest && e.target.closest(FOC); if (b && !b.closest('[aria-modal=true]')) lastFocus = b; }, true);

  // ---------- #1 Dialog
  var openDlg = [];
  function topDlg() { var d = Array.prototype.filter.call(document.querySelectorAll('[aria-modal=true]'), vis); return d[d.length - 1] || null; }
  function closeBtn(d) {
    return d.querySelector('button[aria-label=Close],button[aria-label="Đóng"]') ||
      Array.prototype.find.call(d.querySelectorAll('button'), function (b) { return /^(cancel|huỷ|hủy|close|đóng)$/i.test((b.textContent || '').trim()); }) || null;
  }
  function syncDialogs() {
    var now = Array.prototype.filter.call(document.querySelectorAll('[aria-modal=true]'), vis);
    now.forEach(function (d) {
      if (openDlg.some(function (x) { return x.el === d; })) return;
      openDlg.push({ el: d, back: lastFocus, backTxt: lastFocus ? (lastFocus.getAttribute('aria-label') || lastFocus.textContent || '').trim() : '', backTag: lastFocus ? lastFocus.tagName : '' });
      if (!d.hasAttribute('tabindex')) d.setAttribute('tabindex', '-1');
      setTimeout(function () { if (!d.isConnected || d.contains(document.activeElement)) return; var f = focusables(d).filter(function (e) { return !/close|đóng/i.test(e.getAttribute('aria-label') || ''); }); (f.find(function (e) { return /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName); }) || f[0] || d).focus(); }, 30);
    });
    openDlg = openDlg.filter(function (x) {
      if (x.el.isConnected && vis(x.el)) return true;
      setTimeout(function () { var back = x.back; if (!(back && back.isConnected && vis(back)) && x.backTxt) back = Array.prototype.find.call(document.querySelectorAll(x.backTag || 'button'), function (e) { return vis(e) && !e.closest('[aria-modal=true]') && (e.getAttribute('aria-label') || e.textContent || '').trim() === x.backTxt; }); if (back && back.isConnected) back.focus(); }, 60); return false;
    });
  }
  document.addEventListener('keydown', function (e) {
    var d = topDlg(); if (!d) return;
    if (e.key === 'Escape') { var c = closeBtn(d); if (c) { e.preventDefault(); e.stopPropagation(); c.click(); } return; }
    if (e.key !== 'Tab') return;
    var f = focusables(d); if (!f.length) { e.preventDefault(); d.focus(); return; }
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (!d.contains(a)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (a === first || a === d)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }, true);

  // ---------- #2 Accessible names
  function txt(el) { return (el.textContent || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim(); }
  function nameFields(root) {
    Array.prototype.forEach.call(root.querySelectorAll('input:not([type=hidden]):not([type=file]),select,textarea'), function (el) {
      if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]'))) return;
      var lab = null;
      for (var p = el.parentElement, i = 0; p && i < 5 && !lab; p = p.parentElement, i++) {
        var c = p.querySelector('[data-slot=label],label');
        if (c && !c.contains(el) && txt(c)) lab = txt(c);
        else { var f = p.firstElementChild; if (f && !f.contains(el) && /^(SPAN|DIV|P)$/.test(f.tagName) && txt(f) && txt(f).length < 60 && !f.querySelector('input,select,textarea,button')) lab = txt(f); }
      }
      if (!lab) lab = el.getAttribute('placeholder') || '';
      if (lab) el.setAttribute('aria-label', lab);
    });
    // nút chỉ có icon không tên
    Array.prototype.forEach.call(root.querySelectorAll('button:not([aria-label])'), function (b) { if (!txt(b) && b.title) b.setAttribute('aria-label', b.title); });
  }

  // ---------- #6 Menus & listboxes
  function popupOf(trigger) {
    var box = trigger.parentElement; for (var i = 0; box && i < 3; i++, box = box.parentElement) { var m = box.querySelector('[role=menu],[role=listbox]'); if (m && vis(m) && !m.contains(trigger)) return m; }
    return null;
  }
  function openTriggers() { return Array.prototype.filter.call(document.querySelectorAll('[aria-haspopup][aria-expanded=true]'), vis); }
  function items(m) { return Array.prototype.filter.call(m.querySelectorAll('[role=menuitem],[role=option],[role=menuitemcheckbox]'), vis); }
  document.addEventListener('keydown', function (e) {
    var t = openTriggers(), a = document.activeElement;
    for (var i = 0; i < t.length; i++) {
      var m = popupOf(t[i]); if (!m) continue;
      if (!(t[i] === a || t[i].contains(a) || m.contains(a))) continue;
      var it = items(m), k = it.indexOf(a);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); t[i].click(); t[i].focus(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); (it[k + 1] || it[0]).focus(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); (it[k - 1] || it[it.length - 1]).focus(); return; }
      if (e.key === 'Home' && k >= 0) { e.preventDefault(); it[0].focus(); return; }
      if (e.key === 'End' && k >= 0) { e.preventDefault(); it[it.length - 1].focus(); return; }
      if ((e.key === 'Enter' || e.key === ' ') && k >= 0) { e.preventDefault(); var md = new MouseEvent('mousedown', { bubbles: true }); a.dispatchEvent(md); a.click(); return; }
    }
  }, true);
  document.addEventListener('mousedown', function (e) {
    openTriggers().forEach(function (t) { var m = popupOf(t); if (!m) return; if (t.contains(e.target) || m.contains(e.target)) return; if (t.getAttribute('aria-haspopup') === 'menu') t.click(); });
  }, true);
  // menu mở bằng bàn phím → focus mục đầu
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[aria-haspopup=menu]'); if (!t || e.detail) return;
    setTimeout(function () { var m = popupOf(t); if (m) { var it = items(m); if (it[0]) it[0].focus(); } }, 60);
  }, true);


  // ---------- Filter dropdown "[Label]: value": danh sách option chỉ hiện tên option, ô đã chọn vẫn hiện "Label: value"
  function prefixOf(sel) { var o = sel.options; if (!o || o.length < 2) return ''; var m = (o[0].text || '').match(/^([^:]{1,40}): /); if (!m) return ''; for (var i = 1; i < o.length; i++) if (o[i].text.indexOf(m[0]) !== 0) return ''; return m[0]; }
  function strip(sel) { var px = sel.__fpx || prefixOf(sel); if (!px) return; sel.__fpx = px; Array.prototype.forEach.call(sel.options, function (o) { if (o.text.indexOf(px) === 0) o.text = o.text.slice(px.length); }); }
  function restore(sel) { var px = sel.__fpx; if (!px) return; Array.prototype.forEach.call(sel.options, function (o) { if (o.text.indexOf(px) !== 0) o.text = px + o.text; }); }
  document.addEventListener('mousedown', function (e) { var s = e.target.closest && e.target.closest('select'); if (s) strip(s); }, true);
  document.addEventListener('keydown', function (e) { var s = e.target; if (s && s.tagName === 'SELECT' && /^(ArrowDown|ArrowUp|Enter| |F4)$/.test(e.key)) strip(s); }, true);
  ['change', 'blur', 'focusout'].forEach(function (ev) { document.addEventListener(ev, function (e) { var s = e.target; if (s && s.tagName === 'SELECT') setTimeout(function () { restore(s); }, 0); }, true); });

  // ---------- #7 Vùng cuộn không chứa phần tử focus được → cho vùng nhận focus bằng bàn phím (2.1.1)
  function scrollRegions() {
    Array.prototype.forEach.call(document.querySelectorAll('div,section,aside,main,nav,ul,ol,pre,table,tbody'), function (el) {
      if (el.__a11yScroll || el.hasAttribute('tabindex')) return;
      if (el.scrollHeight <= el.clientHeight + 2 && el.scrollWidth <= el.clientWidth + 2) return;
      var cs = getComputedStyle(el); if (!/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) return;
      if (focusables(el).length) return;
      el.__a11yScroll = true; el.setAttribute('tabindex', '0');
      if (!el.getAttribute('role')) el.setAttribute('role', 'region');
      if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')) {
        var h = el.querySelector('h1,h2,h3,h4,[data-slot=card-title]') || (el.closest('[role=dialog]') || {}).querySelector && el.closest('[role=dialog]').querySelector('h1,h2,h3');
        el.setAttribute('aria-label', h && txt(h) ? txt(h) : 'Scrollable content');
      }
    });
  }

  // ---------- #8 Focus không bị che bởi header / thanh sticky (2.4.11)
  css.textContent += 'html{scroll-padding-top:88px;scroll-padding-bottom:96px}html.a11y-modal-open button[aria-label="Open Ask AI"]{visibility:hidden!important}';
  // nút nổi Ask AI che nút chính ở chân drawer / dialog → ẩn khi có dialog modal đang mở
  function modalFlag() { var on = !!topDlg(); document.documentElement.classList.toggle('a11y-modal-open', on); }
  document.addEventListener('focusin', function (e) {
    var t = e.target; if (!t || !t.getBoundingClientRect || t === document.body) return;
    setTimeout(function () {
      var r = t.getBoundingClientRect(); if (!r.width && !r.height) return;
      var x = Math.min(Math.max(r.left + Math.min(r.width / 2, 12), 0), innerWidth - 1);
      var pts = [r.top + 2, r.top + r.height / 2, r.bottom - 2].filter(function (y) { return y >= 0 && y < innerHeight; });
      var covered = !pts.length || pts.every(function (y) { var o = document.elementFromPoint(x, y); if (!o || o === t || t.contains(o) || o.contains(t)) return false; var p = o; while (p && p !== document.body) { var pc = getComputedStyle(p).position; if (pc === 'sticky' || pc === 'fixed') return !p.contains(t); p = p.parentElement; } return false; });
      if (covered) t.scrollIntoView({ block: 'center', inline: 'nearest' });
    }, 0);
  }, true);

  // ---------- #9 Ngôn ngữ trang + tiêu đề tài liệu (3.1.1, 2.4.2)
  var autoTitle = !document.title;
  function docMeta() {
    var html = document.documentElement;
    if (!html.getAttribute('lang')) html.setAttribute('lang', (window.UB_LANG || '').toLowerCase() === 'vi' ? 'vi' : 'en');
    if (autoTitle) {
      var h = Array.prototype.find.call(document.querySelectorAll('main h1, h1, [data-slot=page-title]'), function (e) { return vis(e) && txt(e) && !e.closest('[aria-modal=true]'); });
      var t = (h ? txt(h) + ' · ' : '') + 'LoyalCore';
      if (document.title !== t) document.title = t;
    }
  }

  // ---------- #10 Ảnh trang trí / logo khách hàng dựng bằng background-image
  function decorImgs() {
    Array.prototype.forEach.call(document.querySelectorAll('img:not([alt])'), function (i) { i.setAttribute('alt', ''); });
    Array.prototype.forEach.call(document.querySelectorAll('span[style*="background-image"]:not([role]),div[style*="background-image"]:not([role])'), function (s) {
      if (!txt(s) && !s.querySelector('img,svg,i')) s.setAttribute('aria-hidden', 'true');
    });
  }

  // ---------- #11 Lỗi gắn với ô nhập (3.3.1) + #12 Trường bắt buộc khai báo cho công nghệ hỗ trợ (3.3.2, 4.1.2)
  var FLD = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea';
  function fieldBox(el) {
    var lab = el.closest('label'); if (lab) return lab;
    var box = el.parentElement, p = box;
    for (var i = 0; p && i < 3; i++) { p = p.parentElement; if (!p || p.querySelectorAll(FLD).length > 1 || p.querySelector('[role=dialog],form') ) break; box = p; }
    return box;
  }
  function isRed(e) { var c = e.getAttribute('style') || ''; return /--destructive|#e7000b|#dc2626|#ef4444/i.test(c); }
  var uid = 0;
  function formSemantics() {
    Array.prototype.forEach.call(document.querySelectorAll(FLD), function (el) {
      if (!vis(el)) return;
      var box = fieldBox(el); if (!box) return;
      // #12 dấu * đỏ trong nhãn → aria-required
      if (!el.hasAttribute('aria-required') && !el.required) {
        var star = Array.prototype.some.call(box.querySelectorAll('span'), function (s) { return (s.textContent || '').trim() === '*' && !s.contains(el); });
        if (star) el.setAttribute('aria-required', 'true');
      }
      // #11 thông báo lỗi màu destructive cạnh ô → aria-describedby + aria-invalid
      var errs = Array.prototype.filter.call(box.querySelectorAll('span,p,div'), function (s) { return s !== el && !s.contains(el) && isRed(s) && txt(s) && (s.textContent || '').trim() !== '*' && !s.querySelector(FLD); });
      var own = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (id) { return id && id.indexOf('a11y-err-') !== 0; });
      var ids = errs.map(function (s) { if (!s.id) s.id = 'a11y-err-' + (++uid); if (!s.hasAttribute('role')) { s.setAttribute('role', 'alert'); } return s.id; });
      var next = own.concat(ids).join(' ');
      if ((el.getAttribute('aria-describedby') || '') !== next) { if (next) el.setAttribute('aria-describedby', next); else el.removeAttribute('aria-describedby'); }
      if (ids.length) { if (el.getAttribute('aria-invalid') !== 'true') el.setAttribute('aria-invalid', 'true'); el.__a11yInv = true; }
      else if (el.__a11yInv) { el.removeAttribute('aria-invalid'); el.__a11yInv = false; }
    });
  }

  // ---------- run
  var raf = 0, slow = 0;
  function pass() { raf = 0; try { syncDialogs(); modalFlag(); nameFields(document); docMeta(); decorImgs(); formSemantics(); } catch (err) {} if (!slow) slow = setTimeout(function () { slow = 0; try { scrollRegions(); } catch (err) {} }, 400); }
  new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(pass); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener('load', pass); window.addEventListener('resize', function () { if (!slow) slow = setTimeout(function () { slow = 0; scrollRegions(); }, 400); }); pass();
})();

