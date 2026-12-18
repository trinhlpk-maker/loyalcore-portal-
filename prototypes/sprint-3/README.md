# Sprint 3 · LoyalCore: React prototype

The Sprint 3 HTML export (`reference/sprint-3-export.html`, 28 MB, a single file) converted into a React + Vite project. It contains the login, the glass shell and the 12 Sprint 3 modules, and uses sample data only. It is not connected to the Next.js portal at the repo root.

## Running it

```bash
cd prototypes/sprint-3
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in dist/, deploys to any sub-path (base './')
```

To log in, use any email on `loyalcore.vn` (LoyalCore Admin), `techcombank.com.vn` (Tenant Admin) or `tcb.com.vn` (Client Admin). Any password works.

## Structure

| Path | Contents |
|---|---|
| `src/modules/<module>/view.jsx` | The screen's JSX (converted from the design template) |
| `src/modules/<module>/logic.js` | State, lifecycle and `renderVals()`: the values the view renders against |
| `src/modules/<module>/index.js` | Combines logic + view into a React component (`defineDC`) |
| `src/modules/<module>/head-*.css` | The screen's page-level CSS |
| `src/components/ui/*` | Design system from **shadcn/ui** (new-york-v4): `input`, `label`, `switch`, `checkbox`, `spinner`, `sonner`, plus UrBox extensions `icon` (Phosphor), `status-badge`, `file-dropzone` |
| `src/components/design-system.ts` | Collects the components into `DS` (used by the views as `DS.Icon`, `DS.Switch`…) |
| `src/runtime/dc.jsx` | Small runtime: logic base class, `.sc-host` wrapper, helpers `$t`, `$for`, `$css`… |
| `src/vendor/*.js` | App shell, sample data, i18n and UI kits. Kept as-is and loaded as classic scripts |
| `public/assets`, `public/icons` | Images and icons extracted from the export (previously base64) |
| `tools/` | Conversion scripts (`extract.py` splits the export, `compile.mjs` turns templates into JSX) |

Modules: `sprint-3` (hub), `login-v3`, `e2e-journey-v3`, `client-management-v3`, `plans-catalog-v3`, `reward-hub-v3`, `rewards-collections-v3`, `budget-accounts-v3`, `integration-hub-v3`, `merchants-v3`, `offer-hub-v3`, `offer-create-v3`, `customer-value-v3`.

## Notes

- `view.jsx` is generated from the template, so each file is long and verbose. To edit a screen, change `view.jsx` / `logic.js` directly. Re-running `tools/` overwrites those edits.
- React 18.3.1 is pinned, the same version as the export, because the vendored shell scripts use `window.React`.

## Design system (shadcn/ui)

- Components are copied from the shadcn/ui source (`apps/v4/registry/new-york-v4/ui`, the same files `npx shadcn add` would install). Config is in `components.json`; the `@/` alias points to `src/`.
- Tailwind v4 (`src/styles/tailwind.css`) loads only theme + utilities, without preflight, so it does not reset the base styles of the existing screens.
- `src/styles/design-system.css` holds the UrBox tokens (`--primary` #842EDA, `--radius`…) and the `[data-slot=…]` styling. It is not in a CSS layer, so it takes precedence over the Tailwind utilities, and the components look exactly as approved.
- Customisations to the shadcn source: `checkbox` uses the Phosphor icon (check / minus for indeterminate); `sonner` follows the `.dark` class instead of `next-themes`.
- `DS` is also published on `window.ShadcnUiDesignSystem_380871` because the vendored shell scripts read the Icon from there.
- To add a component: copy it from shadcn/ui into `src/components/ui/` (or run `npx shadcn add <name>`), then add it to `design-system.ts` if the screens need it.
- Font: Manrope, kept as in the export. It has not been switched to Be Vietnam Pro.
