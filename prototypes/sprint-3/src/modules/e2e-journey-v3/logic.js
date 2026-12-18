// Logic for e2e-journey-v3: state, lifecycle and renderVals() (values the view renders against).
// The body is kept in a function scope (like the original runtime evaluated it), so helper
// declarations stay private to this screen.
import React from 'react';
import { DCLogic } from '../../runtime/dc.jsx';

export default (function (DCLogic, StreamableLogic, React) {
class Component extends DCLogic {
  state = { role: null, dark: false, w: typeof window !== 'undefined' ? window.innerWidth : 1440, done: {}, tick: 0 };
  componentDidMount() {
    try { this.setState({ done: JSON.parse(localStorage.getItem('ub-v3-journey-done-v2') || '{}') }); } catch (e) {}
    const q = new URLSearchParams(location.search).get('role');
    if (q) this.setState({ role: q });
    this._r = () => this.setState({ w: window.innerWidth });
    this._a = () => this.setState({ role: null });
    this._l = () => this.setState(s => ({ tick: s.tick + 1 }));
    window.addEventListener('resize', this._r); window.addEventListener('ub-v2-actor', this._a); window.addEventListener('ub-lang', this._l); window.addEventListener('ub-v2-kit', this._l);
  }
  componentWillUnmount() { window.removeEventListener('resize', this._r); window.removeEventListener('ub-v2-actor', this._a); window.removeEventListener('ub-lang', this._l); window.removeEventListener('ub-v2-kit', this._l); }
  _actor() { try { return localStorage.getItem('ub-v2-actor') || 'ub'; } catch (e) { return 'ub'; } }
  _roleOfActor(a) { return a === 'ub' ? 'ub' : String(a).indexOf('CA_') === 0 ? 'client' : 'tenant'; }
  // Luồng nghiệp vụ E2E — 2 giai đoạn onboarding. Bước trong form theo form Tạo tenant (6 bước) và form Onboard client (8 bước, MVP Client Self-Service).
  _data(VI) {
    const X = (a, b) => VI ? a : b;
    // S(id, title, desc, cta, href, icon, img, c1icon, c1, c2, c2Tone, module)
    const S = (id, t, d, cta, href, icon, img, c1i, c1, c2, c2Tone, module) => ({ id, t, d, cta, href, icon, img, c1i, c1, c2, c2Tone, module });
    const P1 = {
      key: 'p1', kicker: X('Giai đoạn 1', 'Phase 1'), title: 'Tenant Onboarding', ownerRole: 'ub', owner: 'LoyalCore Admin',
      steps: [
        S('p1-tenant', X('Khởi tạo tenant', 'Create the tenant'), X('Đặt tên hiển thị và quốc gia (mã tenant tự sinh), chọn mô hình vận hành và có tạo sẵn tổ chức mặc định hay không.', 'Set the display name and country (the tenant code is generated), choose the operating model and whether to auto-create a default client.'), X('Tạo tenant', 'Create tenant'), 'tao-tenant-v3.dc.html?new=1', 'buildings', 'tenant', 'identification-card', 'Tenant Identity', X('Bước 1–2 · form Tạo tenant', 'Steps 1–2 · Create tenant'), 'info', 'Tenant Management'),
        S('p1-plan', X('Cấu hình gói & quyền sử dụng', 'Configure plan & entitlements'), X('Chọn gói, kỳ thanh toán và số ghế; bật module và đặt giới hạn sử dụng. Tenant chỉ dùng được, và chỉ cấp được cho tổ chức, những gì gói cho phép.', 'Pick the plan, billing cycle and seats; enable modules and set usage limits. The tenant can only use — and grant clients — what the plan allows.'), X('Cấu hình gói', 'Configure plan'), 'tao-tenant-v3.dc.html?new=1', 'stack', 'plan', 'squares-four', 'Plan & Subscription', X('Bước 3–4 · form Tạo tenant', 'Steps 3–4 · Create tenant'), 'info', 'Plans & Entitlements'),
        S('p1-admin', X('Phân quyền Tenant Admin', 'Assign the Tenant Admin'), X('Mời Tenant Admin và đặt quyền truy cập, xem lại rồi kích hoạt tenant. Tenant Admin nhận thông báo để bắt đầu tạo tổ chức.', 'Invite the Tenant Admin and set access, review, then activate the tenant. The Tenant Admin is notified to start onboarding clients.'), X('Phân quyền & kích hoạt', 'Assign & activate'), 'tao-tenant-v3.dc.html?new=1', 'user-gear', 'sso', 'key', 'Tenant Admin & Access', X('Bước 5–6 · form Tạo tenant', 'Steps 5–6 · Create tenant'), 'success', 'Tenant Management')
      ]
    };
    const P2 = {
      key: 'p2', kicker: X('Giai đoạn 2', 'Phase 2'), title: 'Client Onboarding', ownerRole: 'tenant', owner: 'Tenant Admin',
      steps: [
        S('p2-client', X('Khởi tạo tổ chức thuộc tenant', 'Create a client under the tenant'), X('Bấm Tạo tổ chức trong Quản lý tổ chức. Nếu tenant bật Auto-create client, LoyalCore đã tạo sẵn tổ chức với thông tin cơ bản — mở tổ chức và chọn Tiếp tục onboarding.', 'Click Onboard client in Client Management. If the tenant has Auto-create client on, LoyalCore already created a client with basic details — open it and choose Continue onboarding.'), X('Onboard client', 'Onboard client'), 'tao-tenant-v3.dc.html', 'plus-circle', 'onboard', 'handshake', 'Onboard client', X('Bắt đầu', 'Start'), 'brand', 'Client Management'),
        S('p2-profile', X('Cấu hình hồ sơ tổ chức & pháp nhân', 'Configure client profile & legal entity'), X('Tên, mã, loại hình, thị trường, ngôn ngữ và người liên hệ chính; pháp nhân, mã số thuế và địa chỉ.', 'Name, code, business type, markets, locales and primary contact; legal entity, tax ID and address.'), X('Mở form onboard', 'Open onboarding form'), 'tao-tenant-v3.dc.html', 'identification-card', '', 'user-circle', 'Client profile', X('Bước 1–2 · form Onboard', 'Steps 1–2 · Onboarding'), 'info', 'Client Management'),
        S('p2-finance', X('Cấu hình hợp đồng, đối soát & hồ sơ tài chính', 'Configure contract, settlement & finance profile'), X('Hợp đồng đang hiệu lực; chọn Prepaid / Postpaid, bên thanh toán và hồ sơ quyết toán.', 'The effective contract; choose Prepaid / Postpaid, the billing party and the settlement profile.'), X('Mở form onboard', 'Open onboarding form'), 'tao-tenant-v3.dc.html', 'file-text', 'billing', 'receipt', 'Finance profile', X('Bước 2–3 · form Onboard', 'Steps 2–3 · Onboarding'), 'info', 'Client Management'),
        S('p2-conn', X('Chọn cách quản lý kết nối', 'Choose the connection management mode'), X('Chọn cách tổ chức lấy quà: Tenant Managed, Client Self-Service hoặc Hybrid — bản MVP chỉ mở Client Self-Service. Sau đó cấp quyền năng lực trong phạm vi tenant và thiết lập ví.', 'Choose how the client sources rewards: Tenant Managed, Client Self-Service or Hybrid — the MVP only opens Client Self-Service. Then grant capabilities within the tenant entitlement and set up the wallet.'), X('Mở form onboard', 'Open onboarding form'), 'tao-tenant-v3.dc.html', 'plugs-connected', 'supply', 'plugs-connected', 'Client Self-Service', X('Bước 4–6 · form Onboard', 'Steps 4–6 · Onboarding'), 'info', 'Client Management'),
        S('p2-admin', X('Phân quyền Client Admin', 'Assign the Client Admin'), X('Mời ít nhất một Client Admin — bắt buộc trước khi kích hoạt tổ chức.', 'Invite at least one Client Admin — required before the client can be activated.'), X('Mở form onboard', 'Open onboarding form'), 'tao-tenant-v3.dc.html', 'user-gear', '', 'users', 'Administration', X('Bước 7 · form Onboard', 'Step 7 · Onboarding'), 'warning', 'Client Management'),
        S('p2-done', X('Hoàn tất onboarding', 'Complete onboarding'), X('Xem lại toàn bộ thông tin và kích hoạt tổ chức. Tổ chức chưa kích hoạt nằm ở nhóm Chờ kích hoạt trong Quản lý tổ chức.', 'Review everything and activate the client. Clients not yet activated stay under Pending approval in Client Management.'), X('Xem lại & kích hoạt', 'Review & activate'), 'tao-tenant-v3.dc.html', 'check-circle', 'activate', 'seal-check', 'Review & activation', X('Bước 8 · form Onboard', 'Step 8 · Onboarding'), 'success', 'Client Management'),
        S('p2-ready', X('Tenant và tổ chức sẵn sàng dùng các module tiếp theo', 'Tenant & client ready for the next modules'), X('Client Admin bắt đầu với Ví, Dữ liệu khách hàng, Đơn vị giá trị và Kho quà; Tenant Admin theo dõi ví, co-funding và chiến dịch.', 'The Client Admin starts with Wallet, Customer Data, Customer Value and Reward Hub; the Tenant Admin follows wallets, co-funding and campaigns.'), X('Mở Ví', 'Open Wallet'), 'tao-tenant-v3.dc.html?view=wallet', 'rocket-launch', 'campaign', 'arrow-right', 'Wallet · Campaigns', X('Sẵn sàng', 'Ready'), 'success', X('Module tiếp theo', 'Next modules'))
      ]
    };
    return {
      ub: {
        tab: 'LoyalCore Admin', actor: 'ub',
        title: X('Hành trình của LoyalCore Admin', 'LoyalCore Admin journey'),
        intro: X('Bạn thực hiện Giai đoạn 1: khởi tạo tenant, cấu hình gói & quyền sử dụng và phân quyền Tenant Admin. Sang Giai đoạn 2, Tenant Admin tạo tổ chức — bạn theo dõi tiến độ, không onboard thay.', 'You own Phase 1: create the tenant, configure plan & entitlements and assign the Tenant Admin. In Phase 2 the Tenant Admin onboards clients — you track progress and don’t onboard on their behalf.'),
        scope: [X('Giai đoạn 1 · thực hiện', 'Phase 1 · you do'), X('Giai đoạn 2 · theo dõi', 'Phase 2 · you track'), X('Mọi tenant', 'All tenants')],
        phases: [P1, P2],
        track: { p2: { cta: X('Theo dõi ở danh sách tenant', 'Track in the tenant list'), href: 'tao-tenant-v3.dc.html', desc: X('Tenant Admin thực hiện trong portal, mục Quản lý tổ chức. Bạn xem tiến độ hoàn thiện tổ chức ở tab Tổ chức của trang chi tiết tenant.', 'The Tenant Admin does this in the portal under Client Management. You follow client setup on the Clients tab of the tenant detail page.') } }
      },
      tenant: {
        tab: 'Tenant Admin', actor: 'TENANT_TCB',
        title: X('Hành trình của Tenant Admin', 'Tenant Admin journey'),
        intro: X('LoyalCore Admin đã hoàn tất Giai đoạn 1 và cấp quyền cho bạn. Bạn thực hiện Giai đoạn 2: tạo tổ chức từ hồ sơ, pháp lý, hợp đồng, tài chính đến Client Admin và kích hoạt, để tenant và tổ chức sẵn sàng cho các module tiếp theo.', 'LoyalCore Admin has completed Phase 1 and given you access. You own Phase 2: onboard clients — profile, legal, contract, finance, Client Admin and activation — so the tenant and its clients are ready for the next modules.'),
        scope: [X('Giai đoạn 1 · đã xong', 'Phase 1 · done'), X('Giai đoạn 2 · thực hiện', 'Phase 2 · you do'), 'Client Management'],
        phases: [P1, P2],
        track: { p1: { done: true, desc: X('LoyalCore Admin đã khởi tạo tenant, cấu hình gói và mời bạn làm Tenant Admin. Gói quyết định năng lực bạn được cấp cho tổ chức.', 'LoyalCore Admin created the tenant, configured the plan and invited you as Tenant Admin. The plan defines which capabilities you can grant clients.') } }
      },
      client: {
        tab: 'Client Admin', actor: 'CA_TCB_BEN_1',
        title: X('Hành trình của Client Admin', 'Client Admin journey'),
        intro: X('Bạn vận hành chương trình của một tổ chức: quản lý ví, đưa dữ liệu khách hàng vào, thiết lập đơn vị giá trị và chọn quà.', 'You run one client’s program: manage the wallet, bring in customer data, set up customer value and pick rewards.'),
        scope: ['Wallet', 'Customer Data', 'Customer Value', 'Reward Hub'],
        phases: [{ key: 'c1', kicker: X('Sau onboarding', 'After onboarding'), title: X('Bắt đầu vận hành', 'Get started'), ownerRole: 'client', owner: 'Client Admin', steps: [
          S('c-wallet', X('Kiểm tra ví được cấp', 'Check your allocated wallet'), X('Xem hạn mức Tenant Admin đã cấp, đặt ngưỡng cảnh báo trước khi lên kế hoạch chi.', 'See the limit your Tenant Admin allocated and set alert thresholds before you plan spend.'), X('Mở Ví', 'Open Wallet'), 'tao-tenant-v3.dc.html?view=wallet', 'wallet', 'cwallet', 'coins', '120.000.000 ₫', X('Đang hoạt động', 'Active'), 'success', 'Wallet'),
          S('c-data', X('Đưa dữ liệu khách hàng vào', 'Bring in customer data'), X('Tải file hoặc kết nối API để LoyalCore nhận diện khách hàng và giao dịch của họ.', 'Upload a file or connect an API so LoyalCore can recognise customers and their transactions.'), X('Kết nối dữ liệu', 'Connect data'), 'tao-tenant-v3.dc.html?view=cdata', 'database', 'cdata', 'upload-simple', 'CSV · API', X('Chưa kết nối', 'Not connected'), 'warning', 'Customer Data'),
          S('c-value', X('Thiết lập đơn vị giá trị', 'Set up customer value'), X('Đặt đơn vị điểm, tỷ lệ quy đổi và thời hạn để khách hàng tích và tiêu.', 'Name the points unit, set conversion and expiry so customers can earn and burn.'), X('Mở Đơn vị giá trị', 'Open Customer Value'), 'tao-tenant-v3.dc.html?view=cvalue', 'star', 'cvalue', 'arrows-left-right', X('1 điểm = 1 ₫', '1 point = 1 ₫'), X('Nháp', 'Draft'), 'neutral', 'Customer Value'),
          S('c-rewards', X('Chọn quà & bộ sưu tập', 'Pick rewards and collections'), X('Chọn quà từ danh mục LoyalCore, gom thành bộ sưu tập theo chủ đề hoặc phân khúc khách hàng.', 'Pick rewards from the LoyalCore catalog and group them into themed or segment collections.'), X('Mở Kho quà', 'Open Rewards'), 'tao-tenant-v3.dc.html?view=rewards', 'gift', 'rewards', 'squares-four', X('Bộ sưu tập Tết', 'Tet collection'), X('24 quà', '24 rewards'), 'info', 'Rewards & Collections')
        ] }],
        track: {}
      }
    };
  }
  // Embedded in the tao-tenant-v3 / sprint-1 hub (embed prop) → the hub draws the shell
  renderVals() { const __v = this._rv0(); return Object.assign({}, __v, { shellName: this.props.embed ? 'UbPassThrough' : 'UbV3GlassShell' }); }
  _rv0() {
    const VI = (window.UB_LANG || 'vi') !== 'en', X = (a, b) => VI ? a : b;
    const DATA = this._data(VI), role = this.state.role || this._roleOfActor(this._actor()), R = DATA[role] || DATA.ub;
    const mask = n => 'url(./icons/phosphor/' + n + '.svg) center / contain no-repeat';
    const IMGS = { tenant: 'tenant.png', plan: 'plan.png', sso: 'sso.png', activate: 'activate.png', onboard: 'onboard-client.png', billing: 'saas-billing.png', supply: 'supply.png', campaign: 'campaign.png', cwallet: 'client-wallet.png', cdata: 'customer-data.png', cvalue: 'customer-value.png', rewards: 'rewards.png' };
    const w = this.state.w, cols = w < 760 ? 1 : w < 1180 ? 2 : 3;
    const spanF = (i, n) => { if (cols === 1) return 6; if (cols === 2) return (n % 2 && i === n - 1) ? 6 : 3; const r = n % 3; return r === 0 ? 2 : r === 2 ? (i < 2 ? 3 : 2) : (n === 1 ? 6 : i < 4 ? 3 : 2); };
    const done = this.state.done[role] || {};
    const goWith = () => { try { if (this._roleOfActor(this._actor()) !== role) localStorage.setItem('ub-v2-actor', R.actor); } catch (e) {} };
    const toggle = id => () => this.setState(s => { const all = Object.assign({}, s.done), m = Object.assign({}, all[role] || {}); m[id] = !m[id]; all[role] = m; try { localStorage.setItem('ub-v3-journey-done-v2', JSON.stringify(all)); } catch (e) {} return { done: all }; });
    let num = 0;
    const phases = R.phases.map(P => {
      const mine = P.ownerRole === role, tr = (R.track || {})[P.key] || {}, ro = !mine && !!tr.done, n = P.steps.length;
      const k = mine ? P.steps.filter(s => done[s.id]).length : ro ? n : 0;
      const cards = P.steps.map((s, i) => { num += 1; return {
        n: num, kicker: X('Bước ', 'Step ') + num, title: s.t, desc: s.d, cta: s.cta, href: s.href, go: goWith, module: s.module,
        span: spanF(i, n), hasImg: !!s.img, noImg: !s.img, img: s.img ? 'assets/journey/' + IMGS[s.img] : '', imgAlt: s.t, mask: mask(s.icon), c1: s.c1, c1Mask: mask(s.c1i), c2: s.c2, c2Tone: s.c2Tone,
        done: !!done[s.id], toggle: toggle(s.id), chkLabel: done[s.id] ? X('Đã xong', 'Done') : X('Đánh dấu xong', 'Mark done'), toggleTip: done[s.id] ? X('Bỏ đánh dấu', 'Unmark') : X('Đánh dấu đã xong', 'Mark as done'),
        chkMask: mask(done[s.id] || ro ? 'check' : 'circle'), chkBorder: done[s.id] ? 'var(--status-success-border)' : 'var(--border)', chkBg: done[s.id] ? 'var(--status-success-bg)' : 'var(--background)', chkFg: done[s.id] ? 'var(--status-success-fg)' : 'var(--muted-foreground)',
        ro, notRo: !ro, numBg: ro ? 'var(--status-success-bg)' : 'color-mix(in oklch, var(--primary) 10%, transparent)', numFg: ro ? 'var(--status-success-fg)' : 'var(--primary)',
        roLabel: ro ? X('Đã hoàn tất · ', 'Completed · ') + P.owner : P.owner + X(' thực hiện', ' does this'), roTone: ro ? 'success' : 'neutral' }; });
      const anchor = 'journey-' + P.key;
      return { key: P.key, anchor, hash: '#' + anchor, kicker: P.kicker, title: P.title, owner: P.owner, mine, notMine: !mine, cards,
        desc: mine ? X('Bạn thực hiện giai đoạn này. Mỗi thẻ mở đúng nơi cần làm và chỉ rõ bước tương ứng trong form.', 'You own this phase. Each card opens where the work happens and names the matching form step.') : (tr.desc || ''),
        hasCta: !mine && !!tr.cta, cta: tr.cta || '', ctaHref: tr.href || '', ctaGo: goWith,
        roleLabel: mine ? X('Bạn thực hiện', 'You do this') : ro ? X('Đã hoàn tất', 'Completed') : X('Bạn theo dõi', 'You track'),
        roleBg: mine ? 'color-mix(in oklch, var(--primary) 12%, transparent)' : ro ? 'var(--status-success-bg)' : 'var(--muted)', roleFg: mine ? 'var(--primary)' : ro ? 'var(--status-success-fg)' : 'var(--muted-foreground)',
        navBorder: mine ? 'color-mix(in oklch, var(--primary) 35%, var(--glass-border))' : 'var(--glass-border)',
        progress: mine || ro ? k + '/' + n + X(' bước', ' steps') : n + X(' bước', ' steps'), pct: (mine || ro ? Math.round(k / n * 100) : 0) + '%',
        jump: e => { try { e.preventDefault(); const el = document.getElementById(anchor); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) {} } };
    });
    return {
      tabs: [],
      dark: this.state.dark, toggleDark: () => this.setState(s => ({ dark: !s.dark })),
      eyebrow: 'E2E Journey · ' + R.tab, roleTitle: R.title, roleIntro: R.intro, scope: R.scope,
      phaseNavLabel: X('Các giai đoạn', 'Phases'), phases
    };
  }
}

return Component;
})(DCLogic, DCLogic, React);
