// ds-thu-tao-tenant.js — logic + dữ liệu DÙNG CHUNG cho các bản áp thử Design System của trang Archive/man-cu/tao-tenant.dc.html (M.tenant · Module 1 Control Tower → Tạo tenant).
// Port nguyên logic 6 bước + màn kết quả của trang gốc, trả về MODEL THUẦN (chữ, trạng thái, tone, handler) để mỗi bản DS tự vẽ bằng component của DS đó.
// Mục đích: so sánh công bằng — cùng nội dung, cùng dữ liệu mẫu (proto-data.js: tenants, plans, featureDefs), chỉ khác lớp hiển thị.
(function () {
  const load = cb => { if (cb) setTimeout(cb, 0); }; // proto-data.js + ub-shell.js đã nạp trong helmet — không cần nạp thêm
  const ready = () => { const D = window.URBOX_GOC_DATA; return !!(D && D.tenants && D.plans && D.featureDefs && D.planLabels && window.UB && window.UB.T); };
  const KEYS = [['g_journey', [['journey', 'map-trifold']]], ['g_saas', [['overview', 'gauge'], ['tenants', 'buildings'], ['plans', 'stack'], ['billing', 'receipt']]], ['g_client', [['clients', 'users-three']]], ['g_budget', [['budgets', 'wallet']]], ['g_offer', [['offers', 'tag']]], ['g_reward', [['rewards', 'gift']]], ['g_campaign', [['campaigns', 'megaphone'], ['goals', 'target']]], ['g_cofund', [['cofunding', 'handshake']]], ['g_exp', [['experience', 'monitor'], ['ext_channels', 'plugs-connected']]], ['g_data', [['dataplatform', 'database']]], ['g_decision', [['decision', 'scales']]], ['g_value', [['value', 'coins']]], ['g_analytics', [['analytics', 'chart-bar']]], ['g_ops', [['operations', 'pulse']]]];
  // Menu bên của vai LoyalCore Platform Admin — cùng nhãn, cùng icon, cùng route với ub-shell.js; mục Tenant sáng
  const menu = () => { const UB = window.UB; return KEYS.map(([g, xs]) => ({ key: g, label: UB.t(g), items: xs.map(([k, ic]) => ({ key: k, label: UB.t(k), icon: ic, href: UB.href(k), active: k === 'tenants' })) })); };
  // Mặc định theo gói — y như `applyPlan` của trang gốc
  function applyPlan(f, plan) {
    const defs = window.URBOX_GOC_DATA.featureDefs;
    const PF = { ESSENTIAL: ['CAMPAIGN_BUILDER', 'OFFER_HUB', 'BUDGET_MGMT', 'API_ACCESS', 'REDEMPTION'], PROFESSIONAL: ['CAMPAIGN_BUILDER', 'ADVANCED_ELIGIBILITY', 'AB_TESTING', 'OFFER_HUB', 'BUDGET_MGMT', 'REWARD_MGMT', 'API_ACCESS', 'REDEMPTION'], ENTERPRISE: defs.map(e => e.feature).filter(x => x !== 'CO_FUNDING'), CUSTOM: [] };
    const ent = {}, lim = {}; defs.forEach(r => { ent[r.feature] = PF[plan].includes(r.feature); if (r.defaultLimit) lim[r.feature] = r.defaultLimit; });
    return Object.assign({}, f, { plan, ent, lim, seats: plan === 'ESSENTIAL' ? 10 : plan === 'PROFESSIONAL' ? 25 : 50 });
  }
  function build(comp) {
    const D = window.URBOX_GOC_DATA, UB = window.UB, T = UB.T, st = comp.state;
    const f = st.f || applyPlan({ name: '', code: '', region: 'Asia / Ho Chi Minh', currency: 'VND', brand: '', mfa: true, adminName: '', adminEmail: '' }, 'PROFESSIONAL');
    const step = st.step || 0, tried = st.tried || {};
    const setF = patch => comp.setState({ f: Object.assign({}, f, patch) });
    const val = x => x && x.target ? x.target.value : x;
    const code = f.code || (f.name ? 'TENANT_' + f.name.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Đ/g, 'D').replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '') : '');
    const dup = D.tenants.some(t => t.code === code);
    // Kiểm lỗi từng bước (điều kiện như `valid` của bản gốc + mã trùng); chỉ hiện sau lần bấm Tiếp tục đầu tiên
    const E = {
      name: f.name.trim().length > 1 ? '' : T('Nhập tên tenant (ít nhất 2 ký tự).', 'Enter a tenant name (at least 2 characters).'),
      code: code.length <= 2 ? T('Mã tenant cần ít nhất 3 ký tự.', 'Tenant code needs at least 3 characters.') : dup ? T('Mã này đã có tenant dùng — chọn mã khác.', 'This code is already used by a tenant — choose another.') : '',
      ent: Object.values(f.ent).some(Boolean) ? '' : T('Bật ít nhất một năng lực.', 'Enable at least one capability.'),
      seats: Number(f.seats) > 0 ? '' : T('Số ghế phải lớn hơn 0.', 'Seats must be greater than 0.'),
      adminName: f.adminName.trim().length > 1 ? '' : T('Nhập họ tên quản trị viên.', 'Enter the admin full name.'),
      adminEmail: /.+@.+\..+/.test(f.adminEmail) ? '' : T('Email chưa đúng định dạng.', 'Enter a valid email.')
    };
    const BY = [['name', 'code'], [], ['ent'], ['seats'], ['adminName', 'adminEmail'], []];
    const stepOk = i => BY[i].every(k => !E[k]);
    const shown = k => tried[BY.findIndex(a => a.includes(k))] ? E[k] : '';
    const titles = [T('Tenant', 'Tenant'), T('Gói', 'Plan'), T('Quyền', 'Entitlements'), T('Hạn mức', 'Limits'), T('Quản trị', 'Admin'), T('Kích hoạt', 'Activate')];
    const steps = titles.map((t, i) => ({ title: t, status: i < step ? 'finish' : i === step ? (tried[step] && !stepOk(i) ? 'error' : 'process') : 'wait' }));
    const next = () => { if (!stepOk(step)) { comp.setState({ tried: Object.assign({}, tried, { [step]: true }) }); return; } if (step === 5) { comp.setState({ done: true }); return; } comp.setState({ step: step + 1 }); };
    const plan = D.plans.find(p => p.code === f.plan) || {};
    const price = s => { const m = /^\$([\d,]+)\/mo$/.exec(s || ''); return m ? UB.money('USD', Number(m[1].replace(/,/g, ''))) + T('/tháng', '/mo') : s === 'Bespoke' ? T('Theo thoả thuận', 'Bespoke') : s; };
    const TAG = { 'Launch loyalty basics': 'Khởi động loyalty cơ bản', 'Scale campaigns & offers': 'Mở rộng chiến dịch & offer', 'White-label & co-funding': 'White-label & đồng tài trợ', 'Negotiated capability set': 'Bộ năng lực theo thoả thuận' };
    const plans = D.plans.map(p => ({ code: p.code, name: p.name, price: price(p.priceFrom), tagline: UB.vi() ? (TAG[p.tagline] || p.tagline) : p.tagline, meta: p.modules + ' module · ' + p.features + T(' tính năng', ' features'), on: p.code === f.plan, pick: () => comp.setState({ f: applyPlan(f, p.code) }) }));
    const on = Object.values(f.ent).filter(Boolean).length;
    const ents = D.featureDefs.map(r => ({ feature: r.feature, module: UB.modLabel(r.module), meta: r.feature + ' · ' + UB.modLabel(r.module), label: UB.featLabel(r.feature), on: !!f.ent[r.feature], toggle: () => setF({ ent: Object.assign({}, f.ent, { [r.feature]: !f.ent[r.feature] }) }) }));
    const L = {
      name: T('Tên tenant', 'Tenant name'), namePh: T('Tên pháp lý hoặc tên hiển thị của tài khoản', 'Legal or account display name'), code: T('Mã tenant', 'Tenant code'), codeHint: T('Định danh ranh giới bảo mật — tự sinh từ tên, có thể sửa.', 'Security boundary identifier — generated from the name, editable.'),
      region: T('Khu vực', 'Region'), currency: T('Tiền tệ mặc định', 'Default currency'), brand: T('Thương hiệu', 'Brand'), brandPh: T('Không bắt buộc — tên hiển thị white-label', 'Optional — white-label display name'),
      planNote: T('Gói quyết định quyền và hạn mức mặc định ở các bước sau.', 'The plan sets entitlement and limit defaults for the next steps.'),
      limNote: T('Quyền = tính năng + cấu hình + hạn mức. Hạn mức được áp khi chạy.', 'Entitlement = feature + configuration + limit. Limits are enforced at runtime.'), seats: T('Số ghế người dùng', 'User seats'), mfa: T('Bắt buộc MFA cho người dùng tenant', 'Require MFA for tenant users'),
      adminNote: T('Danh tính đầu tiên của tenant — nhận vai Quản trị tenant khi kích hoạt.', 'The first tenant-scoped identity — receives the Tenant Admin role on activation.'), adminName: T('Họ tên quản trị viên', 'Admin full name'), adminEmail: T('Email quản trị viên', 'Admin email'),
      reviewNote: T('Kiểm tra lại bản ghi trước khi kích hoạt.', 'Review the control-plane record before activation.'), lifecycle: T('Vòng đời: Tạo → Đăng ký gói → Cấp quyền → Cấu hình → Kích hoạt (bắt đầu ở trạng thái Dùng thử).', 'Lifecycle: Create → Subscribe → Entitle → Configure → Activate (starts as Trial).'),
      cancel: T('Huỷ', 'Cancel'), prev: T('Quay lại', 'Back'), required: T('Bắt buộc', 'Required'), review: T('Bản ghi tenant', 'Tenant record')
    };
    const txt = (key, label, hint, extra) => Object.assign({ key, label, kind: 'text', value: f[key], hint: hint || '', err: shown(key), required: !!E.hasOwnProperty(key), set: v => setF({ [key]: val(v) }) }, extra || {});
    const sel = (key, label, opts) => ({ key, label, kind: 'select', value: f[key], hint: '', err: '', required: false, options: opts.map(v => ({ value: v, label: v })), set: v => setF({ [key]: val(v) }) });
    const fields0 = {
      texts: [txt('name', L.name, L.namePh), Object.assign(txt('code', L.code, L.codeHint, { mono: true }), { value: code, set: v => setF({ code: String(val(v) || '').toUpperCase() }) })],
      selects: [sel('region', L.region, ['Asia / Ho Chi Minh', 'Asia / Singapore', 'Asia / Bangkok']), sel('currency', L.currency, ['VND', 'USD', 'SGD'])],
      texts2: [txt('brand', L.brand, L.brandPh)]
    };
    const nums3 = [{ key: 'seats', label: L.seats, kind: 'number', value: f.seats, min: 1, hint: '', err: shown('seats'), required: true, set: v => setF({ seats: val(v) }) }]
      .concat(D.featureDefs.filter(r => r.defaultLimit && f.ent[r.feature]).map(r => ({ key: 'lim-' + r.feature, label: UB.featLabel(r.feature), kind: 'number', min: 0, hint: UB.limText(r.limitLabel === '/mo' ? 'lượt/mo' : r.limitLabel), err: '', required: false, value: f.lim[r.feature] != null ? f.lim[r.feature] : r.defaultLimit, set: v => setF({ lim: Object.assign({}, f.lim, { [r.feature]: Number(val(v)) || 0 }) }) })));
    const texts4 = [txt('adminName', L.adminName, ''), Object.assign(txt('adminEmail', L.adminEmail, ''), { type: 'email' })];
    const review = [
      { label: 'Tenant', value: f.name || '—' }, { label: T('Mã', 'Code'), value: code || '—', mono: true },
      { label: T('Gói', 'Plan'), value: (D.planLabels[f.plan] || f.plan) + ' · ' + price(plan.priceFrom) }, { label: T('Khu vực', 'Region'), value: f.region },
      { label: T('Ghế', 'Seats'), value: String(f.seats) }, { label: T('Quyền', 'Entitlements'), value: on + T(' đang bật', ' enabled') },
      { label: T('Quản trị viên', 'Admin'), value: f.adminEmail || '—', mono: true }, { label: T('Xác thực', 'Authentication'), value: f.mfa ? T('Bắt buộc MFA', 'MFA required') : T('Mật khẩu', 'Password') }];
    const reset = () => comp.setState({ step: 0, tried: {}, done: false, f: null });
    return {
      title: T('Tạo tenant', 'New tenant'), intro: T('Cấp một tài khoản SaaS mới: gói, quyền, hạn mức và quản trị viên đầu tiên.', 'Provision a new SaaS account: plan, entitlements, limits and the first admin.'),
      crumbs: [{ label: T('Tenant', 'Tenants'), href: UB.href('tenants') }, { label: T('Tạo tenant', 'New tenant') }], back: () => { location.href = UB.href('tenants'); }, T,
      editing: !st.done, done: !!st.done, steps, current: step, stepTitle: titles[step], stepLabel: T('Bước ', 'Step ') + (step + 1) + ' / 6', L,
      s0: step === 0, s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4, s5: step === 5,
      fields0, planNote: L.planNote, plans,
      entNote: T('Gói ' + D.planLabels[f.plan] + ' mặc định bật ' + on + '/' + ents.length + ' năng lực — bật / tắt theo hợp đồng.', D.planLabels[f.plan] + ' plan default · ' + on + '/' + ents.length + ' on — adjust to the signed contract.'), ents, entErr: shown('ent'),
      limNote: L.limNote, nums3, mfa: { label: L.mfa, on: !!f.mfa, toggle: () => setF({ mfa: !f.mfa }) },
      adminNote: L.adminNote, texts4, adminAlert: { tone: 'info', title: T('Vai Quản trị tenant: *.read, *.manage, user.invite', 'Tenant Admin role: *.read, *.manage, user.invite'), desc: T('Không bật được tính năng mà tenant chưa mua.', 'Cannot enable features the tenant has not purchased.') },
      reviewNote: L.reviewNote, review, lifecycle: L.lifecycle,
      cancel: () => { location.href = UB.href('tenants'); }, canBack: step > 0, prev: () => comp.setState({ step: step - 1 }), next, isLast: step === 5, nextLabel: step === 5 ? T('Kích hoạt tenant', 'Activate tenant') : T('Tiếp tục', 'Continue'),
      result: { title: T('Đã kích hoạt ' + f.name.trim(), f.name.trim() + ' activated'), sub: T('Mã ' + code + ' · gói ' + D.planLabels[f.plan] + ' · trạng thái Dùng thử 30 ngày. Lời mời đã gửi tới ' + f.adminEmail + '.', 'Code ' + code + ' · ' + D.planLabels[f.plan] + ' plan · Trial for 30 days. Invitation sent to ' + f.adminEmail + '.'), primary: { label: T('Về danh sách tenant', 'Back to tenants'), go: () => { location.href = UB.href('tenants'); } }, secondary: { label: T('Tạo tenant khác', 'Create another'), go: reset } }
    };
  }
  window.DSThuTenant = { load, ready, menu, build, user: 'minh.hoang@urbox.vn', role: 'LoyalCore Platform Admin' };
})();

