// Compiles Claude Design (dc-runtime) templates into plain React JSX modules.
// Mirrors dc-runtime semantics (encode.ts / compile.ts / expr.ts) so the output renders the same DOM.
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import * as prettier from 'prettier';

const EXT = process.argv[2];       // extracted dir (modules/*)
const OUT = process.argv[3];       // target src dir
const dom = new JSDOM('<!doctype html><html><body></body></html>');
const { document, Node } = dom.window;

// ---------- encode.ts (verbatim semantics) ----------
const CAMEL_ATTR = 'sc-camel-';
const RAW_WRAP = { select: 'sc-raw-select', table: 'sc-raw-table', tbody: 'sc-raw-tbody', thead: 'sc-raw-thead', tfoot: 'sc-raw-tfoot', tr: 'sc-raw-tr', td: 'sc-raw-td', th: 'sc-raw-th', caption: 'sc-raw-caption' };
const RAW_UNWRAP = Object.fromEntries(Object.entries(RAW_WRAP).map(([k, v]) => [v, k]));
const EVENT_MAP = { onclick: 'onClick', onchange: 'onChange', oninput: 'onInput', onsubmit: 'onSubmit', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onkeypress: 'onKeyPress', onmousedown: 'onMouseDown', onmouseup: 'onMouseUp', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', onfocus: 'onFocus', onblur: 'onBlur', ondoubleclick: 'onDoubleClick', oncontextmenu: 'onContextMenu', onmousemove: 'onMouseMove', onmouseover: 'onMouseOver', onmouseout: 'onMouseOut', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp', onpointermove: 'onPointerMove', onpointerenter: 'onPointerEnter', onpointerleave: 'onPointerLeave', onpointercancel: 'onPointerCancel', onpointerover: 'onPointerOver', onpointerout: 'onPointerOut', ongotpointercapture: 'onGotPointerCapture', onlostpointercapture: 'onLostPointerCapture', ontouchstart: 'onTouchStart', ontouchend: 'onTouchEnd', ontouchmove: 'onTouchMove', ontouchcancel: 'onTouchCancel', ondragstart: 'onDragStart', ondragend: 'onDragEnd', ondragenter: 'onDragEnter', ondragleave: 'onDragLeave', ondragover: 'onDragOver', onanimationstart: 'onAnimationStart', onanimationend: 'onAnimationEnd', onanimationiteration: 'onAnimationIteration', ontransitionend: 'onTransitionEnd' };
const ATTRS = `(?:[^>"']|"[^"]*"|'[^']*')*`;
const IMPORT_SELF_CLOSE_RE = new RegExp('<(x-import|dc-import)(' + ATTRS + ')/>', 'gi');
const CAMEL_ATTR_RE = /(\s)([a-z]+[A-Z][A-Za-z0-9]*)(\s*=)/g;
function encodeCase(html) {
  html = html.replace(IMPORT_SELF_CLOSE_RE, (_, t, a) => '<' + t + a + '></' + t + '>');
  html = html.replace(/<helmet(\s|>)/gi, '<sc-helmet$1');
  html = html.replace(/<\/helmet\s*>/gi, '</sc-helmet>');
  html = html.replace(CAMEL_ATTR_RE, (_, sp, name, eq) => sp + CAMEL_ATTR + name.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()) + eq);
  for (const [real, alias] of Object.entries(RAW_WRAP)) html = html.replace(new RegExp('(</?)' + real + '(?=[\\s>])', 'gi'), '$1' + alias);
  return html;
}
const kebabToCamel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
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

// ---------- expr.ts -> JS source ----------
const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*/;
const NUMBER_RE = /^-?\d+(\.\d+)?$/;
function parensWrapWhole(e) { let d = 0; for (let i = 0; i < e.length - 1; i++) { if (e[i] === '(') d++; else if (e[i] === ')') { d--; if (d === 0) return false; } } return true; }
function findTopLevelEquality(e) {
  let d = 0;
  for (let i = 0; i < e.length; i++) {
    const c = e[i];
    if (c === '[' || c === '(') d++;
    else if (c === ']' || c === ')') d--;
    else if (d === 0 && (c === '=' || c === '!') && e[i + 1] === '=') {
      if (i > 0 && (e[i - 1] === '=' || e[i - 1] === '!')) continue;
      if (!e.slice(0, i).trim()) continue;
      const op = e[i + 2] === '=' ? c + '==' : c + '=';
      return { index: i, op };
    }
  }
  return null;
}
function expr(src) {
  const e = String(src).trim();
  if (!e) return 'undefined';
  if (e[0] === '(' && e[e.length - 1] === ')' && parensWrapWhole(e)) return expr(e.slice(1, -1));
  const eq = findTopLevelEquality(e);
  if (eq) return '(' + expr(e.slice(0, eq.index)) + ' ' + eq.op + ' ' + expr(e.slice(eq.index + eq.op.length)) + ')';
  if (e[0] === '!') return '!' + wrapP(expr(e.slice(1)));
  if (e === 'true' || e === 'false' || e === 'null' || e === 'undefined') return e;
  if (NUMBER_RE.test(e)) return String(Number(e));
  if (e.length >= 2 && (e[0] === '"' || e[0] === "'") && e[e.length - 1] === e[0]) return JSON.stringify(e.slice(1, -1));
  return pathExpr(e);
}
const wrapP = (s) => (/^[\w$.?\[\]"]+$/.test(s) && !s.includes(' ') ? s : '(' + s + ')');
function pathExpr(e) {
  const head = e.match(IDENT_RE);
  if (!head) return 'undefined';
  let out = 'v.' + head[0];
  let i = head[0].length;
  while (i < e.length) {
    if (e[i] === '.') {
      const m = e.slice(i + 1).match(IDENT_RE) || e.slice(i + 1).match(/^\d+/);
      if (!m) return 'undefined';
      out += /^\d/.test(m[0]) ? '?.[' + m[0] + ']' : '?.' + m[0];
      i += 1 + m[0].length;
    } else if (e[i] === '[') {
      let d = 1, j = i + 1;
      while (j < e.length && d > 0) { if (e[j] === '[') d++; else if (e[j] === ']') { d--; if (d === 0) break; } j++; }
      if (d !== 0) return 'undefined';
      out += '?.[' + expr(e.slice(i + 1, j)) + ']';
      i = j + 1;
    } else return 'undefined';
  }
  return out;
}
// compileAttr -> {kind, code}
function attr(raw) {
  const whole = raw.match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
  if (whole) return { dyn: true, code: expr(whole[1]) };
  if (raw.includes('{{')) {
    const parts = raw.split(/\{\{([\s\S]+?)\}\}/g);
    const code = '`' + parts.map((s, i) => (i & 1 ? '${' + expr(s) + ' ?? ""}' : s.replace(/[\\`]/g, (c) => '\\' + c).replace(/\$\{/g, '\\${'))).join('') + '`';
    return { dyn: true, code };
  }
  return { dyn: false, value: raw };
}

// ---------- emitter ----------
class Ctx {
  constructor(name) { this.name = name; this.pseudo = []; this.pseudoMap = new Map(); this.heads = []; this.dcImports = new Set(); this.usesDS = false; this.helpers = new Set(); }
  pseudoVar(p, css) { const k = p + '|' + css; if (!this.pseudoMap.has(k)) { const n = 'P' + this.pseudo.length; this.pseudo.push([n, p, css]); this.pseudoMap.set(k, n); } return this.pseudoMap.get(k); }
  h(n) { this.helpers.add(n); return n; }
}
const JSX_NAME = /^[A-Za-z_$][\w$-]*$/;
const lit = (s) => JSON.stringify(s);
function attrJSX(name, valCode, staticStr) {
  if (!JSX_NAME.test(name)) return `{...{${lit(name)}: ${staticStr != null ? lit(staticStr) : valCode}}}`;
  if (staticStr != null) return /^[^"&\\\n\r{}<>]*$/.test(staticStr) ? `${name}="${staticStr}"` : `${name}={${lit(staticStr)}}`;
  return `${name}={${valCode}}`;
}
function objLit(o) { return '{' + Object.entries(o).map(([k, v]) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : lit(k)) + ': ' + lit(v)).join(', ') + '}'; }
function compName(n) { return n.split(/[^A-Za-z0-9]+/).filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1)).join(''); }

function children(node, cx, keyed) {
  const out = [];
  let j = 0;
  for (const c of node.childNodes) { const r = walk(c, cx, keyed ? j : null); if (r != null) { out.push(r); j++; } }
  return out;
}
function walk(node, cx, key) {
  if (node.nodeType === Node.TEXT_NODE) return text(node, cx, key);
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const tag = node.tagName.toLowerCase();
  if (tag === 'sc-for') return scFor(node, cx, key);
  if (tag === 'sc-if') return scIf(node, cx, key);
  if (tag === 'x-import') return xImport(node, cx, key);
  if (tag === 'sc-helmet') return helmet(node, cx);
  if (tag === 'dc-import') return dcImport(node, cx, key);
  return element(node, cx, key);
}
const kAttr = (key) => (key == null ? '' : ` key={${key}}`);
const frag = (inner, key) => (key == null ? `<>${inner}</>` : `<Fragment key={${key}}>${inner}</Fragment>`);
function preservesWs(node) {
  for (let p = node.parentNode; p && p.nodeType === Node.ELEMENT_NODE; p = p.parentNode) {
    const t = p.localName;
    if (t === 'pre' || t === 'textarea' || /white-space\s*:\s*(pre|break-spaces)/.test(p.getAttribute('style') || '')) return true;
  }
  return false;
}
function text(node, cx, key) {
  const t = node.nodeValue ?? '';
  if (!t.includes('{{')) {
    if (!t.trim() && !t.includes(' ')) return null;
    // Indentation-only whitespace renders as a single space unless an ancestor preserves whitespace.
    if (!t.trim() && /\n/.test(t) && !preservesWs(node)) return `{' '}`;
    return `{${lit(t)}}`;
  }
  const parts = t.split(/\{\{([\s\S]+?)\}\}/g);
  const inner = parts.map((p, i) => (i & 1 ? `{${cx.h('$t')}(${expr(p)})}` : p ? `{${lit(p)}}` : '')).join('');
  return parts.length === 3 && !parts[0] && !parts[2] && key == null ? inner : frag(inner, key);
}
function scFor(el, cx, key) {
  const a = attr(el.getAttribute('list') || '');
  const list = a.dyn ? a.code : lit(a.value);
  const as = el.getAttribute('as') || 'item';
  const kids = children(el, cx).join('');
  return wrapKey(`{${cx.h('$for')}(v, ${list}, ${lit(as)}, (v) => (<>${kids}</>))}`, key);
}
function scIf(el, cx, key) {
  const a = attr(el.getAttribute('value') || '');
  const cond = a.dyn ? a.code : lit(a.value);
  const kids = children(el, cx).join('');
  return wrapKey(`{${cond} ? <>${kids}</> : null}`, key);
}
const wrapKey = (jsxExpr, key) => (key == null ? jsxExpr : `<Fragment key={${key}}>${jsxExpr}</Fragment>`);

function collectProps(el, kind, cx) {
  const props = []; const pseudos = []; let style = null;
  for (const { name, value } of [...el.attributes]) {
    if (name === 'sc-name' || name === 'data-dc-tpl') continue;
    let key = name;
    if (key.startsWith(CAMEL_ATTR)) key = kebabToCamel(key.slice(CAMEL_ATTR.length));
    if (key === 'hint-size') continue;
    if (key.startsWith('style-')) { pseudos.push(cx.pseudoVar(key.slice(6), value)); continue; }
    if (kind !== 'dom') {
      if (key.includes('-') && !(kind === 'x-import' && (key.startsWith('aria-') || key.startsWith('data-')))) key = kebabToCamel(key);
    } else {
      if (key === 'class') key = 'className';
      else if (key === 'for') key = 'htmlFor';
      else if (key.startsWith('on')) key = EVENT_MAP[key] || 'on' + key[2].toUpperCase() + key.slice(3);
    }
    props.push([key, attr(value)]);
  }
  return { props, pseudos };
}
function propsJSX(props, cx, { dom } = {}) {
  const out = [];
  for (const [k, a] of props) {
    if (k === 'dcProps') { out.push(a.dyn ? `{...(${a.code} && typeof ${a.code} === 'object' ? ${a.code} : {})}` : ''); continue; }
    if (dom && k === 'style') {
      if (!a.dyn) out.push(`style={${objLit(cssToObj(a.value))}}`);
      else out.push(`style={${cx.h('$css')}(${a.code})}`);
      continue;
    }
    if (dom && (k === 'value' || k === 'checked') && a.dyn) { out.push(`${k}={${cx.h(k === 'value' ? '$val' : '$chk')}(${a.code})}`); continue; }
    out.push(a.dyn ? attrJSX(k, a.code) : attrJSX(k, null, a.value));
  }
  return out;
}
function element(el, cx, key) {
  const realTag = RAW_UNWRAP[el.localName] || el.localName;
  const { props, pseudos } = collectProps(el, 'dom', cx);
  let attrs;
  if (pseudos.length) {
    const ci = props.findIndex(([k]) => k === 'className');
    let clsCode = 'undefined';
    if (ci >= 0) { const a = props[ci][1]; clsCode = a.dyn ? a.code : lit(a.value); props.splice(ci, 1); }
    attrs = propsJSX(props, cx, { dom: true });
    attrs.push(`className={${cx.h('$cx')}(${[clsCode, ...pseudos].join(', ')})}`);
  } else attrs = propsJSX(props, cx, { dom: true });
  const kids = children(el, cx).join('');
  const open = `<${realTag}${kAttr(key)}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return kids ? `${open}>${kids}</${realTag}>` : `${open} />`;
}
function hostStyleProp(el, cx) {
  const raw = el.getAttribute('style');
  if (raw == null) return null;
  el.removeAttribute('style');
  const a = attr(raw);
  return `${cx.h('$hostStyle')}(${a.dyn ? a.code : lit(a.value)})`;
}
function importKids(el, cx) {
  const hasContent = el.children.length > 0 || !!(el.textContent || '').trim();
  if (!hasContent) return '';
  const ks = children(el, cx, true);
  return ks.length ? `{[${ks.map((k) => (k.startsWith('{') && k.endsWith('}') ? k.slice(1, -1) : k)).join(', ')}]}` : '';
}
function globalRef(name, cx) {
  const m = name.match(/^ShadcnUiDesignSystem_380871\.([A-Za-z_$][\w$]*)$/);
  if (m) { cx.usesDS = true; return 'DS.' + m[1]; }
  return `${cx.h('$g')}(${lit(name)})`;
}
function xImport(el, cx, key) {
  const g = attr(el.getAttribute('component-from-global-scope') || '');
  const ex = attr(el.getAttribute('component') || el.getAttribute('name') || '');
  let comp;
  if (g.dyn) comp = `${cx.h('$g')}(${g.code})`;
  else if (g.value) comp = globalRef(g.value, cx);
  else if (ex.dyn) comp = `${cx.h('$g')}(${ex.code})`;
  else comp = `${cx.h('$g')}(${lit(ex.value)})`;
  const hs = hostStyleProp(el, cx);
  const { props } = collectProps(el, 'x-import', cx);
  const attrs = propsJSX(props.filter(([k]) => k !== 'component' && k !== 'componentFromGlobalScope' && k !== 'from'), cx);
  const kids = importKids(el, cx);
  cx.h('Ext');
  const open = `<Ext${kAttr(key)} $c={${comp}}${hs ? ` $hs={${hs}}` : ''}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return kids ? `${open}>${kids}</Ext>` : `${open} />`;
}
function dcImport(el, cx, key) {
  const name = el.getAttribute('name') || el.getAttribute('component') || '';
  el.removeAttribute('name'); el.removeAttribute('component');
  cx.dcImports.add(name);
  const hs = hostStyleProp(el, cx);
  const { props } = collectProps(el, 'dc-import', cx);
  const attrs = propsJSX(props, cx);
  if (hs) attrs.unshift(`__hostStyle={${hs}}`);
  const kids = importKids(el, cx);
  const C = compName(name);
  const open = `<${C}${kAttr(key)}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return kids ? `${open}>${kids}</${C}>` : `${open} />`;
}
function helmet(node, cx) {
  const items = [];
  [...node.children].forEach((child, i) => {
    const attrs = Object.fromEntries([...child.attributes].map((a) => [a.name, a.value]));
    items.push({ tag: child.tagName, attrs, text: child.textContent || '', i, outer: child.tagName === 'META' || child.tagName === 'LINK' ? child.outerHTML : null });
  });
  if (node.hasAttribute('data-dc-atomics')) items.unshift({ tag: 'ATOMICS' });
  cx.heads.push(items);
  const n = cx.heads.length - 1;
  return `{${cx.h('$helmet')}(host, HEAD${n ? n : ''})}`;
}

// ---------- module generation ----------
async function fmt(code, parser = 'babel') {
  try { return await prettier.format(code, { parser, printWidth: 120, singleQuote: true }); }
  catch (e) { console.warn('prettier failed', e.message.slice(0, 200)); return code; }
}
function rewriteUrls(s) { return s.replaceAll('https://unpkg.com/@phosphor-icons/core@2.1.1/assets/regular/', './icons/phosphor/'); }

const mods = fs.readdirSync(path.join(EXT, 'modules'));
for (const name of mods) {
  const dir = path.join(EXT, 'modules', name);
  const tplSrc = rewriteUrls(fs.readFileSync(path.join(dir, 'template.html'), 'utf8'));
  const logicSrc = rewriteUrls(fs.readFileSync(path.join(dir, 'logic.js'), 'utf8'));
  const tpl = document.createElement('template');
  tpl.innerHTML = encodeCase(tplSrc);
  const cx = new Ctx(name);
  const body = children(tpl.content, cx).join('');
  const od = path.join(OUT, 'modules', name);
  fs.mkdirSync(od, { recursive: true });
  // head assets -> separate files
  const headDecls = []; const headImports = [];
  cx.heads.forEach((items, n) => {
    const arr = items.map((it, k) => {
      if (it.tag === 'ATOMICS') return `{ tag: 'ATOMICS' }`;
      let textRef = lit(it.text);
      if (it.text.length > 200 && (it.tag === 'STYLE' || it.tag === 'SCRIPT')) {
        const ext = it.tag === 'STYLE' ? 'css' : 'js';
        const fn = `head${n ? n + '-' : '-'}${k}.${ext}`;
        fs.writeFileSync(path.join(od, fn), it.text);
        const v = `head${n ? n + '_' : ''}${k}`;
        headImports.push(`import ${v} from './${fn}?raw';`);
        textRef = v;
      }
      return `{ tag: ${lit(it.tag)}, i: ${it.i}, attrs: ${JSON.stringify(it.attrs)}, text: ${textRef}${it.outer ? ', outer: ' + lit(it.outer) : ''} }`;
    });
    headDecls.push(`const HEAD${n ? n : ''} = [\n  ${arr.join(',\n  ')},\n];`);
  });
  const helpers = [...cx.helpers].sort();
  const imports = [
    `import React, { Fragment } from 'react';`,
    helpers.length || cx.pseudo.length ? `import { ${[...helpers, ...(cx.pseudo.length ? ['$pseudo'] : [])].join(', ')} } from '../../runtime/dc.jsx';` : '',
    cx.usesDS ? `import { DS } from '../../runtime/globals.js';` : '',
    ...[...cx.dcImports].map((d) => `import ${compName(d)} from '../${d}/index.js';`),
    ...headImports,
  ].filter(Boolean);
  const pseudoDecls = cx.pseudo.map(([n, p, css]) => `const ${n} = $pseudo(${lit(p)}, ${lit(css)});`);
  const view = `// Generated from ${name}.dc.html (template). Rendered against the values returned by logic.js#renderVals().
${imports.join('\n')}

${headDecls.join('\n')}
${pseudoDecls.join('\n')}

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [${cx.heads.map((_, n) => 'HEAD' + (n ? n : '')).join(', ')}];

export default function ${compName(name)}View(v, host) {
  return (<>${body}</>);
}
`;
  fs.writeFileSync(path.join(od, 'view.jsx'), await fmt(view));
  const logic = `// Logic for ${name}: state, lifecycle and renderVals() (values the view renders against).
// The body is kept in a function scope (like the original runtime evaluated it), so helper
// declarations stay private to this screen.
import React from 'react';
import { DCLogic } from '../../runtime/dc.jsx';

export default (function (DCLogic, StreamableLogic, React) {
${logicSrc.trim()}

return Component;
})(DCLogic, DCLogic, React);
`;
  fs.writeFileSync(path.join(od, 'logic.js'), logic);
  let defaults = '';
  const pj = path.join(dir, 'props.json');
  if (fs.existsSync(pj)) {
    const meta = JSON.parse(fs.readFileSync(pj, 'utf8'));
    const d = {}; for (const k in meta) if (k[0] !== '$' && meta[k] && meta[k].default !== undefined) d[k] = meta[k].default;
    defaults = `\n/** Default props declared by the design (data-props). */\nexport const defaultProps = ${JSON.stringify(d, null, 2)};\n`;
  }
  fs.writeFileSync(path.join(od, 'index.js'), `import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const ${compName(name)} = defineDC(${lit(name)}, Logic, view, HEADS);
export default ${compName(name)};
${defaults}`);
  console.log('compiled', name, 'helpers:', helpers.join(','), 'dc:', [...cx.dcImports].join(','));
}
