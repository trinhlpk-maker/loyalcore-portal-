import React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import './styles/runtime.css';
import './styles/tailwind.css';
import './styles/design-system.css';
import './styles/shadcn-bridge.css';
// Registers the shadcn/ui-based design system (also on window for the vendored shell scripts).
import './components/design-system';

// Vendored browser scripts from the prototype (app shell, sample data, i18n, UI kits).
// They are plain (non-module) scripts that expect window.React, so they are loaded in order as classic scripts.
import descTooltip from './vendor/desc-tooltip.js?url';
import a11yKit from './vendor/a11y-kit.js?url';
import tableToolbar from './vendor/table-toolbar.js?url';
import toastKit from './vendor/toast-kit.js?url';
import drawerSpacing from './vendor/drawer-spacing.js?url';
import titleScale from './vendor/title-scale.js?url';
import tagScale from './vendor/tag-scale.js?url';
import merchantCatalog from './vendor/merchant-catalog.js?url';
import ubV2Shell from './vendor/ub-v2-shell.js?url';
import i18nVi from './vendor/i18n-vi.js?url';
import protoData from './vendor/proto-data.js?url';
import ubShell from './vendor/ub-shell.js?url';
import dsThuTaoTenant from './vendor/ds-thu-tao-tenant.js?url';
import ubV3ShellGlass from './vendor/ub-v3-shell-glass.js?url';

const VENDOR = [descTooltip, a11yKit, tableToolbar, toastKit, drawerSpacing, titleScale, tagScale,
  merchantCatalog, ubV2Shell, i18nVi, protoData, ubShell, dsThuTaoTenant, ubV3ShellGlass];

window.React = React;
window.ReactDOM = { ...ReactDOM, ...ReactDOMClient };
window.__dcContentKeyed = true;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('failed to load ' + src));
    document.head.appendChild(s);
  });
}

// Links to pages that are not part of this prototype stay inside the app (same as the standalone export).
function installLinkGuard() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const m = (a.getAttribute('href') || '').match(/^(?:\.\/)?([a-z0-9-]+)\.dc\.html(\?[^#]*)?/);
    if (!m) return;
    e.preventDefault();
    if (m[1] === 'sprint-3') return;
    alert('Sprint 3: "' + m[1] + (m[2] || '') + '" nằm ở bản prototype đầy đủ.');
  }, true);
}

async function boot() {
  for (const src of VENDOR) await loadScript(src);
  installLinkGuard();
  const { default: App } = await import('./App.jsx');
  ReactDOMClient.createRoot(document.getElementById('dc-root')).render(<App />);
}
boot().catch((e) => console.error('[sprint-3] boot failed', e));
