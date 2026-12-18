/* 2026-12-14: Sprint-3 · Reward Hub — loại quà voucher chi tiết (Cash / Item / Promotion voucher, Thẻ nạp điện thoại), phương thức đổi quà (redemption method) gắn từ source, cách hiển thị mã quà và bố cục màn Chi tiết voucher sau khi đổi */
window.UbRwGift = (function () {
  var LT = String.fromCharCode(60);
  var SUB = { g: 'CV', n: 'CV', hc: 'CV', tc: 'TC', f: 'IV', m: 'IV', kf: 'IV', sp: 'PV', cg: 'IV' },
    SL = { CV: 'Cash voucher', IV: 'Item voucher', PV: 'Promotion voucher', TC: 'Mobile top-up card' },
    KEY = { 'Cash voucher': 'CV', 'Item voucher': 'IV', 'Promotion voucher': 'PV', 'Mobile top-up card': 'TC', 'Voucher': 'V', 'Physical gifts': 'PH', 'Premium Service': 'PS', 'Loyalty points': 'LP' },
    MO = [['PCL', 'Promo code + link'], ['CARD', 'Show card'], ['RDR', 'Redirect'], ['BOOK', 'Book via Visa Concierge'], ['PAY', 'Pay with eligible Visa card']],
    ML = {}, CT = { PCL: 'QR code, barcode or text code (one or many) + link', CARD: 'None', RDR: 'URL', BOOK: 'Booking status (progress bar)', PAY: 'None' },
    FL = [['qr', 'QR code'], ['bar', 'Barcode'], ['txt', 'Text code']],
    SRC = { g: { m: 'PCL', f: ['bar', 'qr', 'txt'], q: 'one' }, n: { m: 'PCL', f: ['bar', 'txt'], q: 'one' }, hc: { m: 'PCL', f: ['qr', 'txt'], q: 'one' }, tc: { m: 'PCL', f: ['txt'], q: 'one' }, m: { m: 'PCL', f: ['qr', 'txt'], q: 'many' }, kf: { m: 'CARD' }, f: { m: 'BOOK' }, sp: { m: 'RDR' }, cg: { m: 'PCL', f: ['bar', 'txt', 'pin'], q: 'one' } },
    BR = { g: 'Grab', n: 'Phúc Long', hc: 'Highlands Coffee', tc: 'Viettel', f: 'Marriott International', m: 'Galaxy Cinema', kf: 'KFC', sp: 'Shopee', cg: 'CGV', k: 'Vietnam Airlines', l: 'Vietnam Airlines', p: 'Techcombank' };
  MO.forEach(function (x) { ML[x[0]] = x[1]; });
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { var x = hash(seed) || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 1000) / 1000; }; }
  function svg(w, h, body) { return 'data:image/svg+xml;utf8,' + encodeURIComponent('' + LT + 'svg xmlns="http://www.w3.org/2000/svg" view' + 'Box="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges">' + body + '' + LT + '/svg>'); }
  function qr(seed) { var n = 25, r = rnd('qr' + seed), b = '' + LT + 'rect width="25" height="25" fill="#fff"/>'; function fin(x, y) { return '' + LT + 'rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#111"/>' + LT + 'rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/>' + LT + 'rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#111"/>'; } for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var infd = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16); if (!infd && r() > 0.52) b += '' + LT + 'rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#111"/>'; } return svg(n, n, b + fin(0, 0) + fin(18, 0) + fin(0, 18)); }
  function bar(seed) { var r = rnd('bar' + seed), x = 0, b = '' + LT + 'rect width="120" height="40" fill="#fff"/>'; while (x < 118) { var w = 1 + Math.floor(r() * 3); if (r() > 0.42) b += '' + LT + 'rect x="' + x + '" y="0" width="' + w + '" height="40" fill="#111"/>'; x += w; } return svg(120, 40, b); }
  /* Ảnh thu nhỏ cho thẻ chọn bố cục (44×64) */
  function thumb(k) { var P = '#7c3aed', M = '#e5e7eb', D = '#111', b = '' + LT + 'rect width="44" height="64" rx="6" fill="#fff" stroke="' + M + '"/>' + LT + 'rect x="0" y="0" width="44" height="9" rx="6" fill="' + P + '"/>' + LT + 'rect x="5" y="13" width="34" height="8" rx="2" fill="' + M + '"/>';
    function q(x, y, s) { return '' + LT + 'rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + D + '"/>' + LT + 'rect x="' + (x + s * .2) + '" y="' + (y + s * .2) + '" width="' + s * .2 + '" height="' + s * .2 + '" fill="#fff"/>' + LT + 'rect x="' + (x + s * .6) + '" y="' + (y + s * .6) + '" width="' + s * .2 + '" height="' + s * .2 + '" fill="#fff"/>'; }
    function br(x, y, w, h) { var s = ''; for (var i = 0; i < w; i += 2) s += '' + LT + 'rect x="' + (x + i) + '" y="' + y + '" width="' + (i % 6 ? 1 : 1.5) + '" height="' + h + '" fill="' + D + '"/>'; return s; }
    function box(y) { return '' + LT + 'rect x="5" y="' + y + '" width="34" height="6" rx="2" fill="none" stroke="' + P + '" stroke-dasharray="2 1"/>'; }
    if (k === 'stack') b += br(8, 24, 28, 7) + q(15, 33, 14) + box(50);
    else if (k === 'tabs') b += '' + LT + 'rect x="9" y="24" width="26" height="5" rx="2.5" fill="' + M + '"/>' + LT + 'rect x="9" y="24" width="13" height="5" rx="2.5" fill="' + P + '"/>' + q(12, 32, 20) + box(55);
    else if (k === 'qr') b += q(10, 25, 24) + box(53);
    else if (k === 'bar') b += br(6, 27, 32, 14) + box(48);
    else if (k === 'txt') b += box(28) + '' + LT + 'rect x="5" y="38" width="34" height="4" rx="2" fill="#fed7aa"/>';
    else if (k === 'pin') b += box(26) + [0, 1, 2, 3, 4, 5].map(function (i) { return '' + LT + 'rect x="' + (6 + i * 6) + '" y="37" width="4" height="7" rx="1" fill="' + D + '"/>'; }).join('');
    else if (k === 'bcode') b += box(26) + '' + LT + 'rect x="5" y="37" width="34" height="10" rx="2" fill="none" stroke="' + P + '"/>' + LT + 'rect x="8" y="41" width="14" height="2" rx="1" fill="' + P + '"/>' + LT + 'rect x="26" y="41" width="10" height="2" rx="1" fill="' + M + '"/>';
    else if (k === 'seri') b += box(26) + '' + LT + 'rect x="5" y="37" width="22" height="3" rx="1.5" fill="' + M + '"/>' + LT + 'rect x="31" y="36" width="8" height="5" rx="1.5" fill="' + P + '"/>';
    else if (k === 'list') b += '' + LT + 'rect x="5" y="24" width="34" height="15" rx="3" fill="none" stroke="' + M + '"/>' + q(8, 27, 9) + '' + LT + 'rect x="5" y="42" width="34" height="15" rx="3" fill="none" stroke="' + M + '"/>' + q(8, 45, 9);
    else if (k === 'swipe') b += '' + LT + 'rect x="7" y="24" width="30" height="26" rx="3" fill="none" stroke="' + M + '"/>' + q(14, 27, 16) + '' + LT + 'circle cx="19" cy="55" r="1.5" fill="' + P + '"/>' + LT + 'circle cx="25" cy="55" r="1.5" fill="' + M + '"/>';
    else if (k === 'url') b += '' + LT + 'rect x="5" y="28" width="34" height="3" rx="1.5" fill="' + M + '"/>' + LT + 'rect x="5" y="45" width="34" height="8" rx="4" fill="' + P + '"/>';
    else if (k === 'card') b += '' + LT + 'rect x="7" y="25" width="30" height="19" rx="3" fill="' + P + '"/>' + LT + 'rect x="10" y="38" width="14" height="2" rx="1" fill="#fff"/>';
    else if (k === 'book') b += '' + LT + 'circle cx="9" cy="32" r="3" fill="' + P + '"/>' + LT + 'rect x="12" y="31" width="9" height="2" fill="' + P + '"/>' + LT + 'circle cx="22" cy="32" r="3" fill="' + P + '"/>' + LT + 'rect x="25" y="31" width="9" height="2" fill="' + M + '"/>' + LT + 'circle cx="35" cy="32" r="3" fill="' + M + '"/>' + LT + 'rect x="5" y="42" width="34" height="3" rx="1.5" fill="' + M + '"/>';
    else if (k === 'pay') b += '' + LT + 'rect x="7" y="25" width="30" height="19" rx="3" fill="#1a1f71"/>' + LT + 'rect x="25" y="38" width="9" height="3" rx="1" fill="#f7b600"/>';
    return svg(44, 64, b); }
  /* 2026-12-15: cách hiển thị mã theo loại quà (theo user): CV/IV/PV chọn nhiều QR, barcode, text code · thẻ nạp: text code + serial cố định · vé CGV: barcode, text code, PIN 6 số · PS không booking: như cash voucher · PS có booking: text code + mã đặt chỗ cố định · Loyalty points: không mã */
  var KO = { STD: ['qr', 'bar', 'txt'], CGV: ['qr', 'bar', 'txt', 'pin'], TC: ['txt'], PSN: ['qr', 'bar', 'txt'], PSB: ['txt', 'book'] },
    OD = { qr: ['QR code', 'A QR code customers show to scan.'], bar: ['Barcode', 'A barcode across the voucher.'], txt: ['Text code', 'The code in a box to copy.'], pin: ['PIN code', 'A 6-digit PIN shown under the code. The cinema asks for it at the counter.'], book: ['Booking code', 'The reference customers give when they check in for the booking.'] },
    PSBK = { at: 1 }, CGVS = { cg: 1 }, REQ = { CGV: ['txt', 'pin'] }; /* 2026-12-16: vé phim CGV bắt buộc mã chữ + PIN, barcode và QR tuỳ chọn (theo user) */
  function kind(id, gk) { return gk === 'LP' ? 'LP' : gk === 'TC' ? 'TC' : gk === 'PS' ? (PSBK[id] ? 'PSB' : 'PSN') : (gk === 'IV' && CGVS[id]) ? 'CGV' : 'STD'; }
  function kopts(kd, sub) { return (KO[kd] || KO.STD).map(function (x) { var d = OD[x]; return x === 'txt' && sub === 'TC' ? [x, 'Text code + serial', 'Card code and serial number to copy.'] : [x, d[0], d[1]]; }); }
  var FMAP = { stack: ['bar', 'qr', 'txt'], qr: ['qr', 'txt'], bar: ['bar', 'txt'], txt: ['txt'], seri: ['txt'] };
  function opts(m, f, q, sub) {
    if (m === 'RDR') return [['url', 'Redirect button', 'A button takes the customer to the partner page. No code is shown.']];
    if (m === 'CARD') return [['card', 'Show card', 'The customer shows this screen and their card at the counter.']];
    if (m === 'BOOK') return [['book', 'Booking status', 'A progress bar follows the booking until it is completed.']];
    if (m === 'PAY') return [['pay', 'Eligible card', 'Shows the Visa card to pay with. No code is shown.']];
    return [['qr', 'QR code', 'A QR code customers show to scan.'], ['bar', 'Barcode', 'A barcode across the voucher.'], ['txt', sub === 'TC' ? 'Text code + serial' : 'Text code', sub === 'TC' ? 'Card code and serial number to copy.' : 'The code in a box to copy.']];
  }
  function src(id, sub) { var s = SRC[id]; if (s) return s; return sub === 'TC' ? { m: 'PCL', f: ['txt'], q: 'one' } : { m: 'PCL', f: ['qr', 'txt'], q: 'one' }; }
  function srcLay(s, sub) { var f = s.f || [], hq = f.indexOf('qr') >= 0, hb = f.indexOf('bar') >= 0; return hq && hb ? 'stack' : hq ? 'qr' : hb ? 'bar' : sub === 'TC' ? 'seri' : 'txt'; }
  function cfg(id, sub, ct) { ct = ct || {}; var kd = kind(id, sub);
    if (kd === 'LP') return { kd: kd, none: true, fixed: true, m: 'NONE', ml: 'No code', f: [], opts: [], l: '', src: { m: 'NONE' }, srcL: 'No code', fromSrc: true, ct: 'None', fmtL: 'No code', layT: 'No code' };
    var s = src(id, sub), m = s.m, pcl = m === 'PCL', ko = KO[kd] || KO.STD, fixed = kd === 'TC' || kd === 'PSB', o = pcl ? kopts(kd, sub) : opts(m, [], 'one', sub), inko = function (x) { return ko.indexOf(x) >= 0; }, sv = Object.prototype.toString.call(ct.cf) === '[object Array]' ? ct.cf.filter(inko) : [], base = (s.f || []).filter(inko), rq = REQ[kd] || [], f0 = !pcl ? [] : fixed ? ko : (sv.length ? sv : base.length ? base : ko.slice(0, 2)).concat(rq), f = ko.filter(function (x) { return f0.indexOf(x) >= 0; }), hq = f.indexOf('qr') >= 0, hb = f.indexOf('bar') >= 0, l = pcl ? (hq && hb ? 'stack' : hq ? 'qr' : hb ? 'bar' : sub === 'TC' ? 'seri' : 'txt') : (o[0] ? o[0][0] : ''), lt = pcl ? o.filter(function (x) { return f.indexOf(x[0]) >= 0; }).map(function (x) { return x[1]; }).join(' + ') : ((o[0] || [])[1] || ''); return { kd: kd, req: pcl ? rq : [], none: false, fixed: pcl && fixed, m: m, ml: ML[m], f: f, q: 'one', opts: o, l: l, src: s, srcL: ML[s.m], fromSrc: m === s.m, ct: CT[m], fmtL: pcl ? lt : CT[m], layT: lt }; }
  return { SUB: SUB, KO: KO, kind: kind, SL: SL, MO: MO, ML: ML, CT: CT, FL: FL, BR: BR, qr: qr, bar: bar, thumb: thumb, opts: opts, src: src, cfg: cfg,
    sub: function (id) { return SUB[id] || 'CV'; },
    key: function (l) { return KEY[l] || 'V'; },
    isV: function (l) { var k = KEY[l]; return k === 'CV' || k === 'IV' || k === 'PV' || k === 'TC' || k === 'V'; },
    tyL: function (id, base, s3) { return s3 && base === 'Voucher' ? SL[SUB[id] || 'CV'] : base; }, grp: function (l) { var k = KEY[l]; return k === 'CV' || k === 'IV' || k === 'PV' || k === 'TC' ? 'E-voucher' : l; } /* 2026-12-15: gom Cash, Item, Promotion voucher và Thẻ nạp điện thoại thành E-voucher */,
    brand: function (id, fb) { return BR[id] || fb || ''; } };
})();