# Nexus Dash — Design System & Responsive Specification

Use this specification whenever customizing colors, spacing, typography, charts, or dark mode in Nexus Dash.

---

## 1. CSS Custom Properties (`css/styles.css`)

### Light Theme (`:root`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#f1f5f9` | Main viewport canvas background |
| `--color-surface` | `#ffffff` | Cards, sidebar, topbar, modals, inputs |
| `--color-surface-hover` | `#f8fafc` | Row & button hover surfaces |
| `--color-border` | `#cbd5e1` | Card borders, dividers, inputs |
| `--color-border-subtle` | `#e2e8f0` | Table row borders, subtle internal rules |
| `--color-text-main` | `#0f172a` | Primary headings, body, values |
| `--color-text-muted` | `#334155` | Subtitles, labels, descriptions |
| `--color-text-subtle` | `#64748b` | Captions, timestamps, placeholders |
| `--color-primary` | `#10b981` | Emerald brand accent |
| `--color-primary-hover` | `#059669` | Hover & gradient end stop |
| `--color-primary-light` | `#ecfdf5` | KPI icon tint, active conversation tint |
| `--color-primary-text` | `#065f46` | High-contrast green label text |
| `--color-accent` | `#3b82f6` | Secondary blue visualization accent |
| `--color-success` / `-bg` / `-text` | `#10b981` / `#ecfdf5` / `#065f46` | Completed / active states |
| `--color-warning` / `-bg` / `-text` | `#f59e0b` / `#fffbeb` / `#92400e` | Pending / paused / low stock |
| `--color-danger` / `-bg` / `-text` | `#ef4444` / `#fef2f2` / `#991b1b` | Errors / delete / out of stock |
| `--color-info` / `-bg` / `-text` | `#0284c7` / `#f0f9ff` / `#075985` | Info / category tags |

### Dark Theme (`[data-theme="dark"]`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#090d16` | Deep slate-navy canvas |
| `--color-surface` | `#131c2e` | Cards, sidebar, topbar, modals |
| `--color-surface-hover` | `#1e293b` | Hover states |
| `--color-border` | `#334155` | Crisp visible card & divider borders |
| `--color-border-subtle` | `#1e293b` | Internal dividers |
| `--color-text-main` | `#f8fafc` | Primary headings & text |
| `--color-text-muted` | `#cbd5e1` | Secondary labels & descriptions |
| `--color-text-subtle` | `#94a3b8` | Captions & timestamps |

---

## 2. Typography Scale

- **Display Font (`--font-display`)**: `"Plus Jakarta Sans", "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` — used on `h1–h3`, `.brand-title`, `.kpi-value`, `.auth-title`.
- **Body Font (`--font-sans`)**: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` — base `14px`, `font-weight: 450`, `line-height: 1.5`.
- **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums;` on `.kpi-value`, `.kpi-trend-pill`, `.data-table td`, and financial figures.
- **Readability Floor**: Never use font sizes smaller than `12px` for text labels, emails, timestamps, or badges. Do not apply `-webkit-font-smoothing: antialiased` on `html, body`, as it causes thin ClearType rendering on Windows displays.

---

## 3. Layout & Breakpoints

| Viewport Width | Behavior |
| :--- | :--- |
| **`>= 1400px`** (Desktop) | Sidebar fixed (`232px`), `.kpi-grid` is `6` columns, `.quick-actions-grid` is `6` columns, `.charts-grid` is `1.65fr / 1.35fr`. |
| **`1121px – 1399px`** (Laptop) | `.kpi-grid` switches to `3` columns (2 balanced rows), `.quick-actions-grid` switches to `3` columns, `.charts-grid` stays 2-column. |
| **`1024px – 1120px`** (Compact Laptop) | `.charts-grid` & `.charts-grid-2x2` stack to `1` column (`minmax(0, 1fr)`). |
| **`768px – 1023px`** (Tablet) | Sidebar becomes slide-in drawer (`transform: translateX(-100%)`), `.main-wrapper` spans `100%`, `.messages-layout` & `.kanban-board` stack vertically. |
| **`480px – 767px`** (Phone) | `.kpi-grid` & `.quick-actions-grid` are `2` columns, `.form-grid-2` stacks to `1` column, modals render as bottom sheets, touch controls enforce `42px+` height. |
| **`<= 479px`** (Compact Phone `360px`) | `.topbar-help-btn` hides, `.table-search-box` & `.form-select` stack `100%` width, card padding reduces cleanly to `14px` (`12px` for KPI cards). |
| **`<= 340px`** (Ultra-narrow) | `.kpi-grid` & `.quick-actions-grid` stack to `1` column. |

### Zero-Overflow Rule
Every flex or grid container holding tables or `<canvas>` charts MUST maintain `min-width: 0; max-width: 100%;` and grid tracks MUST use `minmax(0, ...)` or `minmax(min(100%, <min>), 1fr)`. Never use bare `1fr` or fixed pixel widths on grid/flex panels.

---

## 4. Chart.js & Quill.js Theming

- **Chart.js**: Use `getChartThemeColors()` and `refreshChartsTheme()` in `js/charts.js` so switching Light/Dark theme immediately updates gridlines, axis ticks, legend labels, tooltips, and donut/pie slice borders. Always render charts inside `.chart-wrapper` or `.donut-wrapper` with `responsive: true, maintainAspectRatio: false`.
- **Quill.js**: Full-size rich editors use `.ql-container.ql-snow` (`min-height: 240px`); compact chat/comment composers MUST be wrapped in `.message-reply-container` so height stays `min-height: 84px; max-height: 140px;`.
