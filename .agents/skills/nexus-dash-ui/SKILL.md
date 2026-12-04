---
name: nexus-dash-ui
description: >-
  Canonical UI/UX, responsive layout, and multi-framework implementation guide for Nexus Dash.
  Use this skill whenever the user asks to build, scaffold, convert, or customize an admin panel,
  dashboard, CRM, ERP, SaaS console, CRUD table, authentication flow, or backend admin UI using
  Nexus Dash (or references the nexus-dash GitHub repository) in pure HTML5, Laravel (Blade),
  CodeIgniter 3/4, Core PHP, Django/Flask, Express/EJS, or React/Next.js. Ensures identical
  typography, dark/light theme support, crisp borders, zero horizontal overflow across mobile
  (360px), tablet (768px), laptop (1366px), and desktop (1440px+), and exact component fidelity.
---

# Nexus Dash UI — Universal Admin Design & Framework Skill

Use this skill to reproduce the **exact Nexus Dash UI/UX** in any web project or framework without layout drift, horizontal clipping, or mismatched styling.

## Core Architecture Rules (Never Violate)

1. **Preserve the Exact Design Assets, Pinned CDNs & Fonts**
   - Always load `css/styles.css` unchanged as the primary stylesheet (or copy it intact into `public/nexus/css/styles.css`, `assets/css/styles.css`, etc.) with `<link rel="preload" as="style" href="css/styles.css">`.
   - Always include 48px-multiple square favicons (`48x48`, `96x96`, `144x144`, `192x192`), brand-first `<title>{PageName} - {BrandName} | {domain.ext}</title>`, sandboxed theme initializer, and Google Fonts (`Inter` + `Plus Jakarta Sans`) in `<head>`:
     ```html
     <title>Dashboard - Nexus Dash | nexusdash.in</title>
     <link rel="icon" type="image/svg+xml" sizes="48x48" href="assets/images/favicon-48.svg">
     <link rel="icon" type="image/svg+xml" sizes="96x96" href="assets/images/favicon-96.svg">
     <link rel="icon" type="image/svg+xml" sizes="144x144" href="assets/images/favicon-144.svg">
     <link rel="icon" type="image/svg+xml" sizes="192x192" href="assets/images/favicon-192.svg">
     <script>try { document.documentElement.setAttribute("data-theme", localStorage.getItem("nexus_theme") || "light"); } catch (e) {}</script>
     <link rel="preconnect" href="https://fonts.googleapis.com">
     <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
     <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
     <link rel="preload" as="style" href="css/styles.css">
     <link rel="stylesheet" href="css/styles.css">
     ```
   - **NEVER use unpinned `@latest` CDN URLs** (such as `unpkg.com/@latest`). Always pin verified `cdnjs.cloudflare.com` URLs (`lucide/1.86.0`, `Chart.js/4.4.1`, `quill/2.0.2`).
   - **NEVER inject Bootstrap CSS or unprefixed Tailwind CSS base resets** alongside `css/styles.css` — external CSS resets conflict with `.sidebar`, `.card-panel`, `.data-table`, `.form-input`, and `.modal-overlay`.

2. **Enforce the Exact App Shell Structure**
   Every authenticated page MUST keep this exact outer hierarchy:
   ```html
   <div class="app-container">
       <div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>
       <aside class="sidebar" id="app-sidebar" aria-label="Primary Navigation">...</aside>
       <div class="main-wrapper">
           <header class="topbar">...</header>
           <main class="content-container">
               <!-- Page sections here -->
           </main>
           <footer class="app-footer">...</footer>
       </div>
   </div>
   ```
   Standalone auth/error pages (`login`, `register`, `forgot-password`, `404`, `410`) MUST use `<body class="auth-layout">` with `<div class="auth-card">`.
   Complex multi-field creators (such as Products & Blog Posts) MUST use dedicated full-page studios (`.full-editor-grid` + `.editor-sidebar-sticky`) instead of cramped modals so SEO meta, schema, media, and rich text fields never clip offscreen.

3. **Mobile-First Zero-Overflow Containment & Consistent Card Grids**
   - `css/styles.css` is strictly **mobile-first** (`320px+` base -> `341px` -> `480px` -> `640px` -> `768px` -> `1024px` -> `1200px` -> `1440px`).
   - All **6 dashboard KPI cards** remain in **1 single horizontal row at `>= 1200px`** (covering `1366×768` laptops and `1440px+` desktops), stacking `3×2` (`768px–1199px`) and `2×3` (`341px–767px`). Use `.kpi-grid-4` for 4-card strips and `.kpi-grid-3` for 3-card strips.
   - Always use `.entity-grid` -> `.entity-card` (with `.entity-card-icon.tone-*`, `.entity-meta-grid`, and `.entity-card-footer`) for non-table resource views (campaigns, automations, integrations, templates, products) paired with `.action-btn-group` (`.action-view`, `.action-edit`, `.action-delete`).
   - Always balance wide forms with `.profile-grid` or `.settings-grid-2` (`1fr` mobile -> `2 cols` `>= 1024px`) so pages never show giant empty side voids. Never nest `.notification-item` cards inside an extra outer bordered `.card-panel` box — use `.notification-grid`.
   - Wrap every `<table class="data-table">` inside `<div class="table-responsive-wrapper">` inside `<section class="card-panel">`. Add `data-label="..."` on every `<td>` so mobile screens (`< 768px`) automatically convert rows into zero-overflow key-value cards, and add `.cell-nowrap` to ID, date, price, status, and action columns on `>= 768px` desktop so identifiers (`POST-01`, `02 Nov 2026`) never wrap awkwardly.
   - Use `.form-grid-2` for two-column form fields inside modals/pages (never inline `grid-template-columns: 1fr 1fr`, which squishes inputs on 360px phones).
   - Never add inline fixed widths (`min-width: 800px`, `width: 600px`) on cards, charts, or wrappers. All grids in `styles.css` rely on `minmax(0, ...)` and `min-width: 0` containment.
   - Default currency is **INR (`₹`)** via `formatCurrency()` (`SiteConfig.currency = "INR"` / `en-IN` grouping) with multi-currency configurability in Payment Gateways (`payments.html`).

4. **Mandatory SEO, AI Search (GEO), Core Web Vitals & Security Architecture**
   - **GEO & LLM Readiness:** Inject dynamic JSON-LD `@graph` (`Organization`, `WebSite`, `WebPage`, `Product`, `BlogPosting`) via `injectDynamicKnowledgeGraph()` (`js/app.js`), maintain `/llms.txt`, and allow `GPTBot`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended` in `/robots.txt`.
   - **Core Web Vitals (`CLS = 0.000`, `LCP < 1.5s`):** Pre-render above-the-fold KPI cards synchronously, keep `[data-lucide]` pre-sized in `css/styles.css` (`16px×16px` / `18px×18px`) so icon hydration causes `0px` shift, declare explicit `.chart-wrapper`/`.donut-wrapper` heights, omit `-webkit-font-smoothing: antialiased` on `body` (crisp Windows legibility), animate only `transform: translate3d` + `opacity`, and declare `contain: layout paint; will-change: transform;` on `.toast-container` and `.auth-theme-toggle`.
   - **Security & Gone URLs:** Guard every `localStorage` / `navigator.serviceWorker` call in `try { ... } catch (e) {}`, enforce single canonical domain 301 redirect and `Options -Indexes` (`.htaccess.example` / `nginx.conf.example`), block `.env`/`.git`/`config/`, and return HTTP `410 Gone` (`410.html`) for permanently retired URLs.

5. **Consistent Script Stack & Full-CRUD Patterns**
   - Load pinned Lucide CDN (`https://cdnjs.cloudflare.com/ajax/libs/lucide/1.86.0/lucide.min.js`) and initialize with `lucide.createIcons()` after DOM updates. When toggling Dark/Light theme on single-icon `.theme-toggle-btn`, re-inject `<i data-lucide="moon|sun" class="theme-icon">` before calling `lucide.createIcons()`.
   - Load Nexus JS modules in order before closing `</body>`:
     - `js/toast.js` -> `showToast(message, type)` (`success` | `info` | `warning` | `danger`)
     - `js/modals.js` -> `openModal(id)`, `closeModal(id)`, `confirmAction(title, msg, cb)`, `openDetailModal({ title, subtitle, badge, badgeClass, fields, htmlContent })`
     - `js/forms.js` -> `setupFormValidation(selector, onSuccess)`
     - `js/tables.js` -> `new DataTableController(...)` + `setData(newData)` for live CRUD table updates (server-rendered frameworks reuse the same `.table-responsive-wrapper`, `.data-table`, `td[data-label]`, and `.table-pagination-footer` markup)
     - `js/editor.js` -> `initEditor(selector, options)` (for Quill.js `2.0.2` rich text + inline uploaded image embedding)
     - `js/media.js` -> `NexusMedia.optimizeImageFile()`, `NexusMedia.bindDropzone()`, `NexusMedia.renderBarcodeSvg()` (multi-image drag-and-drop upload, canvas compression & offline `4×6` vector AWB barcodes)
     - `js/charts.js` -> `initCharts()`, `initAnalyticsCharts(periodKey)`, `updateAnalyticsPeriod(periodKey)`, `refreshChartsTheme()` (requires pinned Chart.js `4.4.1`)
     - `js/app.js` -> synchronous `initNexusApp()`, theme toggle, `formatCurrency()`, `injectDynamicKnowledgeGraph()`, `localStorage` branding/avatar/logo persistence (`try/catch` guarded), mobile drawer, user dropdown, global topbar search
   - **Important for Backend Frameworks (Laravel, CodeIgniter, PHP, Django):** When rendering sidebar links dynamically from server routes instead of static HTML URLs, omit `js/menu.js` (or keep `renderSidebarNavigation` disabled) and render `.sidebar-group` -> `.sidebar-menu-list` -> `.sidebar-link` directly in your server layout partial with `.active` applied to the matching route!
   - **Edit-In-Place Rule:** Never let an Edit flow reuse Create submit logic without tracking an `editingId` state (or `?id=` query param in `product-editor.html` / `post-editor.html`) backed by `NexusStore.load/save`!

---

## Reference Documentation (Read Based on Need)

Load only the specific reference file(s) needed for your task:

- **Tokens, Colors, Typography, Dark Mode & Breakpoints:**
  Read [design-system.md](./references/design-system.md)
- **All 32 Screen Component Blueprints (Copy-Paste HTML):**
  Read [components-catalog.md](./references/components-catalog.md)
- **Framework Integration Guides (Laravel Blade, CodeIgniter 3/4, Core PHP, Django/Flask, Express/React):**
  Read [framework-guides.md](./references/framework-guides.md)

---

## Verification Checklist Before Completing Any Page

1. `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, 48px-multiple favicons, brand-first `<title>`, `<link rel="preload" as="style" href="css/styles.css">`, and Google Fonts links are present in `<head>`.
2. All CDN scripts/styles use pinned `cdnjs.cloudflare.com` URLs (zero `@latest` links) and all `localStorage`/browser API calls are wrapped in `try { ... } catch (e) {}`.
3. All tables sit inside `.table-responsive-wrapper` with `td[data-label]` mobile cards + `.cell-nowrap` desktop tokens and `.action-btn-group` (`View`, `Edit`, `Delete`); complex item/blog creation uses `.full-editor-grid` full-page studios.
4. Two-column form fields use `.form-grid-2` (stacks cleanly on `< 640px`), wide settings/profile screens use `.settings-grid-2` / `.profile-grid`, and invoices use `.print-invoice-sheet` / `@media print`.
5. All 6 KPI cards stay on a single row on `>= 1200px` viewports (including `1366×768` laptops) with INR (`₹`) default currency formatting (`en-IN`) and semantic `.tone-*` icon badges.
6. Light & Dark modes both show visible moon/sun theme toggle icons, clean unclipped bell notification red dots (`.btn-badge`), crisp `#cbd5e1` / `#334155` borders, legible text (`>= 12px`), and zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `360×800`, `768×1024`, `1366×768`, and `1440×900`.
