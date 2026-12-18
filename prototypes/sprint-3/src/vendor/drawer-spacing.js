/* Drawer form spacing — chuẩn hoá khoảng cách giữa các field trong form của drawer.
   Field trên / dưới cách nhau 20px, hai field nằm cạnh nhau cách nhau 16px.
   Một "field" là khối bọc nhỏ nhất chứa đúng một ô nhập (input, select, textarea) cùng nhãn của nó;
   khoảng cách bên trong field (nhãn ↔ ô nhập ↔ gợi ý) giữ nguyên. Checkbox, radio, nút và danh sách lựa chọn không bị đụng tới. */
(function () {
  if (window.__ubDrawerGap) return; window.__ubDrawerGap = true;
  var ROW = 20, COL = 16;
  var DRAWER = '[data-slot=sheet-content],aside[data-ub-drawer]';
  var CTRL = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),select,textarea';
  function isCtrl(n) { return n.nodeType === 1 && n.matches(CTRL); }
  function ctrlCount(el) { var n = isCtrl(el) ? 1 : 0; return n + el.querySelectorAll(CTRL).length; }
  function fieldOf(c, root) {
    var f = c;
    while (f.parentElement && f.parentElement !== root && !f.parentElement.matches('[data-ub-dw-foot]') && ctrlCount(f.parentElement) === 1) f = f.parentElement;
    return f;
  }
  function px(v) { return Math.round(parseFloat(v) || 0); }
  function set(el, prop, v) { var cs = getComputedStyle(el); var cur = prop === 'row-gap' ? cs.rowGap : cs.columnGap; if (px(cur) !== v) el.style.setProperty(prop, v + 'px', 'important'); }
  function fix(root) {
    var ctrls = root.querySelectorAll(CTRL), parents = new Set();
    for (var i = 0; i < ctrls.length; i++) {
      var c = ctrls[i]; if (c.closest('table,[role=search],[data-ub-dw-foot],[data-no-form-gap]')) continue;
      if (c.type === 'search') continue;
      var f = fieldOf(c, root); if (f.parentElement && root.contains(f.parentElement)) parents.add(f.parentElement);
    }
    parents.forEach(function (p) {
      var cs = getComputedStyle(p), d = cs.display; if (d !== 'flex' && d !== 'inline-flex' && d !== 'grid') return;
      var kids = Array.prototype.filter.call(p.children, function (k) { return getComputedStyle(k).display !== 'none' && ctrlCount(k) > 0; });
      if (kids.length < 2) return;
      if (d === 'grid') { set(p, 'row-gap', ROW); set(p, 'column-gap', COL); }
      else if ((cs.flexDirection || 'row').indexOf('column') === 0) set(p, 'row-gap', ROW);
      else { set(p, 'column-gap', COL); if (cs.flexWrap !== 'nowrap') set(p, 'row-gap', ROW); }
      /* khối chứa nhóm field (vd. một hàng 2 cột nằm trong cột field) cũng cách field trên / dưới 20px */
      var gp = p.parentElement;
      if (gp && root.contains(gp) && gp !== root) {
        var gcs = getComputedStyle(gp);
        if ((gcs.display === 'flex' && (gcs.flexDirection || '').indexOf('column') === 0) && Array.prototype.filter.call(gp.children, function (k) { return ctrlCount(k) > 0; }).length >= 2) set(gp, 'row-gap', ROW);
      }
    });
  }
  function pass() { var ds = document.querySelectorAll(DRAWER); for (var i = 0; i < ds.length; i++) { try { fix(ds[i]); } catch (e) {} } }
  var raf = 0; function sched() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; pass(); }); }
  function start() { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] }); sched(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

