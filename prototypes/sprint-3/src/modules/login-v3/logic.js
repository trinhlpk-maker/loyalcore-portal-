// Logic for login-v3: state, lifecycle and renderVals() (values the view renders against).
// The body is kept in a function scope (like the original runtime evaluated it), so helper
// declarations stay private to this screen.
import React from 'react';
import { DCLogic } from '../../runtime/dc.jsx';

export default (function (DCLogic, StreamableLogic, React) {
const ROLES = [
  { v: 'ub', t: 'LoyalCore Admin', go: 'tao-tenant-v3.dc.html' },
  { v: 'TENANT_TCB', t: 'Tenant Admin \u00b7 Techcombank', go: 'tao-tenant-v3.dc.html' },
  { v: 'CA_TCB_BEN_1', t: 'Client Admin \u00b7 Techcombank Benefits', go: 'client-dashboard-v3.dc.html' },
  { v: 'CA_TCB_PRI_1', t: 'Client Admin \u00b7 TCB Priority', go: 'client-dashboard-v3.dc.html' }
];
// Sprint 3 (nhúng trong sprint-3, prop s3): vai xác định theo đuôi email, mật khẩu bất kỳ
const S3_ROLES = [
  { v: 'ub', t: 'LoyalCore Admin', d: ['loyalcore.vn', 'urbox.vn'] },
  { v: 'TENANT_TCB', t: 'Tenant Admin \u00b7 Techcombank', d: ['techcombank.com.vn'] },
  { v: 'CA_TCB_BEN_1', t: 'Client Admin \u00b7 Techcombank Benefits', d: ['tcb.com.vn'] }
];
const s3RoleOf = em => { const dm = String(em || '').trim().toLowerCase().split('@')[1] || ''; return S3_ROLES.find(r => r.d.includes(dm)) || null; };
const SLIDES = [
  { t1: 'One platform,', t2: 'every benefit', cap: 'Campaigns, offers, rewards and merchants in one place \u2014 no spreadsheets passed between teams.', vi: { t1: 'M\u1ed9t n\u1ec1n t\u1ea3ng,', t2: 'm\u1ecdi quy\u1ec1n l\u1ee3i', cap: 'Chi\u1ebfn d\u1ecbch, \u01b0u \u0111\u00e3i, ph\u1ea7n th\u01b0\u1edfng v\u00e0 \u0111\u1ed1i t\u00e1c tr\u00ean c\u00f9ng m\u1ed9t n\u01a1i \u2014 kh\u00f4ng c\u00f2n chuy\u1ec1n b\u1ea3ng t\u00ednh gi\u1eefa c\u00e1c nh\u00f3m.' }, nodes: ['flag', 'wallet', 'badge-check', 'users', 'dollar-sign', 'trending-up'] },
  { t1: 'Every budget,', t2: 'fully traceable', cap: 'Wallet, budgets and ledger are double-entry. Funding, allocation, reservation and consumption always reconcile.', vi: { t1: 'M\u1ecdi ng\u00e2n s\u00e1ch,', t2: 'r\u00f5 t\u1eebng giao d\u1ecbch', cap: 'V\u00ed, ng\u00e2n s\u00e1ch v\u00e0 s\u1ed5 c\u00e1i ghi s\u1ed5 k\u00e9p. N\u1ea1p ti\u1ec1n, ph\u00e2n b\u1ed5, t\u1ea1m gi\u1eef v\u00e0 s\u1eed d\u1ee5ng lu\u00f4n kh\u1edbp nhau.' }, nodes: ['wallet', 'list-checks', 'file-text', 'clock', 'trending-up', 'badge-check'] },
  { t1: 'Launch in days,', t2: 'not quarters', cap: 'Onboard a client, connect a reward source and run the first campaign without a release train.', vi: { t1: 'Tri\u1ec3n khai trong v\u00e0i ng\u00e0y,', t2: 'kh\u00f4ng ph\u1ea3i v\u00e0i qu\u00fd', cap: 'Onboard client, k\u1ebft n\u1ed1i ngu\u1ed3n ph\u1ea7n th\u01b0\u1edfng v\u00e0 ch\u1ea1y chi\u1ebfn d\u1ecbch \u0111\u1ea7u ti\u00ean m\u00e0 kh\u00f4ng c\u1ea7n ch\u1edd \u0111\u1ee3t ph\u00e1t h\u00e0nh.' }, nodes: ['calendar', 'layers', 'flag', 'users', 'check', 'trending-up'] }
];
const GEO = [[90, 200, 56, 24], [152, 145, 46, 20], [205, 200, 52, 22], [18, 145, 48, 20], [326, 200, 56, 24], [262, 90, 44, 18]];
const HALF = 210;
class Component extends DCLogic {
  state = { lang: (() => { try { return window.UB_LANG || localStorage.getItem('ub-lang') || 'en'; } catch (e) { return 'en'; } })(), slide: 0, email: '', pw: '', shown: false, role: 'ub', remember: true, err: '', dark: (() => { try { return localStorage.getItem('ub-dark') === '1'; } catch (e) { return false; } })() };
  componentDidMount() {
    try { document.documentElement.classList.toggle('dark', !!this.state.dark); } catch (e) {}
    try { const a = localStorage.getItem('ub-v2-actor'); if (a && ROLES.some(r => r.v === a)) this.setState({ role: a }); } catch (e) {}
    this._lgL = () => this.setState({ lang: window.UB_LANG || 'en' }); window.addEventListener('ub-lang', this._lgL);
    this._t = setInterval(() => this.setState(s => ({ slide: (s.slide + 1) % SLIDES.length })), 7000);
  }
  componentWillUnmount() { clearInterval(this._t); window.removeEventListener('ub-lang', this._lgL); }
  _stop() { clearInterval(this._t); this._t = 0; }
  renderVals() {
    const S = this.state, vi = S.lang === 'vi', TX = (en, v) => vi ? v : en, sl0 = SLIDES[S.slide] || SLIDES[0], sl = vi && sl0.vi ? Object.assign({}, sl0, sl0.vi) : sl0, s3 = !!this.props.s3, w3 = s3 ? s3RoleOf(S.email) : null;
    const bad = k => S.err && ((k === 'email' && !/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(S.email.trim())) || (k === 'pw' && !S.pw));
    const go = () => {
      const em = S.email.trim();
      if (!em) return this.setState({ err: TX('Enter your work email to continue.', 'Nhập email công việc để tiếp tục.') });
      if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(em)) return this.setState({ err: TX('That email address does not look right. Check it and try again.', 'Địa chỉ email chưa đúng định dạng. Kiểm tra lại rồi thử lần nữa.') });
      if (s3) { const r3 = s3RoleOf(em); if (!r3) return this.setState({ err: TX('This email domain is not set up in LoyalCore. Use your work email at loyalcore.vn, techcombank.com.vn or tcb.com.vn.', 'Tên miền email này chưa được thiết lập trên LoyalCore. Dùng email công việc có đuôi loyalcore.vn, techcombank.com.vn hoặc tcb.com.vn.') }); if (!S.pw) return this.setState({ err: TX('Enter your password to continue.', 'Nhập mật khẩu để tiếp tục.') }); try { localStorage.setItem('ub-v2-actor', r3.v); sessionStorage.setItem(this.props.authkey || 'ub-s3-auth', '1'); window.dispatchEvent(new Event('ub-v2-actor')); } catch (e) {} (window.ubGo || (u => { location.href = u; }))((this.props.hub || 'sprint-3') + '.dc.html'); return; }
      if (!S.pw) return this.setState({ err: TX('Enter your password to continue.', 'Nhập mật khẩu để tiếp tục.') });
      const r = ROLES.find(x => x.v === S.role) || ROLES[0];
      try { localStorage.setItem('ub-v2-actor', r.v); } catch (e) {}
      (window.ubGo || (u => { location.href = u; }))(r.go);
    };
    return {
      rootCls: 'lc-login',
      logoSrc: 'assets/brand/loyalcore-horizontal-' + (S.dark ? 'white' : 'color') + '.svg',
      darkLabel: S.dark ? 'Switch to light mode' : 'Switch to dark mode',
      toggleDark: () => { const d = !S.dark; try { localStorage.setItem('ub-dark', d ? '1' : '0'); } catch (e) {} try { document.documentElement.classList.toggle('dark', d); } catch (e) {} this.setState({ dark: d }); },
      L: { title: TX('Log in to your account', 'Đăng nhập vào tài khoản'), sub: TX('Use your LoyalCore work email to continue.', 'Dùng email công việc LoyalCore để tiếp tục.'), email: TX('Work email', 'Email công việc'), pw: TX('Password', 'Mật khẩu'), pwPh: TX('Enter your password', 'Nhập mật khẩu'), as: TX('Signing in as', 'Đăng nhập với vai trò'), remember: TX('Remember me', 'Ghi nhớ đăng nhập'), forgot: TX('Forgot password?', 'Quên mật khẩu?'), login: TX('Log in', 'Đăng nhập'), orWith: TX('Or continue with', 'Hoặc tiếp tục với'), google: TX('Sign in with Google', 'Đăng nhập bằng Google'), noAcc: TX('No account yet? Your LoyalCore account manager creates it for you.', 'Chưa có tài khoản? Quản lý tài khoản LoyalCore sẽ tạo cho bạn.'), hl: TX('Highlights', 'Điểm nổi bật'), langGroup: TX('Language', 'Ngôn ngữ'), themeGroup: TX('Theme', 'Giao diện') },
      langs: ['en', 'vi'].map(l => ({ t: l.toUpperCase(), on: S.lang === l ? 'true' : 'false', bg: S.lang === l ? 'color-mix(in oklab, var(--primary) 18%, transparent)' : 'transparent', fg: S.lang === l ? 'color-mix(in oklab, var(--primary) 72%, var(--foreground))' : 'var(--muted-foreground)', go: () => { if (window.UbV2Kit && window.UbV2Kit.setLang) window.UbV2Kit.setLang(l); else { try { localStorage.setItem('ub-lang', l); } catch (e) {} window.UB_LANG = l; try { document.documentElement.lang = l; window.dispatchEvent(new Event('ub-lang')); } catch (e) {} } this.setState({ lang: l }); } })),
      themes: [['sun', false, TX('Light', 'Sáng')], ['moon', true, TX('Dark', 'Tối')]].map(([ic, d, lb]) => { const on = !!S.dark === d; return { icon: ic, label: lb, on: on ? 'true' : 'false', bg: on ? 'color-mix(in oklab, var(--primary) 18%, transparent)' : 'transparent', fg: on ? 'color-mix(in oklab, var(--primary) 72%, var(--foreground))' : 'var(--muted-foreground)', go: () => { if (!on) { try { localStorage.setItem('ub-dark', d ? '1' : '0'); } catch (e) {} try { document.documentElement.classList.toggle('dark', d); } catch (e) {} this.setState({ dark: d }); } } }; }),
      email: S.email, setEmail: e => this.setState({ email: e.target.value, err: '' }),
      pw: S.pw, setPw: e => this.setState({ pw: e.target.value, err: '' }),
      pwType: S.shown ? 'text' : 'password', pwIcon: S.shown ? 'eye-off' : 'eye',
      pwLabel: S.shown ? 'Hide password' : 'Show password', pwShown: S.shown ? 'true' : 'false',
      togglePw: () => this.setState({ shown: !S.shown }),
      emailBad: bad('email') ? 'true' : undefined, emailBd: bad('email') ? 'var(--status-danger-border)' : 'var(--input, var(--border))',
      pwBad: bad('pw') ? 'true' : undefined, pwBd: bad('pw') ? 'var(--status-danger-border)' : 'var(--input, var(--border))',
      roles: ROLES.map(r => ({ v: r.v, t: r.t })), s3, notS3: !s3, who: w3 ? w3.t : '', hasWho: !!w3, domTip: TX('Demo: any address and any password work. The email domain sets the role: loyalcore.vn or urbox.vn for LoyalCore Admin, techcombank.com.vn for Tenant Admin, tcb.com.vn for Client Admin.', 'Demo: dùng email và mật khẩu bất kỳ. Đuôi email quyết định vai trò: loyalcore.vn hoặc urbox.vn là LoyalCore Admin, techcombank.com.vn là Tenant Admin, tcb.com.vn là Client Admin.'), role: S.role, setRole: e => this.setState({ role: e.target.value }),
      remember: S.remember ? true : undefined, toggleRemember: () => this.setState({ remember: !S.remember }),
      forgot: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ err: TX('Password reset is handled by your LoyalCore account manager.', 'Việc đặt lại mật khẩu do quản lý tài khoản LoyalCore của bạn thực hiện.') }); },
      submit: e => { if (e && e.preventDefault) e.preventDefault(); go(); },
      google: () => this.setState({ err: TX('Sign in with Google is not wired up in this prototype. Use email and password.', 'Đăng nhập bằng Google chưa được kết nối trong bản prototype này. Hãy dùng email và mật khẩu.') }),
      err: S.err, hasErr: !!S.err,
      rings: [[90, '16%', '.34'], [145, '12%', '.24'], [200, '9%', '.16']].map(g => ({ s: 'calc(' + (g[0] / HALF * 100).toFixed(2) + '% + 3px)', o: g[1], a: g[2] })),
      sl: {
        t1: sl.t1, t2: sl.t2, cap: sl.cap, c1: S.slide === 0, c2: S.slide === 1, c3: S.slide === 2,
        nodes: GEO.map((g, i) => { const k = S.slide % 3, ROT = [0, 52, -34], gr = GEO[(i + k * 2) % GEO.length], a = (g[0] + ROT[k]) * Math.PI / 180; return { x: (50 + gr[1] / HALF * 50 * Math.cos(a)).toFixed(2) + '%', y: (50 - gr[1] / HALF * 50 * Math.sin(a)).toFixed(2) + '%', s: gr[2] + 'px', is: gr[3] + 'px,' + gr[3] + 'px', i: sl.nodes[i] }; })
      },
      dots: SLIDES.map((x, i) => ({ on: i === S.slide ? 'true' : 'false', label: TX('Highlight ', 'Điểm nổi bật ') + (i + 1), w: i === S.slide ? '26px' : '6px', bg: i === S.slide ? '#fff' : 'rgba(255,255,255,.35)', go: () => { this._stop(); this.setState({ slide: i }); } }))
    };
  }
}

return Component;
})(DCLogic, DCLogic, React);
