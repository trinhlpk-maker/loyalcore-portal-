// Tiny runtime for the generated screens.
// It keeps the behaviour of the original Claude Design runtime (dc-runtime) that the screens rely on:
//   * a logic class (state + lifecycle + renderVals) paired with a JSX view,
//   * the `.sc-host` / `.sc-host-x` wrapper elements that the design-system CSS targets,
//   * <helmet> side effects (page-level <style>/<script> tags), pseudo-class styles, value helpers.
import React, { Fragment, isValidElement } from 'react';

/* ------------------------------------------------------------------ logic base class */
/** Base class for every screen's logic. Same contract as dc-runtime's DCLogic. */
export class DCLogic {
  props;
  state = {};
  __host;
  constructor(props) {
    this.props = props || {};
  }
  setState(update, cb) {
    this.__host && this.__host.__setLogicState(update, cb);
  }
  forceUpdate() {
    this.__host && this.__host.forceUpdate();
  }
  componentDidMount() {}
  componentDidUpdate(_prevProps) {}
  componentWillUnmount() {}
  /** The flat object the view renders against (merged over props). */
  renderVals() {
    return {};
  }
}

function userProps(p) {
  // eslint-disable-next-line no-unused-vars
  const { __hostStyle, ...rest } = p;
  return rest;
}

/**
 * Turns a logic class + view function into a React component.
 * The component renders `<div class="sc-host" data-sc-name=…>` around the view, like the original runtime.
 */
export function defineDC(name, Logic, view, heads = []) {
  class DesignComponent extends React.Component {
    constructor(props) {
      super(props);
      this.__name = name;
      this.state = { __v: 0, __err: null };
      this.ctorError = null;
      try {
        this.logic = new (Logic || DCLogic)(userProps(props));
      } catch (e) {
        console.error(e);
        this.ctorError = name + ': ' + (e && e.message ? e.message : String(e));
        this.logic = new DCLogic(userProps(props));
      }
      this.logic.__host = this;
    }
    static getDerivedStateFromError(e) {
      return { __err: e instanceof Error && e.message ? e.message : String(e) };
    }
    componentDidCatch(e, info) {
      console.error('[' + name + '] render error:', e, (info && info.componentStack) || '');
    }
    __setLogicState(update, cb) {
      const prev = this.logic.state;
      const patch = typeof update === 'function' ? update(prev) : update;
      this.logic.state = { ...prev, ...patch };
      this.setState((s) => ({ __v: s.__v + 1 }), cb);
    }
    componentDidMount() {
      try {
        this.logic.componentDidMount();
      } catch (e) {
        console.error(e);
      }
    }
    componentDidUpdate(prevProps) {
      this.logic.props = userProps(this.props);
      try {
        this.logic.componentDidUpdate(prevProps);
      } catch (e) {
        console.error(e);
      }
    }
    componentWillUnmount() {
      try {
        this.logic.componentWillUnmount();
      } catch (e) {
        console.error(e);
      }
    }
    render() {
      const base = { style: this.props.__hostStyle, 'data-sc-name': name };
      if (this.state.__err) {
        return (
          <div {...base} className="sc-host sc-has-error">
            <div className="sc-logic-error">{name + ': ' + this.state.__err}</div>
            <Placeholder name={name} error={this.state.__err} />
          </div>
        );
      }
      for (const h of heads) $helmet(this, h);
      const up = userProps(this.props);
      this.logic.props = up;
      let vals = up;
      let renderErr = this.ctorError;
      try {
        vals = { ...up, ...(this.logic.renderVals() || {}) };
      } catch (e) {
        console.error(e);
        renderErr = name + '.renderVals(): ' + (e && e.message ? e.message : String(e));
      }
      return (
        <div {...base} className={'sc-host' + (renderErr ? ' sc-has-error' : '')}>
          {renderErr && <div className="sc-logic-error">{renderErr}</div>}
          {view(vals, this)}
        </div>
      );
    }
  }
  DesignComponent.displayName = name;
  return DesignComponent;
}

/* ------------------------------------------------------------------ view helpers */
/** Text interpolation `{{ x }}`: same output as the original runtime (a `.sc-interp` span). */
export function $t(v) {
  if (v === undefined || v === null || typeof v === 'boolean') return null;
  if (isValidElement(v) || Array.isArray(v)) return <>{v}</>;
  return <span className="sc-interp">{String(v)}</span>;
}

/** `<sc-for list as>`: each item renders with `{ ...vals, [as]: item, $index }`. */
export function $for(vals, list, as, render) {
  if (!Array.isArray(list)) return null;
  return list.map((item, i) => <Fragment key={i}>{render({ ...vals, [as]: item, $index: i })}</Fragment>);
}

function kebabToCamel(s) {
  return s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}
function cssToObj(css) {
  const o = {};
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    o[prop.startsWith('--') ? prop : kebabToCamel(prop)] = decl.slice(i + 1).trim();
  }
  return o;
}
/** Inline style given as a CSS string → React style object. */
export const $css = (v) => (typeof v === 'string' ? cssToObj(v) : v);
/** Controlled value/checked never undefined (keeps inputs controlled). */
export const $val = (v) => (v === undefined ? '' : v);
export const $chk = (v) => (v === undefined ? false : v);
export const $cx = (...c) => c.filter(Boolean).join(' ');

const HOST_STYLE_PROPS = new Set(['position', 'left', 'right', 'top', 'bottom', 'inset', 'width', 'height', 'z-index', 'transform']);
/** Only positioning props of a component's `style` reach its host wrapper. */
export function $hostStyle(style) {
  const all = typeof style === 'string' ? cssToObj(style) : style != null && typeof style === 'object' ? style : null;
  if (!all) return undefined;
  const out = {};
  for (const [k, v] of Object.entries(all)) {
    if (HOST_STYLE_PROPS.has(k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()))) out[k] = v;
  }
  return Object.keys(out).length ? out : undefined;
}

/** Resolve a component published on `window` (dotted paths allowed), e.g. the app shell. */
export function $g(name) {
  if (!name || typeof name !== 'string') return null;
  if (!name.includes('.') && name.includes('-')) return name; // custom element
  let cur = window;
  for (const seg of name.split('.')) {
    if (cur == null) return null;
    cur = cur[seg];
  }
  if (typeof cur === 'function' || (cur && typeof cur === 'object' && typeof cur.$$typeof === 'symbol')) return cur;
  return null;
}

/** External component mount: `<div class="sc-host-x" style="display:contents">` + component. */
export function Ext({ $c, $hs, ...props }) {
  const C = $c;
  return (
    <div className="sc-host-x" style={$hs || { display: 'contents' }}>
      {C ? <C {...props} /> : <Placeholder name={String(props.name || '')} error="component not available" />}
    </div>
  );
}

export function Placeholder({ name, error }) {
  return (
    <div className="sc-placeholder" style={{ width: '100%', height: '60px' }} title={name}>
      {error ? <div className="sc-placeholder-error">{(name ? name + ': ' : '') + error}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ pseudo-class styles */
let pseudoSheet = null;
let pseudoN = 0;
const pseudoCache = new Map();
function importantify(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .split(/;(?![^(]*\))/)
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => (/!\s*important$/i.test(d) ? d : d + ' !important'))
    .join(';');
}
/** `style-hover="…"` → a generated class with a `:hover` rule. */
export function $pseudo(pseudo, css) {
  const k = pseudo + '|' + css;
  if (pseudoCache.has(k)) return pseudoCache.get(k);
  if (!pseudoSheet) {
    pseudoSheet = document.createElement('style');
    document.head.appendChild(pseudoSheet);
  }
  const cls = 'scp' + (pseudoN++).toString(36);
  const el = pseudo === 'before' || pseudo === 'after';
  const sel = el ? '.' + cls + '::' + pseudo : '.' + cls + ':' + pseudo;
  try {
    pseudoSheet.sheet.insertRule(sel + '{' + (el ? css : importantify(css)) + '}', pseudoSheet.sheet.cssRules.length);
  } catch (e) {
    console.warn('pseudo rule skipped', sel, e);
  }
  pseudoCache.set(k, cls);
  return cls;
}

/* ------------------------------------------------------------------ <helmet> */
const ATOMIC_CSS =
  '.fx{display:flex}.col{display:flex;flex-direction:column}.grid{display:grid}.ac{align-items:center}.jc{justify-content:center}.jb{justify-content:space-between}.f1{flex:1}.noshrink{flex-shrink:0}.wrap{flex-wrap:wrap}.fw5{font-weight:500}.fw6{font-weight:600}.fw7{font-weight:700}.fw8{font-weight:800}.fs11{font-size:11px}.fs12{font-size:12px}.fs13{font-size:13px}.fs14{font-size:14px}.fs15{font-size:15px}.fs16{font-size:16px}.fs20{font-size:20px}.fs22{font-size:22px}.upper{text-transform:uppercase}.tc{text-align:center}.nowrap{white-space:nowrap}.gap8{gap:8px}.gap10{gap:10px}.gap12{gap:12px}.gap16{gap:16px}.gap24{gap:24px}.m0{margin:0}.mt8{margin-top:8px}.mt12{margin-top:12px}.mt16{margin-top:16px}.mb8{margin-bottom:8px}.mb12{margin-bottom:12px}.mb16{margin-bottom:16px}.posrel{position:relative}.posabs{position:absolute}.round{border-radius:50%}.ohide{overflow:hidden}.bbox{box-sizing:border-box}.pointer{cursor:pointer}.w100{width:100%}.b0{border:none}';
const mounted = new Set();
const live = new Map();
/** Applies a screen's page-level head tags once (scripts, meta) or keeps them in sync (styles). */
export function $helmet(host, items) {
  const name = (host && host.__name) || '';
  for (const it of items) {
    if (it.tag === 'ATOMICS') {
      if (mounted.has('__atomics')) continue;
      mounted.add('__atomics');
      const el = document.createElement('style');
      el.textContent = ATOMIC_CSS;
      document.head.appendChild(el);
    } else if (it.tag === 'SCRIPT') {
      const key = 'SCRIPT|' + (it.attrs.src || it.text);
      if (mounted.has(key)) continue;
      mounted.add(key);
      const el = document.createElement('script');
      for (const [a, v] of Object.entries(it.attrs)) el.setAttribute(a, v);
      if (it.text) el.textContent = it.text;
      document.head.appendChild(el);
    } else if (it.tag === 'META' || it.tag === 'LINK') {
      const key = it.tag + '|' + (it.attrs.href || it.attrs.src || it.outer);
      if (mounted.has(key)) continue;
      mounted.add(key);
      const el = document.createElement(it.tag.toLowerCase());
      for (const [a, v] of Object.entries(it.attrs)) el.setAttribute(a, v);
      document.head.appendChild(el);
    } else {
      const key = name + '|' + it.i;
      let el = live.get(key);
      if (!el || el.tagName !== it.tag) {
        if (el) el.remove();
        el = document.createElement(it.tag.toLowerCase());
        live.set(key, el);
        document.head.appendChild(el);
      }
      for (const [a, v] of Object.entries(it.attrs)) if (el.getAttribute(a) !== v) el.setAttribute(a, v);
      if (el.textContent !== it.text) el.textContent = it.text;
    }
  }
  return null;
}
