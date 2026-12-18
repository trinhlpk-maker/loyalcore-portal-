/* table-toolbar.js v7 (14/12/2026) — bảng có ô search + 1 bộ lọc (không tính Sort) cũng gom vào nút Filters, để mọi thanh công cụ theo chuẩn Danh mục quà: Search · (Sort) · Filters.
   table-toolbar.js v6 (10/12/2026) — bảng có search riêng nhưng < 2 bộ lọc: bổ sung bộ lọc từ cột (tối đa 3) để thành master filter.
   table-toolbar.js v5 (10/12/2026) — filter master: ≥ 2 dropdown lọc → 1 nút Filters.
   table-toolbar.js v4.1 (09/12/2026) — thêm data-tb-nofilter: bảng đó chỉ có ô search, không dropdown lọc.
   table-toolbar.js v4 (18/11/2026) — v4: bỏ cố định chiều rộng footer — việc tách footer khỏi vùng cuộn ngang do ub-v3-shell-glass.js đảm nhận.
   v3 (17/11/2026) — v3: mọi data table có table footer "Showing a–b of n" + phân trang (10 hàng/trang), trừ bảng đã có pagination riêng.
   v2 (10/11/2026) — mọi data table ([data-slot=table-container]) chưa có ô search phía trên
   được gắn thanh công cụ: ô Search (lọc theo toàn bộ chữ trong hàng) + 1–2 bộ lọc Select tự dựng từ cột có ít giá trị
   (ưu tiên cột trạng thái dạng badge), + số kết quả. Lọc phía trình duyệt, áp lại sau mỗi lần trang render.
   Bỏ qua bảng: có ô search sẵn trong 3 phần tử phía trước, bảng < 2 hàng, hoặc gắn data-no-toolbar. */
(function () {
  if (window.__tbToolbar) return; window.__tbToolbar = true;
  var css = document.createElement('style');
  css.textContent = '[data-tb-auto]{display:flex;flex:0 1 220px;min-width:180px}[data-tb-auto] select{height:40px;width:100%;border-radius:999px;padding:0 36px 0 14px;border:1px solid var(--input,var(--border));background:var(--glass-inner,var(--background)) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23737373%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E") no-repeat right 14px center;-webkit-appearance:none;appearance:none;color:var(--foreground);font:inherit;font-size:14px;box-shadow:var(--shadow-xs);box-sizing:border-box}' + '[data-tb-bar]{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin:0 0 16px}' +
    '[data-tb-bar] .tb-q{position:relative;flex:1 1 260px;min-width:200px;display:flex}' +
    '[data-tb-bar] .tb-q svg{position:absolute;left:16px;width:16px;height:16px;top:50%;transform:translateY(-50%);color:var(--muted-foreground);pointer-events:none}' +
    '[data-tb-bar] input{height:40px;width:100%;border-radius:999px;padding:0 16px 0 42px;box-sizing:border-box;border:1px solid var(--input,var(--border));background:var(--background);color:var(--foreground);font:inherit;font-size:14px;outline:none}' +
    '[data-tb-bar] input:focus,[data-tb-bar] select:focus{border-color:var(--ring,var(--primary));box-shadow:0 0 0 3px color-mix(in srgb,var(--ring,#842eda) 25%,transparent)}' +
    '[data-tb-bar] select{height:40px;border-radius:999px;padding:0 36px 0 14px;border:1px solid var(--input,var(--border));background:var(--glass-inner,var(--background)) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23737373%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E") no-repeat right 12px center;color:var(--foreground);font:inherit;font-size:14px;appearance:none;-webkit-appearance:none;cursor:pointer;box-shadow:var(--shadow-xs);flex:0 0 200px;width:200px;max-width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}' +
    '[data-tb-bar] .tb-n{margin-left:auto;font-size:13px;color:var(--muted-foreground);white-space:nowrap}' +
    '[data-tb-hide],[data-tb-pg]{display:none!important}' +
    '[data-tb-orphan]{display:none!important}' +
    '[data-tb-foot]{display:flex!important;flex-wrap:wrap;align-items:center;gap:12px;padding:10px 16px 10px 28px!important;margin:0!important;width:auto!important;border-top:1px solid var(--border);box-sizing:border-box;position:sticky;left:0}' +
    '[data-tb-foot] .tb-r{font-size:13px;color:var(--muted-foreground);font-variant-numeric:tabular-nums}' +
    '[data-tb-foot] nav{margin:0 0 0 auto!important;width:auto!important;justify-content:flex-end}[data-tb-foot] ul{display:flex;align-items:center;gap:4px;margin:0;padding:0;list-style:none}' +
    '[data-tb-foot] button{height:36px;min-width:36px;padding:0 8px;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer}' +
    '[data-tb-foot] button:hover:not([disabled]){background:var(--accent,var(--muted))}[data-tb-foot] button[disabled]{opacity:.5;cursor:default}' +
    '[data-tb-foot] button[aria-current=page]{border-color:var(--border);background:var(--background);box-shadow:var(--shadow-xs)}[data-tb-foot] .tb-ell{width:36px;text-align:center;color:var(--muted-foreground)}' +
    '[data-tb-empty]{padding:24px 16px;text-align:center;font-size:14px;color:var(--muted-foreground)}';

  /* v5 (10/12/2026) — filter master: thanh công cụ có ≥ 2 dropdown lọc → gom thành 1 nút "Filters" (kèm số bộ lọc đang bật) mở panel chứa các dropdown. Các select giữ nguyên tại chỗ (không di chuyển node), chỉ ẩn/hiện + định vị lại bằng CSS/JS. */
  css.textContent += '[data-fm-bar]{position:relative}[data-fm-bar]:not([data-fm-open]) [data-fm-item]{display:none!important}' +
    '[data-fm-bar][data-fm-open] [data-fm-item]{display:flex!important;position:fixed!important;z-index:72;width:352px!important;max-width:none!important;flex:none!important;margin:0!important;box-sizing:border-box}' +
    '[data-fm-bar][data-fm-open] [data-fm-item] select{width:100%!important;max-width:100%!important;flex:none!important}' +
    '[data-fm-bar][data-fm-open] [data-fm-item]:has([role=listbox]){z-index:73!important}[data-fm-bar][data-fm-open] [data-fm-item] [role=listbox]{left:0!important;right:0!important;min-width:0!important;width:100%!important}[data-fm-bar][data-fm-open] [data-fm-item] input[type=date]{width:0!important;min-width:0!important;flex:1 1 0!important}[data-fm-bar][data-fm-open] [data-fm-item]:not([data-fm-multi]):has(input[type=date] ~ input[type=date]){flex-direction:column!important;align-items:stretch!important;gap:8px!important}[data-fm-bar][data-fm-open] [data-fm-item]:not([data-fm-multi]):has(input[type=date] ~ input[type=date]) input[type=date]{width:100%!important;flex:none!important;height:40px!important;box-sizing:border-box}[data-fm-bar][data-fm-open] [data-fm-item]:not([data-fm-multi]):has(input[type=date] ~ input[type=date]) > :not(input){display:none!important}' +
    '[data-fm-reset]{order:101;display:none;height:40px;align-items:center;gap:6px;padding:0 12px;border:none;border-radius:999px;background:transparent;color:var(--muted-foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;flex:none;white-space:nowrap}[data-fm-reset]:hover{background:var(--accent,var(--muted));color:var(--foreground)}[data-fm-bar][data-fm-has]:not([data-fm-open]) > [data-fm-reset]{display:inline-flex}' +
    '[data-fm-btn]{order:100;margin-left:auto;height:40px;display:inline-flex;align-items:center;gap:8px;padding:0 16px;border-radius:999px;border:1px solid var(--input,var(--border));background:var(--glass-inner,var(--background));color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;box-shadow:var(--shadow-xs);flex:none;white-space:nowrap}' +
    '[data-fm-btn][data-on]{border-color:var(--primary);color:var(--primary);background:color-mix(in oklab,var(--primary) 6%,var(--background))}' +
    '[data-fm-btn] .fm-n{min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--primary);color:var(--primary-foreground,#fff);font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}' +
    '[data-fm-panel]{position:fixed;z-index:71;box-sizing:border-box;border:1px solid var(--border);border-radius:28px;background:var(--background,#fff);color:var(--foreground);box-shadow:var(--shadow-lg,0 24px 48px -12px rgba(0,0,0,.25));display:none}[data-fm-bar][data-fm-open]::after{content:\'\';position:fixed;z-index:70;left:var(--fm-bx,0);top:var(--fm-by,0);width:100vw;height:100vh;background:rgba(0,0,0,.5)}[data-fm-panel] .fm-f{position:absolute;left:0;right:0;bottom:0;height:72px;display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:16px 28px;border-top:1px solid var(--border);box-sizing:border-box;background:inherit;border-radius:0 0 28px 28px}[data-fm-panel] .fm-f button{flex:none;height:40px;border-radius:999px;padding:0 18px;font:inherit;font-size:14px;font-weight:500;cursor:pointer}[data-fm-panel] .fm-d{border:none;background:var(--primary);color:var(--primary-foreground,#fff)}' +
    '[data-fm-bar][data-fm-open] [data-fm-panel]{display:block}[data-fm-panel] .fm-h{position:absolute;left:28px;right:20px;top:0;height:78px;padding-top:8px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px}[data-fm-panel] .fm-t{font-size:22px;line-height:30px;font-weight:600;letter-spacing:-0.02em}[data-fm-panel] .fm-x{width:40px;height:40px;padding:0;flex:none;border-radius:999px;border:none;background:transparent;color:var(--foreground);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}[data-fm-panel] .fm-x:hover{background:var(--muted)}' +
    '[data-fm-panel] .fm-r{border:1px solid var(--input,var(--border));background:var(--background);color:var(--foreground)}[data-fm-panel] .fm-r:hover{background:var(--muted)}body:has([data-fm-bar][data-fm-open]) button:has(> img[src*="ai-assistant-mascot"]){display:none!important}body:has([data-fm-bar][data-fm-open]) .ub-cbar{visibility:hidden!important}' +
    '.dark [data-fm-panel] input,.dark [data-fm-panel] select,.dark [data-fm-panel] textarea{background-color:var(--muted);border-color:var(--input)}.dark [data-fm-panel] .fm-r{background:var(--muted)}.dark [data-fm-panel] .fm-r:hover{background:color-mix(in oklab,var(--muted) 80%,#fff)}.dark [data-tb-foot] button[aria-current=page]{background:var(--primary);border-color:var(--primary);color:var(--primary-foreground,#fff)}';
  document.head.appendChild(css);

  var SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
  var cellV = function (td) { var b = td.querySelector('span[style*="999px"][style*="height"]'); return (b ? b.textContent : td.textContent || '').replace(/\s+/g, ' ').trim(); };
  var txt = function (el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); };
  function rowsOf(tc) { return Array.prototype.filter.call(tc.querySelectorAll('tbody tr'), function (r) { return r.children.length > 1; }); }
  function hasOwnSearch(tc) { var own = function (n) { return n && !n.matches('[data-tb-bar]') && (n.matches('input[type=search]') || !!Array.prototype.some.call(n.querySelectorAll('input[type=search]'), function (i) { return !i.closest('[data-tb-bar]'); })); };
    for (var el = tc, lv = 0; el && lv < 4 && !el.matches('main,body'); el = el.parentElement, lv++) { for (var n = el.previousElementSibling, k = 0; n && k < 4; n = n.previousElementSibling, k++) { if (own(n)) return true; } } return false; }
  function pickFilters(tc, rows, max) {
    var heads = Array.prototype.map.call(tc.querySelectorAll('thead th'), txt), out = [];
    var KEY = /status|state|trạng thái|lifecycle|role|type|loại|group|module|nhóm|scope|action|person|granted|effective|identity|plan|industry|contract/i;
    for (var c = 0; c < heads.length; c++) {
      if (!heads[c] || (c === 0 && !KEY.test(heads[c])) || /limit|usage|address|value|funded|ceiling|utiliz|expires|when|email|tax|capabilit/i.test(heads[c])) continue;
      var vals = {}, badge = false, n = 0, digits = 0;
      rows.forEach(function (r) { var td = r.children[c]; if (!td) return; var v = cellV(td); if (!v || v.length > 40) return; if (/\d.*\d/.test(v) && !/^[A-Z]+[-_][A-Z0-9-_]+$/.test(v)) digits++; if (td.querySelector('span[style*="999px"][style*="height"]')) badge = true; vals[v] = 1; n++; });
      var k = Object.keys(vals).length; if (!n || digits > n / 2 || k > 8 || (k === n && n > 3 && !badge && !KEY.test(heads[c]))) continue;
      out.push({ col: c, name: heads[c], vals: Object.keys(vals).sort(), score: (badge ? 0 : 10) + (KEY.test(heads[c]) ? -6 : 0) + k });
    }
    return out.sort(function (a, b) { return a.score - b.score; }).slice(0, max || 3);
  }
  // ---------- Table footer + phân trang
  var SIZE = 10, CHL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>', CHR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  /* 10/12: thanh search/lọc luôn nằm TRÊN khung bảng. Nếu bảng nằm trong một khung có viền (bo góc) mà khung đó chỉ chứa mỗi bảng, đặt thanh ngay trước khung đó, không chèn vào trong khung (lỗi viền kép / thanh nằm trong viền bảng). Chỉ leo qua khung CHỈ chứa bảng, nên không vượt qua card có tiêu đề. */
  function barAnchor(tc) { var a = tc; for (var k = 0; k < 3; k++) { var p = a.parentElement; if (!p || p.tagName === 'MAIN' || p === document.body) break; var kids = Array.prototype.filter.call(p.children, function (c) { return !c.matches('[data-tb-bar],[data-tb-foot],[data-tb-empty],[data-fm-panel]'); }); if (kids.length !== 1) break; var cs = getComputedStyle(p); if (!(parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && (parseFloat(cs.borderTopLeftRadius) > 0 || cs.overflow !== 'visible'))) break; a = p; } return a; }
  /* 10/12: lưới an toàn: mọi thanh nằm trong khung viền chỉ chứa bảng được đưa ra ngoài khung (kể cả thanh sinh từ đường khác hoặc sau khi React vẽ lại). */
  function guardBars() { document.querySelectorAll('[data-tb-bar]').forEach(function (b) { var tc = b.nextElementSibling; if (!tc || !b.parentElement) return; var an = barAnchor(tc); if (an !== tc && an.parentElement !== b.parentElement) { an.parentElement.insertBefore(b, an); } }); }
  // 2026-12-10: when the table frame scrolls sideways, its pager sits right below the frame (same border, square top corners), so the scrollbar is between the table and the pager and not under the pager.
  function dock(tc, el) {
    var tcs = getComputedStyle(tc); if (!/auto|scroll/.test(tcs.overflowX) || !tc.parentNode) return false;
    if (el.previousElementSibling !== tc || el.parentNode !== tc.parentNode) tc.parentNode.insertBefore(el, tc.nextSibling);
    el._tbTc = tc; el.setAttribute('data-tb-docked', '1'); el.removeAttribute('data-tb-orphan'); // 10/12: nhớ khung mà thanh phân trang đang gắn, để dọn khi khung bị gỡ (đổi tab)
    var bw = parseFloat(tcs.borderBottomWidth) || 0, rad = parseFloat(tcs.borderBottomLeftRadius) || 0, rg = parseFloat(getComputedStyle(tc.parentNode).rowGap) || 0;
    if (bw > 0) {
      if (!tc.hasAttribute('data-tb-sq')) tc._tbRad = rad + 'px'; tc.style.borderBottomLeftRadius = '0'; tc.style.borderBottomRightRadius = '0'; tc._tbPg = el; tc.setAttribute('data-tb-sq', '1');
      el.style.setProperty('position', 'static', 'important'); el.style.setProperty('border', tcs.borderBottomWidth + ' solid ' + tcs.borderBottomColor, 'important'); el.style.setProperty('border-top', '0', 'important');
      el.style.setProperty('border-radius', '0 0 ' + (rad || 16) + 'px ' + (rad || 16) + 'px', 'important'); el.style.setProperty('background', tcs.backgroundColor, 'important'); el.style.setProperty('padding', '10px 16px 10px 28px', 'important'); el.style.setProperty('box-sizing', 'border-box', 'important');
      el.style.setProperty('margin-top', rg ? (-1 * rg) + 'px' : '0', 'important');
    }
    return true;
  }
  function dockOwn() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-slot=table-container]'), function (tc) {
      var nav = tc.querySelector('[data-slot=pagination],nav[aria-label=Pagination]');
      /* 10/12: thanh phân trang dựng sẵn trong template nằm NGAY SAU khung bảng (không nằm trong khung) cũng được gắn vào đáy khung, cùng kiểu với phân trang tự động. */
      if (!nav) { var nx = tc.nextElementSibling; if (nx && !nx.matches('[data-tb-foot]') && nx.querySelector(':scope > [data-slot=pagination], :scope > nav[aria-label=Pagination]')) dock(tc, nx); return; }
      if (nav.closest('[data-tb-foot]')) return;
      /* 2026-12-16: thanh phân trang dựng sẵn NẰM TRONG khung bảng là node của React: không dời ra ngoài khung (dời làm React báo lỗi removeChild khi bảng vẽ lại, vd đổi sang tab rỗng). Giữ tại chỗ, dính mép trái để không trôi theo cuộn ngang. */
      var w = nav; while (w.parentElement && w.parentElement !== tc) w = w.parentElement; if (w.parentElement === tc && !w.hasAttribute('data-tb-sticky')) { w.setAttribute('data-tb-sticky', '1'); w.style.position = 'sticky'; w.style.left = '0'; w.style.boxSizing = 'border-box'; }
      if (w.parentElement === tc && w.hasAttribute('data-tb-sticky')) { var cw = tc.clientWidth + 'px'; if (w.style.width !== cw) w.style.width = cw; }
    });
    /* 10/12: bảng có khung viền riêng (không gắn data-slot=table-container) và thanh phân trang template ngay sau khung: cũng gắn vào đáy khung. */
    Array.prototype.forEach.call(document.querySelectorAll('table[data-slot=table]'), function (t) {
      if (t.closest('[data-slot=table-container]')) return;
      var f = t.parentElement, k = 0; while (f && k < 3 && !(parseFloat(getComputedStyle(f).borderTopWidth) > 0 && /auto|scroll/.test(getComputedStyle(f).overflowX))) { f = f.parentElement; k++; }
      if (!f || k >= 3) return; var nx = f.nextElementSibling;
      if (nx && !nx.matches('[data-tb-foot]') && nx.querySelector(':scope > [data-slot=pagination], :scope > nav[aria-label=Pagination]')) dock(f, nx);
    });
  }
  function ownPager(tc) { var has = function (n) { return n && !!Array.prototype.some.call(n.querySelectorAll('[data-slot=pagination],nav[aria-label=Pagination]'), function (x) { return !x.closest('[data-tb-foot]'); }); }; return has(tc) || has(tc.nextElementSibling); }
  function paginate(tc) {
    var rows = rowsOf(tc), ft = tc._tbFoot, SIZE = parseInt(tc.getAttribute('data-tb-size'), 10) || 10;
    if (!rows.length || ownPager(tc) || tc.hasAttribute('data-tb-nopager')) { rows.forEach(function (r) { r.removeAttribute('data-tb-pg'); }); if (ft) { ft.remove(); tc._tbFoot = null; } return; }
    var vis = rows.filter(function (r) { return !r.hasAttribute('data-tb-hide'); }), n = Math.max(1, Math.ceil(vis.length / SIZE)), p = Math.min(Math.max(1, tc._pg || 1), n); tc._pg = p;
    rows.forEach(function (r) { r.removeAttribute('data-tb-pg'); }); vis.forEach(function (r, i) { if (i < (p - 1) * SIZE || i >= p * SIZE) r.setAttribute('data-tb-pg', '1'); });
    var a = vis.length ? (p - 1) * SIZE + 1 : 0, b = Math.min(vis.length, p * SIZE), keep = {}, items = '', last = 0; [1, n, p - 1, p, p + 1].forEach(function (k) { keep[k] = 1; });
    for (var i = 1; i <= n; i++) { if (!keep[i]) continue; if (i - last > 1) items += '<li data-slot="pagination-item"><span data-slot="pagination-ellipsis" class="tb-ell" aria-hidden="true">…</span></li>'; items += '<li data-slot="pagination-item"><button type="button" data-slot="pagination-link" data-variant="' + (i === p ? 'outline' : 'ghost') + '" data-pg="' + i + '"' + (i === p ? ' aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button></li>'; last = i; }
    var html = '<span class="tb-r">' + (vis.length ? 'Showing ' + a + '–' + b + ' of ' + vis.length : 'No results') + '</span><nav role="navigation" aria-label="Pagination" data-slot="pagination"><ul data-slot="pagination-content"><li data-slot="pagination-item"><button type="button" data-slot="pagination-link" data-variant="ghost" data-pg="prev" aria-label="Go to previous page"' + (p <= 1 ? ' disabled' : '') + '>' + CHL + '<span>Previous</span></button></li>' + items + '<li data-slot="pagination-item"><button type="button" data-slot="pagination-link" data-variant="ghost" data-pg="next" aria-label="Go to next page"' + (p >= n ? ' disabled' : '') + '><span>Next</span>' + CHR + '</button></li></ul></nav>';
    if (!ft || !ft.isConnected) { ft = document.createElement('div'); ft.setAttribute('data-tb-foot', '1'); ft.setAttribute('data-slot', 'data-table-footer'); ft.addEventListener('click', function (e) { var bt = e.target.closest && e.target.closest('button[data-pg]'); if (!bt || bt.disabled) return; var v = bt.getAttribute('data-pg'); tc._pg = v === 'prev' ? tc._pg - 1 : v === 'next' ? tc._pg + 1 : +v; paginate(tc); }); tc._tbFoot = ft; }
    // 2026-12-10: a table frame that scrolls sideways keeps its pager OUTSIDE the scroller (see dock).
    if (!dock(tc, ft)) { if (ft.parentNode !== tc) tc.appendChild(ft); }
    if (ft._h !== html) { ft._h = html; ft.innerHTML = html; }
  }
  function apply(tc) {
    var bar = tc._tbBar; if (!bar) return; var q = bar._q.value.trim().toLowerCase(), rows = rowsOf(tc), shown = 0;
    rows.forEach(function (r) { var ok = !q || txt(r).toLowerCase().indexOf(q) >= 0; bar._f.forEach(function (f) { if (ok && f.sel.value) { var td = r.children[f.col]; ok = !!td && cellV(td) === f.sel.value; } }); if (ok) { r.removeAttribute('data-tb-hide'); shown++; } else r.setAttribute('data-tb-hide', '1'); });
    bar._n.textContent = shown + ' of ' + rows.length;
    var em = tc.querySelector('[data-tb-empty]'); if (!shown && rows.length) { if (!em) { em = document.createElement('div'); em.setAttribute('data-tb-empty', '1'); em.textContent = 'No rows match your search or filters.'; tc.insertBefore(em, tc._tbFoot && tc._tbFoot.parentNode === tc ? tc._tbFoot : null); } } else if (em) em.remove();
    paginate(tc);
  }
  function build(tc) {
    var rows = rowsOf(tc); if (!rows.length || tc.closest('[data-no-toolbar]') || hasOwnSearch(tc)) return;
    var bar = document.createElement('div'); bar.setAttribute('data-tb-bar', '1'); bar.setAttribute('data-slot', 'data-table-toolbar');
    var qw = document.createElement('label'); qw.className = 'tb-q'; qw.innerHTML = SVG; var q = document.createElement('input'); q.setAttribute('data-slot', 'input'); q.type = 'search'; q._tbCols = Array.prototype.map.call(tc.querySelectorAll('thead th'), txt).filter(Boolean).slice(0, 2); q.setAttribute('data-tb-ph', '1'); tbPh(q); q.setAttribute('aria-label', 'Search table'); qw.appendChild(q); bar.appendChild(qw);
    bar._q = q; bar._f = [];
    (tc.closest('[data-tb-nofilter]') ? [] : pickFilters(tc, rows)).forEach(function (f) { /* 2026-12-09: data-tb-nofilter → chỉ giữ ô search */ var s = document.createElement('select'); s.setAttribute('data-slot', 'native-select'); s.setAttribute('aria-label', 'Filter by ' + f.name); s.innerHTML = '<option value="">' + f.name + ': All</option>' + f.vals.map(function (v) { var e = v.replace(/</g, '&lt;'); return '<option value="' + e.replace(/"/g, '&quot;') + '">' + f.name + ': ' + e + '</option>'; }).join(''); s.addEventListener('change', function () { tc._pg = 1; apply(tc); }); bar.appendChild(s); bar._f.push({ col: f.col, sel: s }); });
    var n = document.createElement('span'); n.className = 'tb-n'; bar._n = n; /* v3: số lượng chỉ hiện ở table footer */
    q.addEventListener('input', function () { tc._pg = 1; apply(tc); });
    bar._sig = sig(tc); var an = barAnchor(tc); an.parentElement.insertBefore(bar, an); if (an !== tc) { var rg = parseFloat(getComputedStyle(an.parentElement).rowGap); if (rg > 0) bar.style.marginBottom = '0'; } tc._tbBar = bar; apply(tc);
  }
  function sig(tc) { return rowsOf(tc).length + '|' + Array.prototype.map.call(tc.querySelectorAll('thead th'), txt).join(',') + '|' + rowsOf(tc).map(function (r) { return Array.prototype.map.call(r.querySelectorAll('span[style*="999px"][style*="height"]'), txt).join('/'); }).join(';'); }
  // ---------- Filter master
  var FM_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>';
  /* 10/12: placeholder ô search tự sinh: dịch từng tên cột (không để lẫn "Tìm time, connection") */
  function tbPh(q) {
    var vi = (function () { try { return (window.UB_LANG || localStorage.getItem('ub-lang') || 'en') === 'vi'; } catch (e) { return false; } })(), cols = (q._tbCols || []).map(function (c) { var t = vi && window.UbViTr ? window.UbViTr(c) : c; return String(t).charAt(0).toLowerCase() + String(t).slice(1); }).join(', ');
    q.setAttribute('placeholder', (vi ? 'Tìm ' : 'Search ') + cols);
  }
  window.addEventListener('ub-lang', function () { document.querySelectorAll('input[data-tb-ph]').forEach(tbPh); });
  function fmItemsOf(bar) { return Array.prototype.filter.call(bar.children, function (c) { return c.tagName !== 'LABEL' && !c.hasAttribute('data-fm-skip') && !c.hasAttribute('data-fm-btn') && !c.hasAttribute('data-fm-panel') && (c.tagName === 'SELECT' || c.hasAttribute('data-fm-multi') || !!c.querySelector('select') || fmIsDate(c) || fmIsLb(c)); }); }
  function fmIsDate(c) { return (c.tagName === 'INPUT' && c.type === 'date') || !!(c.querySelector && c.querySelector('input[type=date]')); }
  function fmIsLb(c) { return !!(c.querySelector && c.querySelector('[aria-haspopup=listbox]')) && !c.querySelector('input[type=search]:not([role=listbox] input)'); }
  function fmDates(it) { return it.tagName === 'INPUT' ? [it] : Array.prototype.slice.call(it.querySelectorAll('input[type=date]')); }
  function fmLbChips(it) { var b = it.querySelector('[aria-haspopup=listbox]'); return b ? Array.prototype.slice.call(b.querySelectorAll('[title][aria-hidden=true],[data-fm-chip-x]')) : []; }
  function fmSetVal(inp, v) { try { var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(inp, v); } catch (e) { inp.value = v; } inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
  function fmFindBars() {
    var bars = [], seen = [];
    document.querySelectorAll('main select, main input[type=date], main [aria-haspopup=listbox]').forEach(function (sel) {
      if (sel.closest('[role=dialog],[data-slot=sheet-content],[data-slot=dialog-content],aside,form,table')) return;
      var el = sel.parentElement;
      for (var lv = 0; el && lv < 3 && !el.matches('main,body'); el = el.parentElement, lv++) {
        if (el.closest('[data-fm-multi],[data-fm-item]')) continue; /* 10/12: wrapper nằm TRONG một item (vd cụm Ngày tạo) không bao giờ là bar */
        var fi = fmItemsOf(el); if ((fi.length >= 2 || (fi.some(function (x) { return !fmIsSort(x); }) && !!el.querySelector('input[type=search]') && fmHasTable(el))) && !fi.every(function (x) { return x.tagName === 'INPUT'; })) { if (seen.indexOf(el) < 0) { seen.push(el); bars.push(el); } return; }
      }
    });
    document.querySelectorAll('[data-fm-bar]').forEach(function (b) { if (seen.indexOf(b) < 0 && b.isConnected) { seen.push(b); bars.push(b); } });
    return bars.filter(function (b) { return !bars.some(function (o) { return o !== b && o.contains(b) && fmItemsOf(o).some(function (it) { return it === b || it.contains(b); }); }); });
  }
  function fmHasTable(bar) { var host = bar.parentElement, k = 0; while (host && k < 3) { var t = host.querySelector('table,[data-slot=table-container],[data-tb-wrap]'); if (t && (bar.compareDocumentPosition(t) & 4)) return true; host = host.parentElement; k++; } return false; }
  function fmCount(bar) { return fmItemsOf(bar).filter(function (it) { if (it.hasAttribute('data-fm-multi')) return +it.getAttribute('data-fm-n') > 0; if (fmIsSort(it)) return false; var sl = it.tagName === 'SELECT' ? it : it.querySelector('select'); if (sl) return sl.selectedIndex > 0; if (fmIsDate(it)) return fmDates(it).some(function (d) { return !!d.value; }); if (fmIsLb(it)) return fmLbChips(it).length > 0; return false; }).length; }
  function fmIsSort(it) { var sl = it.tagName === 'SELECT' ? it : it.querySelector('select'); return !!sl && /^sort/i.test(sl.getAttribute('aria-label') || ''); }
  function fmReset(bar) { fmItemsOf(bar).forEach(function (it) { if (it.hasAttribute('data-fm-multi')) { var cb = it.querySelector('[data-fm-clear]'); if (cb && +it.getAttribute('data-fm-n') > 0) cb.click(); return; } if (fmIsSort(it)) return; var sl = it.tagName === 'SELECT' ? it : it.querySelector('select'); if (sl) { if (sl.selectedIndex !== 0) { sl.selectedIndex = 0; sl.dispatchEvent(new Event('input', { bubbles: true })); sl.dispatchEvent(new Event('change', { bubbles: true })); } return; } if (fmIsDate(it)) { fmDates(it).forEach(function (d) { if (d.value) fmSetVal(d, ''); }); return; } if (fmIsLb(it)) { fmLbChips(it).reverse().forEach(function (x) { x.click(); }); } }); setTimeout(function () { fmLayout(bar); }, 60); }
  function fmFree(bar, on) {
    var fabs = []; [document, (function () { try { return window.parent && window.parent !== window ? window.parent.document : null; } catch (e) { return null; } })()].forEach(function (d) { if (d) Array.prototype.forEach.call(d.querySelectorAll('button[aria-expanded="false"]:has(> img[src*="ai-assistant-mascot"])'), function (f) { fabs.push(f); }); });
    fabs.forEach(function (f) { if (on) { if (f.getAttribute('data-fm-hid') == null) { f.setAttribute('data-fm-hid', f.style.display || ''); } f.style.setProperty('display', 'none', 'important'); } else if (f.getAttribute('data-fm-hid') != null) { var o = f.getAttribute('data-fm-hid'); f.removeAttribute('data-fm-hid'); f.style.removeProperty('display'); if (o) f.style.display = o; } });
    if (on) { if (bar._fmUndo) return; var u = bar._fmUndo = []; for (var el = bar.parentElement; el && el !== document.documentElement; el = el.parentElement) { var cs = getComputedStyle(el), ch = {}, any = false; if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') ch['overflow-x'] = 'visible'; if (cs.overflowY === 'hidden' || cs.overflowY === 'clip') ch['overflow-y'] = 'visible'; if (cs.backdropFilter && cs.backdropFilter !== 'none') ch['backdrop-filter'] = 'none'; if (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none') ch['-webkit-backdrop-filter'] = 'none'; if (cs.filter && cs.filter !== 'none') ch.filter = 'none'; if (cs.transform && cs.transform !== 'none') ch.transform = 'none'; if (cs.contain && cs.contain !== 'none') ch.contain = 'none'; if (cs.willChange && /transform|filter|perspective/.test(cs.willChange)) ch['will-change'] = 'auto'; if (cs.zIndex !== 'auto' && (cs.position !== 'static' || /flex|grid/.test((el.parentElement && getComputedStyle(el.parentElement).display) || ''))) ch['z-index'] = '2147483000'; if (cs.isolation === 'isolate') ch.isolation = 'auto'; Object.keys(ch).forEach(function (k) { any = true; }); if (any) { var old = {}; Object.keys(ch).forEach(function (k) { old[k] = el.style.getPropertyValue(k); el.style.setProperty(k, ch[k], 'important'); }); u.push([el, old]); } }
    } else if (bar._fmUndo) { bar._fmUndo.forEach(function (x) { Object.keys(x[1]).forEach(function (k) { if (x[1][k]) x[0].style.setProperty(k, x[1][k]); else x[0].style.removeProperty(k); }); }); bar._fmUndo = null; }
  }
  function fmLayout(bar) {
    var btn = bar.querySelector('[data-fm-btn]'), pn = bar.querySelector('[data-fm-panel]'), its = fmItemsOf(bar); if (!btn || !pn) return;
    var n = fmCount(bar), badge = btn.querySelector('.fm-n'); if (n) { btn.setAttribute('data-on', '1'); if (!badge) { badge = document.createElement('span'); badge.className = 'fm-n'; btn.appendChild(badge); } badge.textContent = n; } else { btn.removeAttribute('data-on'); if (badge) badge.remove(); } if (n) bar.setAttribute('data-fm-has', '1'); else bar.removeAttribute('data-fm-has');
    fmFree(bar, bar.hasAttribute('data-fm-open')); if (!bar.hasAttribute('data-fm-open')) return;
    var vw = window.innerWidth || 1280, vh = (window.innerHeight || 800) - 24; pn.style.cssText = 'left:0;top:0;width:0;height:0'; var og = pn.getBoundingClientRect(), br = { left: og.left, top: og.top }, W = Math.min(440, vw - 24), L = vw - W - 12 - br.left, T = 12 - br.top, hs = its.map(function (it) { var fh = +it.getAttribute('data-fm-h'); if (fh) return fh; it.style.height = ''; return Math.max(40, Math.ceil(it.getBoundingClientRect().height) || 40); }), tot = hs.reduce(function (a, h) { return a + h + 20; }, 0), area = vh - 78 - 72 - 16, maxS = Math.max(0, tot - area), sc = Math.min(bar._fmS || 0, maxS), y = T + 78 + 8;
    bar._fmS = sc; bar._fmMax = maxS; bar.style.setProperty('--fm-bx', (-br.left) + 'px'); bar.style.setProperty('--fm-by', (-br.top) + 'px');
    pn.style.cssText = 'left:' + L + 'px;top:' + T + 'px;width:' + W + 'px;height:' + vh + 'px';
    its.forEach(function (it, i) { var yy = y - sc; it.style.left = (L + 28) + 'px'; it.style.top = yy + 'px'; it.style.height = hs[i] + 'px'; it.style.setProperty('width', (W - 56) + 'px', 'important'); var ok = yy >= T + 78 && yy + hs[i] <= T + vh - 80; it.style.visibility = ok ? '' : 'hidden'; it.style.pointerEvents = ok ? '' : 'none'; y += hs[i] + 20; });
    if (!bar._fmWheel) { bar._fmWheel = 1; var wh = function (e) { if (!bar.hasAttribute('data-fm-open') || !bar._fmMax) return; if (!e.target.closest('[data-fm-panel],[data-fm-item]')) return; if (e.target.closest('[role=listbox]')) return; e.preventDefault(); bar._fmS = Math.max(0, Math.min(bar._fmMax, (bar._fmS || 0) + e.deltaY)); fmLayout(bar); }; bar.addEventListener('wheel', wh, { passive: false }); }
  }
  function fmSetup(bar) {
    if (bar.hasAttribute('data-fm-off')) return;
    if (bar.parentElement && bar.parentElement.closest('[data-fm-multi],[data-fm-item]')) return;
    if (!bar.hasAttribute('data-fm-bar')) bar.setAttribute('data-fm-bar', '1');
    var its = fmItemsOf(bar); its.forEach(function (it) { if (!it.hasAttribute('data-fm-item')) it.setAttribute('data-fm-item', '1'); });
    var btn = bar.querySelector(':scope > [data-fm-btn]');
    if (!btn) {
      btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('data-fm-btn', '1'); btn.setAttribute('aria-haspopup', 'dialog'); btn.innerHTML = FM_SVG + '<span>Filters</span>';
      btn.addEventListener('click', function (e) { e.stopPropagation(); if (bar.hasAttribute('data-fm-open')) bar.removeAttribute('data-fm-open'); else { bar._fmS = 0; document.querySelectorAll('[data-fm-open]').forEach(function (o) { o.removeAttribute('data-fm-open'); }); bar.setAttribute('data-fm-open', '1'); } btn.setAttribute('aria-expanded', bar.hasAttribute('data-fm-open') ? 'true' : 'false'); fmLayout(bar); });
      bar.appendChild(btn); /* 10/12: nút Filters nằm bên phải ô search */
    }
    if (!bar.querySelector(':scope > [data-fm-reset]')) { var rb = document.createElement('button'); rb.type = 'button'; rb.setAttribute('data-fm-reset', '1'); rb.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg><span>Reset</span>'; rb.addEventListener('click', function (e) { e.stopPropagation(); fmReset(bar); }); bar.appendChild(rb); /* 10/12: đã lọc + panel đóng → nút Reset nhanh cạnh Filters */
    }
    var pn = bar.querySelector(':scope > [data-fm-panel]');
    if (!pn) {
      pn = document.createElement('div'); pn.setAttribute('data-fm-panel', '1'); pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', 'Filters'); pn.innerHTML = '<div class="fm-h"><span class="fm-t">Filters</span><button type="button" class="fm-x" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div><div class="fm-f"><button type="button" class="fm-r" data-slot="button" data-variant="outline">Reset</button><button type="button" class="fm-d" data-slot="button" data-variant="default">Done</button></div>';
      pn.addEventListener('click', function (e) { e.stopPropagation(); });
      pn.querySelector('.fm-r').addEventListener('click', function () { fmReset(bar); }); pn.querySelector('.fm-x').addEventListener('click', function () { bar.removeAttribute('data-fm-open'); }); pn.querySelector('.fm-d').addEventListener('click', function () { bar.removeAttribute('data-fm-open'); var bb = bar.querySelector('[data-fm-btn]'); if (bb) bb.setAttribute('aria-expanded', 'false'); });
      bar.insertBefore(pn, its[0]);
    }
    fmLayout(bar);
  }
  var fmRaf = 0, fmRe = function () { if (fmRaf) return; fmRaf = requestAnimationFrame(function () { fmRaf = 0; document.querySelectorAll('[data-fm-open]').forEach(fmLayout); }); }; window.addEventListener('scroll', fmRe, true); window.addEventListener('resize', fmRe);
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.target && m.target.hasAttribute && m.target.hasAttribute('data-fm-bar')) fmLayout(m.target); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-fm-open'], subtree: true });
  function fmPass() { fmFindBars().forEach(function (b) { if (fmHasTable(b) || b.hasAttribute('data-fm-bar')) fmSetup(b); }); }
  document.addEventListener('click', function (e) { document.querySelectorAll('[data-fm-open]').forEach(function (o) { if (!o.contains(e.target) || !e.target.closest('[data-fm-panel],[data-fm-item],[data-fm-btn]')) { o.removeAttribute('data-fm-open'); var b = o.querySelector('[data-fm-btn]'); if (b) b.setAttribute('aria-expanded', 'false'); } }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.querySelectorAll('[data-fm-open]').forEach(function (o) { o.removeAttribute('data-fm-open'); }); });
  document.addEventListener('change', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-fm-bar]'); if (b) setTimeout(function () { fmLayout(b); }, 30); }, true);

  // ---------- v6 (10/12/2026): bảng có thanh search riêng nhưng < 2 bộ lọc → bổ sung bộ lọc tự dựng từ cột (tối đa 3), để gom thành master filter
  function ownBar(tc) {
    for (var el = tc, lv = 0; el && lv < 4 && !el.matches('main,body'); el = el.parentElement, lv++) { for (var n = el.previousElementSibling, k = 0; n && k < 4; n = n.previousElementSibling, k++) {
      if (n.matches('[data-tb-bar]')) continue; var inp = n.matches('input[type=search]') ? n : Array.prototype.find.call(n.querySelectorAll('input[type=search]'), function (i) { return !i.closest('[data-tb-bar],[role=listbox],[data-fm-panel]'); });
      if (!inp) continue; if (inp === n) return null; var w = inp.parentElement; var bar = (w !== n && w.children.length <= 3 && w.querySelector('[aria-hidden],svg,x-import')) ? w.parentElement : w; return (bar && (bar === n || n.contains(bar))) ? bar : null; } } return null; }
  function augApply(tc) {
    var af = tc._af; if (!af || !af.length) return; var heads = Array.prototype.map.call(tc.querySelectorAll('thead th'), txt), rows = rowsOf(tc), shown = 0;
    rows.forEach(function (r) { var ok = true; af.forEach(function (f) { if (ok && f.sel.value) { var c = heads.indexOf(f.name), td = c >= 0 ? r.children[c] : null; ok = !!td && cellV(td) === f.sel.value; } }); if (ok) { r.removeAttribute('data-tb-hide'); shown++; } else r.setAttribute('data-tb-hide', '1'); });
    var em = tc.querySelector('[data-tb-empty]'); if (!shown && rows.length) { if (!em) { em = document.createElement('div'); em.setAttribute('data-tb-empty', '1'); em.textContent = 'No rows match your search or filters.'; tc.insertBefore(em, tc._tbFoot && tc._tbFoot.parentNode === tc ? tc._tbFoot : null); } } else if (em) em.remove();
  }
  function augment(tc) {
    if (tc._tbBar || tc.closest('[data-no-toolbar],[data-tb-nofilter],[role=dialog],[data-slot=sheet-content],[data-slot=dialog-content],aside,form') || !tc.closest('main')) return;
    if (tc._af && tc._af.length && tc._af.every(function (f) { return f.sel.isConnected; })) { augApply(tc); return; }
    var keep = {}; (tc._af || []).forEach(function (f) { keep[f.name] = f.sel.value; }); tc._af = [];
    var bar = ownBar(tc); if (!bar || bar.closest('form,aside,[role=dialog]')) return; var rows = rowsOf(tc); if (rows.length < 2) return;
    Array.prototype.forEach.call(bar.querySelectorAll(':scope > [data-tb-auto]'), function (x) { x.remove(); });
    var ex = fmItemsOf(bar); if (ex.length >= 2) return;
    var optTxt = []; ex.forEach(function (it) { Array.prototype.forEach.call(it.querySelectorAll('option'), function (o) { optTxt.push(txt(o).toLowerCase()); }); });
    var cands = pickFilters(tc, rows, 4).filter(function (f) { var hit = f.vals.filter(function (v) { var lv = v.toLowerCase(); return optTxt.some(function (o) { return o.indexOf(lv) >= 0; }); }).length; return f.vals.length >= 2 && hit < Math.max(1, Math.ceil(f.vals.length / 2)); }).slice(0, 3 - ex.length);
    if (!cands.length || ex.length + cands.length < 2) return;
    cands.forEach(function (f) { var w = document.createElement('span'); w.setAttribute('data-tb-auto', '1'); var sl = document.createElement('select'); sl.setAttribute('data-slot', 'native-select'); sl.setAttribute('aria-label', 'Filter by ' + f.name); sl.innerHTML = '<option value="">' + f.name + ': All</option>' + f.vals.map(function (v) { var e = v.replace(/</g, '&lt;'); return '<option value="' + e.replace(/"/g, '&quot;') + '">' + f.name + ': ' + e + '</option>'; }).join(''); if (keep[f.name]) sl.value = keep[f.name]; sl.addEventListener('change', function () { tc._pg = 1; augApply(tc); paginate(tc); }); w.appendChild(sl); bar.appendChild(w); tc._af.push({ name: f.name, sel: sl }); });
    augApply(tc);
  }
  /* 10/12: thanh phân trang đã gắn sau khung bảng nhưng khung đã bị gỡ (đổi tab, render lại) thì không được ở lại trong trang: footer tự sinh bị xoá, thanh phân trang của template chỉ bị ẩn (engine còn giữ nút đó). */
  function sweepDocked() { document.querySelectorAll('[data-tb-sq]').forEach(function (tc) { var pg = tc._tbPg; if (pg && pg.isConnected && pg.previousElementSibling === tc && !pg.hasAttribute('data-tb-orphan')) return; tc.style.borderBottomLeftRadius = tc._tbRad || ''; tc.style.borderBottomRightRadius = tc._tbRad || ''; tc.removeAttribute('data-tb-sq'); tc._tbPg = null; }); document.querySelectorAll('[data-tb-docked]').forEach(function (el) { var tc = el._tbTc; if (tc && tc.isConnected && el.previousElementSibling === tc) return; if (el.hasAttribute('data-tb-foot')) { if (tc) tc._tbFoot = null; el.remove(); } else el.setAttribute('data-tb-orphan', '1'); }); }
  function pass() {
    try { fmPass(); } catch (e) {}
    document.querySelectorAll('main table').forEach(function (t) { if (t.closest('[data-slot=table-container]')) return; var w = t.parentElement; if (w && !w.hasAttribute('data-tb-wrap')) w.setAttribute('data-tb-wrap', '1'); });
    document.querySelectorAll('[data-slot=table-container],[data-tb-wrap]').forEach(function (tc) {
      if (tc._tbBar && !tc._tbBar.isConnected) tc._tbBar = null;
      if (tc._tbBar && tc._tbBar._sig !== sig(tc)) { var qv = tc._tbBar._q.value; tc._tbBar.remove(); tc._tbBar = null; build(tc); if (tc._tbBar && qv) { tc._tbBar._q.value = qv; apply(tc); } } else if (!tc._tbBar) build(tc); else apply(tc);
      if (!tc._tbBar) { try { augment(tc); } catch (e) {} paginate(tc); }
    });
    try { fmPass(); } catch (e) {}
    try { guardBars(); } catch (e) {} try { dockOwn(); } catch (e) {} try { sweepDocked(); } catch (e) {}
  }
  var raf = 0, busy = false; function sched() { if (raf || busy) return; raf = requestAnimationFrame(function () { raf = 0; busy = true; try { pass(); } catch (e) {} setTimeout(function () { busy = false; }, 0); }); }
  new MutationObserver(function (ms) { if (ms.every(function (m) { return m.target.closest && m.target.closest('[data-tb-bar],[data-tb-foot]') || (m.type === 'attributes'); })) return; sched(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', sched); window.addEventListener('resize', sched); sched();
})();

