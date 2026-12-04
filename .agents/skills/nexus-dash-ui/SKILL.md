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

1. **Preserve the Exact Design Assets & Fonts**
   - Always load `css/styles.css` unchanged as the primary stylesheet (or copy it intact into `public/nexus/css/styles.css`, `assets/css/styles.css`, etc.).
   - Always include the early dark-mode initializer + Google Fonts (`Inter` + `Plus Jakarta Sans`) in `<head>`:
     ```html
     <script>document.documentElement.setAttribute("data-theme", localStorage.getItem("nexus_theme") || "light");</script>
     <link rel="preconnect" href="https://fonts.googleapis.com">
     <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
     <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
     <link rel="stylesheet" href="css/styles.css">
     ```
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
   Standalone auth/error pages (`login`, `register`, `forgot-password`, `404`) MUST use `<body class="auth-layout">` with `<div class="auth-card">`.

3. **Mobile-First Zero-Overflow Containment & Consistent Card Grids**
   - `css/styles.css` is strictly **mobile-first** (`320px+` base -> `341px` -> `480px` -> `640px` -> `768px` -> `1024px` -> `1200px` -> `1440px`).
   - All **6 dashboard KPI cards** remain in **1 single horizontal row at `>= 1200px`** (covering `1366×768` laptops and `1440px+` desktops), stacking `3×2` (`768px–1199px`) and `2×3` (`341px–767px`). Use `.kpi-grid-4` for 4-card strips and `.kpi-grid-3` for 3-card strips.
   - Always use `.entity-grid` -> `.entity-card` (with `.entity-card-icon.tone-*`, `.entity-meta-grid`, and `.entity-card-footer`) for non-table resource views (campaigns, automations, integrations, templates, products) paired with `.action-btn-group` (`.action-view`, `.action-edit`, `.action-delete`).
   - Always balance wide forms with `.profile-grid` or `.settings-grid-2` (`1fr` mobile -> `2 cols` `>= 1024px`) so pages never show giant empty side voids. Never nest `.notification-item` cards inside an extra outer bordered `.card-panel` box — use `.notification-grid`.
   - Wrap every `<table class="data-table">` inside `<div class="table-responsive-wrapper">` inside `<section class="card-panel">`.
   - Use `.form-grid-2` for two-column form fields inside modals/pages (never inline `grid-template-columns: 1fr 1fr`, which squishes inputs on 360px phones).
   - Never add inline fixed widths (`min-width: 800px`, `width: 600px`) on cards, charts, or wrappers. All grids in `styles.css` rely on `minmax(0, ...)` and `min-width: 0` containment.

4. **Consistent Script Stack & Full-CRUD Patterns**
   - Load CDN icons (`https://unpkg.com/lucide@latest`) and initialize with `lucide.createIcons()` after DOM updates.
   - Load Nexus JS modules in order before closing `</body>`:
     - `js/toast.js` -> `showToast(message, type)` (`success` | `info` | `warning` | `danger`)
     - `js/modals.js` -> `openModal(id)`, `closeModal(id)`, `confirmAction(title, msg, cb)`, `openDetailModal({ title, subtitle, badge, badgeClass, fields, htmlContent })`
     - `js/forms.js` -> `setupFormValidation(selector, onSuccess)`
     - `js/tables.js` -> `new DataTableController(...)` + `setData(newData)` for live CRUD table updates (server-rendered frameworks reuse the same `.table-responsive-wrapper`, `.data-table`, and `.table-pagination-footer` markup)
     - `js/editor.js` -> `initEditor(selector, options)` (for Quill.js rich text fields; requires Quill CDN)
     - `js/charts.js` -> `initCharts()`, `initAnalyticsCharts(periodKey)`, `updateAnalyticsPeriod(periodKey)`, `refreshChartsTheme()` (requires Chart.js CDN)
     - `js/app.js` -> theme toggle, `.password-toggle-btn` delegation, `localStorage` branding persistence, mobile drawer, user dropdown, global topbar search
   - **Important for Backend Frameworks (Laravel, CodeIgniter, PHP, Django):** When rendering sidebar links dynamically from server routes instead of static HTML URLs, omit `js/menu.js` (or keep `renderSidebarNavigation` disabled) and render `.sidebar-group` -> `.sidebar-menu-list` -> `.sidebar-link` directly in your server layout partial with `.active` applied to the matching route!
   - **Edit-In-Place Rule:** Never let an Edit modal reuse Create submit logic without tracking an `editingId` state — updating an existing record must mutate in place rather than duplicating rows!

---

## Reference Documentation (Read Based on Need)

Load only the specific reference file(s) needed for your task:

- **Tokens, Colors, Typography, Dark Mode & Breakpoints:**
  Read [design-system.md](./references/design-system.md)
- **All 22 Screen Component Blueprints (Copy-Paste HTML):**
  Read [components-catalog.md](./references/components-catalog.md)
- **Framework Integration Guides (Laravel Blade, CodeIgniter 3/4, Core PHP, Django/Flask, Express/React):**
  Read [framework-guides.md](./references/framework-guides.md)

---

## Verification Checklist Before Completing Any Page

1. `<meta name="viewport" content="width=device-width, initial-scale=1.0">` and Google Fonts links are present in `<head>`.
2. All tables sit inside `.table-responsive-wrapper` with `.action-btn-group` (`View`, `Edit`, `Delete`); all modals use `.modal-overlay` -> `.modal-dialog` -> `.modal-header` / `.modal-body` / `.modal-footer`.
3. Two-column form fields use `.form-grid-2` (stacks cleanly on `< 640px`), and wide settings/profile screens use `.settings-grid-2` / `.profile-grid`.
4. All 6 KPI cards stay on a single row on `>= 1200px` viewports (including `1366×768` laptops) with semantic `.tone-*` icon badges.
5. Light & Dark modes both render crisp `#cbd5e1` / `#334155` borders and legible text (`>= 12px` minimum font size).
6. Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `360×800`, `768×1024`, `1366×768`, and `1440×900`.
