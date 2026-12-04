# Nexus Dash — Design System & Responsive Specification

Use this specification whenever customizing colors, spacing, typography, charts, or dark mode in Nexus Dash.

---

## 1. CSS Custom Properties (`css/styles.css`)

### Light Theme (`:root`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#f1f5f9` | Main viewport canvas background |
| `--color-surface` | `#ffffff` | Cards, sidebar, topbar, modals, inputs |
| `--color-surface-subtle` | `#f8fafc` | Meta grids, subtle callouts, hover surfaces |
| `--color-surface-hover` | `#f8fafc` | Row & button hover surfaces |
| `--color-border` | `#cbd5e1` | Card borders, dividers, inputs |
| `--color-border-subtle` | `#e2e8f0` | Table row borders, subtle internal rules |
| `--color-text-main` | `#0f172a` | Primary headings, body, values |
| `--color-text-muted` | `#334155` | Subtitles, labels, descriptions |
| `--color-text-subtle` | `#475569` | Captions, timestamps, placeholders (high legibility) |
| `--color-primary` / `-hover` / `-light` / `-text` / `-border` | `#10b981` / `#059669` / `#ecfdf5` / `#065f46` / `#a7f3d0` | Emerald brand accent & `.tone-primary` |
| `--color-info` / `-light` / `-text` / `-border` | `#3b82f6` / `#eff6ff` / `#1d4ed8` / `#bfdbfe` | Info badges, active sessions & `.tone-info` |
| `--color-warning` / `-light` / `-text` / `-border` | `#f59e0b` / `#fffbeb` / `#b45309` / `#fde68a` | Pending, warnings, low stock & `.tone-warning` |
| `--color-danger` / `-light` / `-text` / `-border` | `#ef4444` / `#fef2f2` / `#b91c1c` / `#fecaca` | Errors, delete actions & `.tone-danger` |
| `--color-purple` / `-light` / `-text` / `-border` | `#8b5cf6` / `#f5f3ff` / `#6d28d9` / `#ddd6fe` | Campaigns & tasks & `.tone-purple` |
| `--color-teal` / `-light` / `-text` / `-border` | `#0d9488` / `#f0fdfa` / `#0f766e` / `#99f6e4` | Revenue, templates & `.tone-teal` |

### Dark Theme (`[data-theme="dark"]`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#0b1120` | Deep slate-navy canvas |
| `--color-surface` | `#111827` | Cards, sidebar, topbar, modals |
| `--color-surface-subtle` | `#161f33` | Meta tiles, subtle surface accents |
| `--color-surface-hover` | `#1e293b` | Hover states |
| `--color-border` | `#334155` | Crisp visible card & divider borders |
| `--color-border-subtle` | `#1e293b` | Internal dividers |
| `--color-text-main` | `#f1f5f9` | Primary headings & text |
| `--color-text-muted` | `#cbd5e1` | Secondary labels & descriptions |
| `--color-text-subtle` | `#94a3b8` | Captions & timestamps |

---

## 2. Typography Scale

- **Display Font (`--font-display`)**: `"Plus Jakarta Sans", "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` — used on `h1–h3`, `.brand-title`, `.kpi-value`, `.auth-title`.
- **Body Font (`--font-sans`)**: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` — base `14px`, `font-weight: 450`, `line-height: 1.5`.
- **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums;` on `.kpi-value`, `.kpi-trend-pill`, `.data-table td`, and financial figures.
- **Readability Floor**: Never use font sizes smaller than `12px` for text labels, emails, timestamps, or badges. Do not apply `-webkit-font-smoothing: antialiased` on `html, body`, as it causes thin ClearType rendering on Windows displays.

---

## 3. Mobile-First Progressive Breakpoints (`min-width`)

`css/styles.css` is authored **mobile-first** from `320px` upwards, preventing desktop rules from leaking onto narrow phones and preventing laptops (`1366px`) from regressing KPI cards into awkward extra rows:

| Media Query Tier | Behavior |
| :--- | :--- |
| **Base (`320px–340px`)** | Slide-in drawer `.sidebar`, single-column `.kpi-grid` / `.kpi-grid-4` / `.kpi-grid-3`, `.form-grid-2`, `.entity-grid`, `.kanban-board`, `.profile-grid`, `.settings-grid-2`, `.notification-grid`, `.messages-layout` mobile list-or-thread toggle. |
| **`>= 341px` (Phones e.g. `360px`)** | `.kpi-grid`, `.kpi-grid-4`, `.quick-actions-grid` -> `2` columns (`repeat(2, minmax(0, 1fr))`). |
| **`>= 480px` (Large Phones)** | `.profile-header` switches horizontal, `.detail-list` switches to `2` columns, container padding expands. |
| **`>= 640px` (Phablet / Tablet)** | `.topbar-search` & `.user-info` shown, `.page-header`, `.table-toolbar`, `.table-toolbar .form-select` (`width: auto` inline filter row) & `.app-footer` go horizontal, `.form-grid-2`, `.entity-grid`, `.products-grid`, `.template-pages-grid` -> `2` columns. |
| **`< 768px` Mobile Table Cards** | Tables using `td[data-label]` automatically switch rows into stacked mobile key-value cards via `:has(td[data-label])` with right-aligned `.action-btn-group` — eliminating clipped table columns on `360px` viewports. |
| **`>= 768px` (Tablet)** | `.status-pill` shown, `.kpi-grid` & `.kpi-grid-3` & `.quick-actions-grid` -> `3` columns, `.kanban-board` -> `2` columns, `.cell-nowrap` enforces single-line IDs/dates/INR amounts. |
| **`>= 1024px` (Small Laptop / Desktop)** | Persistent sidebar (`226px`), `.charts-grid` (`1.65fr / 1fr`), `.charts-grid-2x2` (`2×2`), `.kpi-grid-4` (`4` cols), `.entity-grid` / `.products-grid` / `.kanban-board` -> `3` columns, `.profile-grid` / `.settings-grid-2` / `.notification-grid` -> `2` columns, `.full-editor-grid` (`1fr 340px` w/ `.editor-sidebar-sticky`), `.messages-layout` -> side-by-side (`300px / 1fr`). |
| **`>= 1200px` (Laptops `1366×768`)** | `.kpi-grid` -> **ALL `6` KPI cards on ONE single row** (`repeat(6, minmax(0, 1fr))`) with compact typography & trend pills. |
| **`>= 1440px` (Widescreen)** | `--sidebar-width` expands to `240px`, generous card padding & larger KPI display numerals (`1.4rem`). |

### Zero-Overflow & Core Web Vitals Rules
- Every flex or grid container holding tables or `<canvas>` charts MUST maintain `min-width: 0; max-width: 100%;` and grid tracks MUST use `minmax(0, ...)` or `minmax(min(100%, <min>), 1fr)`. Never use bare `1fr` or fixed pixel widths on grid/flex panels.
- **LCP & Zero CLS (`0.000`)**: Keep `.brand-title`/`.brand-subtitle` single-line (`white-space: nowrap; text-overflow: ellipsis`), keep `[data-lucide]` pre-allocated dimensions (`16px`–`20px`) + `.chart-wrapper` (`245px`) / `.donut-wrapper` (`205px`) explicit heights, avoid deferring initial above-the-fold KPI HTML hydration past initial frame, animate only `transform: translate3d(...)` and `opacity`, and set `contain: layout paint; will-change: transform;` on `.toast-container` and `.auth-theme-toggle`.
- **Spacious Media Galleries**: Render product images cleanly with `object-fit: contain` (never cropped), use `.media-dropzone` + `.media-gallery-grid` -> `.media-thumb-card` (`aspect-ratio: 1 / 1`) in main editor columns (`1.7fr`) instead of narrow sidebars.
- **Print Styling**: `@media print` sets `.app-container, .toast-container, .modal-overlay:not(.print-active) { display: none !important; }` and forces `.modal-overlay.print-active` onto clean `#ffffff` paper so `.print-invoice-sheet` (A4 GST Tax Invoice) and `.print-label-sheet` (`4×6` Thermal SVG Barcode Label) print cleanly with zero dashboard cards leaking.

---

## 4. Chart.js & Quill.js Theming

- **Chart.js**: Use `getChartThemeColors()` and `refreshChartsTheme()` in `js/charts.js` so switching Light/Dark theme immediately updates gridlines, axis ticks, legend labels, tooltips, and donut/pie slice borders. Always render charts inside `.chart-wrapper` or `.donut-wrapper` with `responsive: true, maintainAspectRatio: false`.
- **Quill.js**: Full-size rich editors use `.ql-container.ql-snow` (`min-height: 240px`); compact chat/comment composers MUST be wrapped in `.message-reply-container` so height stays `min-height: 84px; max-height: 140px;`.
