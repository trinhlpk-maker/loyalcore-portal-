// Logic for plans-catalog-v3: state, lifecycle and renderVals() (values the view renders against).
// The body is kept in a function scope (like the original runtime evaluated it), so helper
// declarations stay private to this screen.
import React from 'react';
import { DCLogic } from '../../runtime/dc.jsx';

export default (function (DCLogic, StreamableLogic, React) {
const MODS = [
  ['campaign', 'Campaign Builder', 'CAMPAIGN', [['CAMPAIGN_CREATE', 'Create campaigns', 150], ['CAMPAIGN_APPROVAL', 'Approval workflow', 80], ['ADVANCED_ELIGIBILITY', 'Advanced eligibility', 120], ['AB_TESTING', 'A/B testing', 180], ['CO_FUNDING', 'Co-funding', 250]]],
  ['offer', 'Offer Hub', 'OFFER', [['OFFER_CREATE', 'Create offers', 120], ['OFFER_CATALOG', 'Offer catalog', 100], ['DYNAMIC_PRICING', 'Dynamic pricing', 200]]],
  ['budget', 'Budget Management', 'BUDGET', [['BUDGET_ALLOCATE', 'Allocate budgets', 150], ['BUDGET_ADJUST', 'Adjust budgets', 80], ['MULTI_CURRENCY', 'Multi-currency', 170]]],
  ['reward', 'Reward Management', 'REWARD', [['REWARD_ISSUE', 'Issue rewards', 150], ['REWARD_CATALOG', 'Reward catalog', 100], ['REDEMPTION_RULES', 'Redemption rules', 130]]],
  ['wl', 'White-label Builder', 'WHITE_LABEL', [['WL_BUILDER', 'White-label builder', 600], ['CUSTOM_DOMAIN', 'Custom domain', 150], ['CUSTOM_THEME', 'Custom theme', 150], ['MULTI_LANGUAGE', 'Multi-language', 200], ['SDK', 'SDK', 500], ['CUSTOM_COMPONENT', 'Custom components', 400]]],
  ['analytics', 'Advanced Analytics', 'ANALYTICS', [['DASHBOARDS', 'Dashboards', 200], ['EXPORTS', 'Exports', 120], ['COHORTS', 'Cohort analysis', 250], ['API_ANALYTICS', 'Analytics API', 300]]],
  ['data', 'Data Platform', 'DATA', [['DATA_PLATFORM', 'Customer data platform', 800], ['EVENT_STREAM', 'Event stream', 400], ['CUSTOM_ATTRIBUTES', 'Custom attributes', 200], ['PII_REVEAL', 'PII reveal', 300]]],
  ['decision', 'Decision Platform', 'DECISION', [['DECISION_PLATFORM', 'Decision engine', 1200]]],
  ['value', 'Customer Value', 'VALUE', [['CUSTOMER_VALUE', 'Customer value programs', 600]]]
];
const PRICE = {}, MOD_OF = {}; MODS.forEach(([k, , , caps]) => caps.forEach(([c, , p]) => { PRICE[c] = p; MOD_OF[c] = k; }));
const capsOf = ks => MODS.filter(m => ks.includes(m[0])).flatMap(m => m[3].map(c => c[0]));
const ESS = ['CAMPAIGN_CREATE', 'CAMPAIGN_APPROVAL', 'ADVANCED_ELIGIBILITY', 'OFFER_CREATE', 'OFFER_CATALOG', 'DYNAMIC_PRICING', 'REWARD_ISSUE', 'REWARD_CATALOG', 'REDEMPTION_RULES'];
const PRO = capsOf(['campaign', 'offer', 'budget', 'reward', 'analytics']);
const ENT = capsOf(['campaign', 'offer', 'budget', 'reward', 'wl', 'analytics', 'data', 'value']);
const ALL = capsOf(MODS.map(m => m[0]));
const PLANS0 = [
  { id: 'essential', code: 'ESSENTIAL', name: 'Essential', tag: 'Launch loyalty basics', tenants: 1, caps: ESS, mType: 'amt', mVal: 50 },
  { id: 'professional', code: 'PROFESSIONAL', name: 'Professional', tag: 'Scale campaigns & offers', tenants: 2, caps: PRO, mType: 'amt', mVal: 1650 },
  { id: 'enterprise', code: 'ENTERPRISE', name: 'Enterprise', tag: 'White-label & co-funding', tenants: 2, caps: ENT, mType: 'amt', mVal: 4850 },
  { id: 'custom', code: 'CUSTOM', name: 'Custom', tag: 'Negotiated capability set', tenants: 0, caps: ALL, mType: 'pct', mVal: 0, bespoke: true }
];
const LSK = 'ub-v3-plans-pricing';
const usd = n => '$' + Math.round(n).toLocaleString('en-US');
const PSK = 'ub-v3-cap-prices';
let PR = Object.assign({}, PRICE);
const sumOf = caps => caps.reduce((a, c) => a + (Number(PR[c]) || 0), 0);
const mkAmt = (base, t, v) => t === 'pct' ? base * (Number(v) || 0) / 100 : Number(v) || 0;
const modN = caps => new Set(caps.map(c => MOD_OF[c])).size;
const nowStr = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };

class Component extends DCLogic {
  state = (() => { let saved = null; try { saved = JSON.parse(localStorage.getItem(LSK) || 'null'); } catch (e) {}
    const plans = {}; PLANS0.forEach(p => { const s = saved && saved[p.id]; plans[p.id] = s ? { caps: s.caps, mType: s.mType, mVal: s.mVal, at: s.at || '' } : { caps: p.caps.slice(), mType: p.mType, mVal: p.mVal, at: '' }; });
    let prices = Object.assign({}, PRICE); try { Object.assign(prices, JSON.parse(localStorage.getItem(PSK) || '{}')); } catch (e) {}
    return { sel: 'professional', mode: 'biz', plans, drafts: {}, q: '', dark: false, toast: '', prices, pEdit: false, pDraft: {}, pTried: false, pAt: '' }; })();
  componentWillUnmount() { clearTimeout(this._t); }
  _toast(t) { clearTimeout(this._t); this.setState({ toast: t }); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  _cur(id) { return this.state.drafts[id] || this.state.plans[id]; }
  _setDraft(p) { const id = this.state.sel, c = this._cur(id); this.setState(s => ({ drafts: Object.assign({}, s.drafts, { [id]: Object.assign({}, c, p) }) })); }
  _dirty(id) { const d = this.state.drafts[id], s = this.state.plans[id]; if (!d) return false; return d.mType !== s.mType || Number(d.mVal) !== Number(s.mVal) || d.caps.length !== s.caps.length || d.caps.some(c => !s.caps.includes(c)); }
  renderVals() {
    const S0 = this.state; PR = Object.assign({}, S0.prices, S0.pEdit ? S0.pDraft : {});
    const pErrs = {}; if (S0.pEdit) Object.keys(S0.pDraft).forEach(c => { const v = String(S0.pDraft[c]).trim(); if (v === '' || !(Number(v) >= 0) || Number(v) > 100000) pErrs[c] = true; });
    const pChanged = S0.pEdit ? Object.keys(S0.pDraft).filter(c => Number(S0.pDraft[c]) !== Number(S0.prices[c])) : [];
    const S = this.state, biz = S.mode === 'biz', P0 = PLANS0.find(p => p.id === S.sel), cur = this._cur(S.sel), saved = S.plans[S.sel], dirty = this._dirty(S.sel);
    const base = sumOf(cur.caps), mk = mkAmt(base, cur.mType, cur.mVal), fin = base + mk, savedFin = sumOf(saved.caps) + mkAmt(sumOf(saved.caps), saved.mType, saved.mVal);
    const mkErr = !(Number(cur.mVal) >= 0) || String(cur.mVal).trim() === '' ? 'Enter a markup of 0 or more.' : cur.mType === 'pct' && Number(cur.mVal) > 300 ? 'Keep the markup at 300% or less.' : '';
    const seg = (on, sh) => ({ sel: String(on), st: on ? 'active' : 'inactive', bg: on ? (sh === 'hero' ? '#fff' : 'var(--background)') : 'transparent', fg: on ? (sh === 'hero' ? '#3b1a6b' : 'var(--foreground)') : (sh === 'hero' ? 'rgba(255,255,255,.85)' : 'var(--muted-foreground)'), sh: on ? 'var(--shadow-xs)' : 'none' });
    const q = S.q.trim().toLowerCase();
    const mods = MODS.map(([k, name, code, caps]) => {
      const vis = caps.filter(([c, l]) => !q || c.toLowerCase().includes(q) || l.toLowerCase().includes(q) || name.toLowerCase().includes(q));
      const onN = caps.filter(([c]) => cur.caps.includes(c)).length, all = onN === caps.length, sub = caps.filter(([c]) => cur.caps.includes(c)).reduce((a, [c]) => a + (Number(PR[c]) || 0), 0);
      return { name: biz ? name : code, vis: vis.length > 0, sub: usd(sub) + '/mo', bd: onN ? 'color-mix(in oklab, var(--primary) 35%, var(--border))' : 'var(--border)', bg: onN ? 'color-mix(in oklab, var(--primary) 4%, var(--background))' : 'var(--background)', allLbl: all ? 'Turn all off' : 'Turn all on',
        toggleAll: () => this._setDraft({ caps: all ? cur.caps.filter(c => MOD_OF[c] !== k) : Array.from(new Set(cur.caps.concat(caps.map(c => c[0])))) }),
        caps: vis.map(([c, l]) => { const on = cur.caps.includes(c), p = Number(PR[c]) || 0, chg = S.pEdit && Number(PR[c]) !== Number(S.prices[c]); return { id: 'pc-' + c, pv: String(S.pEdit ? (S.pDraft[c] !== undefined ? S.pDraft[c] : S.prices[c]) : S.prices[c]), setP: e => this.setState(s2 => ({ pDraft: Object.assign({}, s2.pDraft, { [c]: e.target.value.replace(/[^0-9.]/g, '') }) })), pBd: pErrs[c] ? 'var(--destructive)' : chg ? 'var(--primary)' : 'var(--input, var(--border))', pAria: 'Unit price for ' + l + ', USD per month', was: chg ? 'was ' + usd(S.prices[c]) : '', hasWas: !!chg, label: biz ? l : c, alt: biz ? c : l, ff: biz ? 'inherit' : 'var(--font-mono, ui-monospace, monospace)', ff2: biz ? 'var(--font-mono, ui-monospace, monospace)' : 'inherit', fg: on ? 'var(--foreground)' : 'var(--muted-foreground)', price: '+' + usd(p), pfg: on ? 'var(--primary)' : 'var(--muted-foreground)', on, toggle: v => { const want = typeof v === 'boolean' ? v : !on; this._setDraft({ caps: want ? cur.caps.concat([c]) : cur.caps.filter(x => x !== c) }); } }; }) };
    }).filter(m => m.vis);
    const d = fin - savedFin;
    return {
      shellName: this.props.embed ? 'UbPassThrough' : 'UbV3GlassShell', tabs: [], dark: S.dark, toggleDark: () => this.setState(s => ({ dark: !s.dark })),
      modeTabs: [['biz', 'Business'], ['tech', 'Technical']].map(([k, l]) => Object.assign({ label: l, go: () => this.setState({ mode: k }) }, seg(S.mode === k, 'hero'))),
      plans: PLANS0.map(p => { const c = this._cur(p.id), b = sumOf(c.caps), f = b + mkAmt(b, c.mType, c.mVal), on = p.id === S.sel;
        return { code: p.code, name: p.name, tag: p.tag, price: p.bespoke ? 'From ' + usd(f) : usd(f), per: '/mo', on: String(on), dirty: this._dirty(p.id), go: () => this.setState({ sel: p.id, q: '' }),
          bg: on ? 'color-mix(in oklab, var(--primary) 6%, var(--glass-bg, var(--card)))' : 'var(--glass-bg, var(--card))', bd: on ? '2px solid var(--primary)' : '1px solid var(--glass-border, var(--border))', rb: on ? 'var(--primary)' : 'var(--border)', dot: on ? 'var(--primary)' : 'transparent',
          stats: [{ k: 'Modules', v: String(modN(c.caps)) }, { k: 'Capabilities', v: String(c.caps.length) }, { k: 'Tenants', v: String(p.tenants) }] }; }),
      pEdit: S.pEdit, pView: !S.pEdit, editP: () => this.setState({ pEdit: true, pDraft: {}, pTried: false }), cancelP: () => this.setState({ pEdit: false, pDraft: {} }),
      pNote: S.pEdit ? (Object.keys(pErrs).length ? 'Fix ' + Object.keys(pErrs).length + ' price' + (Object.keys(pErrs).length > 1 ? 's' : '') + ': use 0 to 100,000 USD.' : pChanged.length ? pChanged.length + ' unit price' + (pChanged.length > 1 ? 's' : '') + ' changed. Saving reprices every plan that includes them.' : 'Edit any unit price. Changes apply to every plan that includes the capability.') : (S.pAt ? 'Unit prices saved ' + S.pAt : ''), pNoteOn: S.pEdit || !!S.pAt, pNoteFg: Object.keys(pErrs).length ? 'var(--destructive)' : 'var(--muted-foreground)',
      savePDis: !pChanged.length || Object.keys(pErrs).length > 0,
      saveP: () => { if (!pChanged.length || Object.keys(pErrs).length) return; const np = Object.assign({}, S.prices); pChanged.forEach(c => { np[c] = Number(S.pDraft[c]); }); try { localStorage.setItem(PSK, JSON.stringify(np)); } catch (e) {} this.setState({ prices: np, pEdit: false, pDraft: {}, pAt: nowStr() }); this._toast(pChanged.length + ' unit price' + (pChanged.length > 1 ? 's' : '') + ' saved. Plan prices updated.'); },
      selName: P0.name, capCount: cur.caps.length + ' of ' + ALL.length + ' capabilities on', q: S.q, setQ: e => this.setState({ q: e.target.value }), mods, noMods: !mods.length,
      capOn: cur.caps.length + ' capabilities', base: usd(base) + '/mo', hasDelta: dirty && Math.round(d) !== 0, delta: (d > 0 ? '+' : '−') + usd(Math.abs(d)) + '/mo', deltaFg: d > 0 ? 'var(--status-success-fg)' : 'var(--status-error-fg, var(--destructive))',
      mkTabs: [['amt', 'Amount'], ['pct', 'Percent']].map(([k, l]) => Object.assign({ label: l, go: () => { if (k === cur.mType) return; const nv = k === 'pct' ? (base ? Math.round(mk / base * 1000) / 10 : 0) : Math.round(mk); this._setDraft({ mType: k, mVal: nv }); } }, seg(cur.mType === k))),
      mkVal: String(cur.mVal), mkUnit: cur.mType === 'pct' ? '%' : 'USD', mkMax: cur.mType === 'pct' ? '200' : String(Math.max(10000, Math.ceil(base / 1000) * 1000)), mkStep: cur.mType === 'pct' ? '1' : '50',
      setMk: e => this._setDraft({ mVal: e.target.value }), mkBd: mkErr ? 'var(--destructive)' : 'var(--input, var(--border))',
      mkHint: mkErr || (cur.mType === 'pct' ? '= ' + usd(mk) + '/mo on top of the system price' : '= ' + (base ? Math.round(mk / base * 1000) / 10 : 0) + '% on top of the system price'), mkHintFg: mkErr ? 'var(--destructive)' : 'var(--muted-foreground)',
      finalLbl: P0.bespoke ? 'Reference list price · final price is set per contract' : 'List price', final: usd(fin), breakdown: usd(base) + ' system + ' + usd(mk) + ' markup',
      hasTenants: P0.tenants > 0 && dirty, tenantNote: P0.tenants + (P0.tenants === 1 ? ' tenant is' : ' tenants are') + ' on ' + P0.name + '. Saving changes the plan price shown in their subscription.',
      notDirty: !dirty, saveDis: !dirty || !!mkErr, savedAt: dirty ? 'Unsaved changes' : saved.at ? 'Last saved ' + saved.at : 'Default price',
      reset: () => this.setState(s => { const dr = Object.assign({}, s.drafts); delete dr[s.sel]; return { drafts: dr }; }),
      save: () => { if (mkErr) return; const at = nowStr(), np = Object.assign({}, S.plans, { [S.sel]: { caps: cur.caps.slice(), mType: cur.mType, mVal: Number(cur.mVal), at } }); const dr = Object.assign({}, S.drafts); delete dr[S.sel];
        try { localStorage.setItem(LSK, JSON.stringify(np)); } catch (e) {} this.setState({ plans: np, drafts: dr }); this._toast(P0.name + ' saved at ' + usd(fin) + '/mo.'); },
      hasToast: !!S.toast, toast: S.toast
    };
  }
}

return Component;
})(DCLogic, DCLogic, React);
