# Nexus Dash (NexusDash)

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Build%20%2F%20Pure%20Vanilla-blue.svg)](index.html)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%7C%20Tablet%20%7C%20Desktop-purple.svg)](index.html)
[![Dark Mode](https://img.shields.io/badge/Theme-Light%20%26%20Dark%20Mode-slate.svg)](index.html)

A modern, lightweight, enterprise-grade and fully responsive **SaaS, CRM, CMS & Indian E-Commerce Administrative Console** built with **pure HTML5, modern CSS3, and vanilla JavaScript**. 

Nexus Dash provides a robust, production-grade starting point with **32 responsive screens**, **INR (`₹`) default formatting**, **GST Invoices & `4×6` Shipping Labels**, **Indian & International Payment Gateways**, **SEO / AI Search (GEO) / Core Web Vitals tooling**, full client-side CRUD (`NexusStore`), zero build steps, zero npm dependencies, and zero framework lock-in.

---

## 💼 Custom Development & Engineering

**Nexus Dash** is engineered and maintained by **[Online Growth Hub](https://onlinegrowthhub.in/)**.

Need custom enterprise features, bespoke ERP/CRM development, full-stack web applications, or API integrations?
- **Official Website:** [onlinegrowthhub.in](https://onlinegrowthhub.in/)
- **Hire Us on WhatsApp:** [+91 9032666855](https://wa.me/919032666855?text=Hi%20Online%20Growth%20Hub,%20I%20am%20interested%20in%20custom%20software%20and%20web%20development.)
- **Direct Phone:** +91 9032666855

---

## Key Highlights

- **Zero Build Step:** Double-click `index.html` to run immediately in any browser. No Webpack, Vite, npm, or transpilation required.
- **Pure Vanilla Stack:** Semantic HTML5, modern CSS custom properties (variables), and clean vanilla ES6 JavaScript.
- **Prebuilt Complete Screens:** **32 ready-to-use HTML pages** covering SaaS ops, CRM, full-page Product & Blog Studios, Categories, Coupons, GST Invoices & Shipping Labels, Indian & International Gateways, Legal Policies, SEO/GEO/CWV Hub, and HTTP 410 Gone.
- **INR (`₹`) Default & E-Commerce Complete:** All revenue, GST slabs (`0%–28%`), HSN codes, shipping zones, promo thresholds, and invoices default to **Indian Rupees (`₹` / `en-IN` grouping)** via `formatCurrency()`, with instant currency switching in `payments.html`.
- **Full-Page Studios & Mobile-Card Tables:** Dedicated full-page `.full-editor-grid` studios (`product-editor.html`, `post-editor.html`) replace cramped modals, and every `.data-table` automatically converts `td[data-label]` rows into stacked mobile key-value cards below `768px` while enforcing `.cell-nowrap` on desktop.
- **SEO, AI Search (GEO), CWV & Server Hardening Ready:** Dynamic Schema.org `@graph` JSON-LD (`js/app.js`), `/llms.txt`, `/robots.txt` AI crawler permissions (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), brand-first `<title>{PageName} - Nexus Dash | nexusdash.in</title>`, square 48px-multiple favicons (`48/96/144/192`), pinned `cdnjs.cloudflare.com` assets (zero `@latest` links), `try/catch` storage guards, GPU-only motion (`CLS = 0.000`), and `.htaccess.example` / `nginx.conf.example` security + `410.html` configs.
- **Native Dark Mode:** Instant light/dark theme toggle stored safely in `localStorage` with crisp single-icon Lucide swapping and zero layout flicker.
- **Rich Text Editing, Charts & Icons:** Pinned **Quill.js (`2.0.2`)**, **Chart.js (`4.4.1`)**, and **Lucide Icons (`1.86.0`)** via `cdnjs.cloudflare.com`.
- **Interactive Components:** Accessible modals, confirm dialogs, toast notifications, drag-and-drop Kanban pipeline, searchable/sortable/paginated data tables with multi-select checkboxes, and real CSV downloads.
- **Crisp Modern Typography:** Loaded with **Plus Jakarta Sans** (headings & KPI numerals with `tabular-nums`) and **Inter** (UI & tables) plus clean system-UI fallbacks—eliminating thin Windows font rendering.
- **Mobile-First 100% Responsive & Zero Overflow:** Rebuilt with progressive `min-width` breakpoints (`320px+` -> `341px` -> `480px` -> `640px` -> `768px` -> `1024px` -> `1200px` -> `1440px+`): all **6 KPI cards fit cleanly on a single row at `>= 1200px`** (`1366×768` laptops and desktops), with zero horizontal clipping and accessible touch controls.
- **Consistent Rich Cards & Full CRUD Everywhere:** Unified `.entity-card` design with semantic `.tone-*` icon badges, `.entity-meta-grid` tiles, standardized `.action-btn-group` (`View`, `Edit`, `Delete`), `openDetailModal()` inspection dialogs, balanced `.profile-grid`/`.settings-grid-2` 2-column layouts, mobile list/thread messaging toggle, and password visibility toggles on Auth/Settings.
- **AI Agent & Multi-Framework Ready:** Ships with a universal Agent Skill ([`.agents/skills/nexus-dash-ui/SKILL.md`](.agents/skills/nexus-dash-ui/SKILL.md)), [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`GEMINI.md`](GEMINI.md), Cursor rules, and Copilot instructions—plus complete integration blueprints for **Laravel (Blade)**, **CodeIgniter 3/4**, **Core PHP**, **Django/Flask**, and **Express/React**.

---

## Complete Prebuilt Pages (32 Ready Views)

| Category | Page | File | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Overview** | **Dashboard** | [`index.html`](index.html) | 6 KPI tiles on 1 row (`>=1200px`), INR metrics, interactive charts, showcase category filters, CSV export & detail view |
| | **Analytics** | [`analytics.html`](analytics.html) | 4 INR KPI cards, period filter (`Current/Previous Year`, `Quarter`), 4 Chart.js charts & CSV export |
| | **Reports** | [`reports.html`](reports.html) | INR financial summary strip, working month filter, Create/Edit/View/Delete modal & CSV export |
| **Management** | **Users** | [`users.html`](users.html) | Paginated mobile-card table, multi-select checkboxes + Bulk Delete, View/Edit/Delete actions & Add/Edit modal |
| | **Customers** | [`customers.html`](customers.html) | CRM directory with INR lifetime spend, Create/Edit/View/Delete modals & CSV export |
| | **Content & Blog** | [`content.html`](content.html) | Blog publishing ledger synced with Blog Categories, View/Delete & full-page Studio edit links |
| | **Blog & GEO Studio** | [`post-editor.html`](post-editor.html) | Full-page article editor with Quill.js `2.0.2`, Blog Category sync, SERP/GEO char meters & `BlogPosting` JSON-LD |
| | **Messages** | [`messages.html`](messages.html) | Mobile-first list/thread switcher (`< 1024px` back button), New Message modal & Delete Thread |
| **Commerce** | **Orders** | [`orders.html`](orders.html) | INR order ledger (`UPI`, `Razorpay`, `Cashfree`, `COD`), status filters, CRUD modals & CSV export |
| | **Products** | [`products.html`](products.html) | Search, dynamic Category/Stock filters, rich `.product-card` Grid/Table toggle, LCP `fetchpriority="high"` & Studio link |
| | **Product Studio** | [`product-editor.html`](product-editor.html) | Full-page SKU workspace with INR MRP/Cost/Margin%/GST/HSN, variants table, Quill.js & `Product` JSON-LD |
| | **Categories** | [`categories.html`](categories.html) | Product & Blog taxonomy cards with `.cat-thumb` preview images, parent slug, SEO meta & full CRUD |
| | **Coupons & Promos** | [`coupons.html`](coupons.html) | INR flat/percentage coupons, min cart spend rules, `.usage-progress` redemption bar, CSV & CRUD |
| | **GST Invoices & Labels** | [`invoices.html`](invoices.html) | Dual-tab GST Tax Invoice A4 &amp; `4×6` SVG Barcode Label printing (`.print-active`), GST Tax Slabs CRUD &amp; Seller stamp upload |
| | **Shipping & Logistics** | [`shipping.html`](shipping.html) | Shiprocket, Delhivery, Blue Dart, DTDC, DHL & FedEx toggles + INR zone weight-rate table CRUD |
| | **Payment Gateways** | [`payments.html`](payments.html) | Razorpay, Cashfree, PhonePe, Paytm UPI, COD & Stripe key modals + live INR/USD currency switcher |
| **Operations** | **Campaigns** | [`campaigns.html`](campaigns.html) | Search/filter bar, INR `.entity-card` outreach items, toggles, View/Edit/Delete & Quill modal |
| | **Tasks** | [`tasks.html`](tasks.html) | Filter bar, 3-column priority-accented Kanban board, drag-and-drop & Create/View/Edit/Delete tasks |
| | **Automations** | [`automations.html`](automations.html) | Filter bar, `.entity-card` workflow rules with trigger/action boxes, toggles & full CRUD modal |
| | **Integrations** | [`integrations.html`](integrations.html) | Filter bar, connectors with Configure credentials modal, toggles, View inspect & Remove |
| | **Templates** | [`templates.html`](templates.html) | Search & category filters, `.entity-card` schemas, View/Duplicate/Edit-in-place/Delete + Quill |
| | **Notifications** | [`notifications.html`](notifications.html) | 4 summary KPIs, 2-col `.notification-grid`, Broadcast Alert modal, filter pills & dismiss/toggle |
| **Settings** | **SEO, GEO & CWV Hub** | [`seo-settings.html`](seo-settings.html) | `@graph` JSON-LD, `llms.txt` + RFC 8288, `robots.txt` AI bots, 48px favicons, pinned CDNs & `410` URL manager |
| | **Legal Policies** | [`policies.html`](policies.html) | Privacy, Terms, Refund/Cancellation, Grievance Officer (India Consumer Act) & Cookie policy Quill CRUD |
| | **Team** | [`team.html`](team.html) | Search/Role filters, inline role selector, Invite/Edit member modal, View & real Revoke |
| | **Settings** | [`settings.html`](settings.html) | Balanced 2-col `.settings-grid-2` tabs, persistent workspace branding & password visibility toggles |
| | **Profile** | [`profile.html`](profile.html) | Balanced 2-col `.profile-grid` identity telemetry & persistent profile editor |
| **Auth & System** | **Sign In / Register / Forgot** | [`login.html`](login.html) / [`register.html`](register.html) / [`forgot-password.html`](forgot-password.html) | Responsive auth cards with Dark Mode toggle, password show/hide toggle & validation |
| | **Error 404 & 410 Gone** | [`404.html`](404.html) / [`410.html`](410.html) | Standalone Not Found (`404`) and Permanent SEO De-Index (`410`) screens |

---

## File Structure

```text
nexus-dash/
├── .agents/
│   └── skills/
│       └── nexus-dash-ui/
│           ├── SKILL.md                 # Universal AI Agent Skill specification
│           └── references/
│               ├── design-system.md     # Tokens, typography, breakpoints & dark mode
│               ├── components-catalog.md# Copy-paste HTML5 blueprints for all views
│               └── framework-guides.md  # Laravel, CodeIgniter, Core PHP, Python & JS
├── .cursor/rules/nexus-dash.mdc         # Cursor AI IDE auto-rule
├── .github/copilot-instructions.md      # GitHub Copilot instructions
├── AGENTS.md / CLAUDE.md / GEMINI.md    # Root multi-agent discovery files
├── assets/
│   └── images/          # Vector SVGs (favicon-48..192, product-placeholder, avatar, empty-state)
├── config/
│   └── site.js          # App branding, legal entity/GSTIN, INR default & GEO config
├── css/
│   └── styles.css       # Mobile-first layout, dark mode, print styles & zero-CLS motion
├── data/
│   └── mock.js          # INR datasets, NexusStore localStorage wrapper, commerce & SEO entities
├── js/
│   ├── app.js           # formatCurrency, @graph JSON-LD, theme toggle, drawer, dropdowns & search
│   ├── charts.js        # Theme-aware Chart.js 4.4.1 initialization (INR revenue labels)
│   ├── editor.js        # Quill.js 2.0.2 wrapper with character/word counters & hidden input sync
│   ├── forms.js         # Client-side form validation with accessible error states
│   ├── menu.js          # Sidebar 6-group menu config with sub-editor aliases
│   ├── media.js         # Client drag-and-drop image compressor & offline SVG barcode generator
│   ├── modals.js        # Accessible modal dialogs with flex scroll, focus trap & Escape key
│   ├── tables.js        # DataTable engine (search, sort, pagination, multi-select, CSV export)
│   └── toast.js         # GPU-composited floating toast notification controller
├── .env.example         # Optional environment configuration placeholder
├── .gitignore           # Version control exclusions
├── .htaccess.example    # Apache 301 canonical redirect, 410 Gone, CORS favicons & Indexes off
├── nginx.conf.example   # Nginx canonical redirect, RFC 8288 Link header & file hardening
├── robots.txt           # Search + AI crawler permissions (GPTBot, ClaudeBot, PerplexityBot)
├── llms.txt             # Structured Markdown site manifest for LLMs & GEO
├── index.html           # Main dashboard view (+ 31 additional prebuilt HTML views)
├── LICENSE              # MIT License
└── README.md            # Documentation and usage guide
```

---

## 🤖 Use with AI Coding Agents & Any Framework

Want your AI coding agent (**Antigravity, Claude Code, Cursor, OpenAI Codex, Gemini CLI, Windsurf, or GitHub Copilot**) to build your **Laravel, CodeIgniter, Core PHP, Django, Flask, Express, or React/Next.js** admin panel using this exact Nexus Dash UI?

### Option 1: Install the Skill into Any Existing Project
Copy `.agents/skills/nexus-dash-ui/` (and optionally `AGENTS.md`) from this repo into your project root, plus copy `css/styles.css`, `assets/images/`, and `js/` into your framework's public static folder (e.g. `public/nexus/`).

Then prompt your agent:
> *"Use the `nexus-dash-ui` skill to build the admin layout, sidebar, dashboard KPIs, CRUD tables, and forms for this project, keeping the exact Nexus Dash UI and responsiveness."*

### Option 2: Point Directly to GitHub
Share `https://github.com/infoonlinegrowthhub/nexus-dash` with your agent and ask it to read:
- `.agents/skills/nexus-dash-ui/SKILL.md`
- `.agents/skills/nexus-dash-ui/references/framework-guides.md` (contains complete drop-in layouts for **Laravel Blade**, **CodeIgniter 3 & 4**, **Core PHP**, **Django/Flask**, and **Node/React**)
- `.agents/skills/nexus-dash-ui/references/components-catalog.md` (copy-paste HTML5 components)

---

## Getting Started

### 1. Open Directly in Browser
Because Nexus Dash uses pure static files without compile steps:
- Double-click `index.html` or `login.html` to open it immediately in Chrome, Edge, Safari, Brave, or Firefox.

### 2. Run via Local Static Server (Optional)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve .
```

---

## How to Customize

### 1. Brand Name & User Profile
Open `config/site.js` and modify `SiteConfig`:
```javascript
const SiteConfig = {
    appName: "Nexus Dash",
    appSubtitle: "Commerce & Ops",
    brandDomain: "nexusdash.in",
    canonicalOrigin: "https://nexusdash.in",
    legalEntityName: "Online Growth Hub Pvt. Ltd.",
    gstin: "29AABCO1234F1Z5",
    currency: "INR",
    currencySymbol: "₹",
    statusText: "System healthy",
    currentUser: {
        name: "Admin User",
        initials: "AU",
        role: "Administrator",
        email: "admin@nexusdash.in"
    }
};
```

### 2. Sidebar Navigation Items
Open `js/menu.js` to modify links, icons, or groups. Every link automatically receives the `active` highlight based on the current URL.

### 3. Styling & Color Palette
All colors and metrics are defined at the top of `css/styles.css`:
```css
:root {
    --color-primary: #10b981;        /* Primary brand accent */
    --color-primary-hover: #059669;  /* Hover state */
    --color-surface: #ffffff;        /* Card surface */
    --color-bg: #f1f5f9;             /* Page background */
    --color-border: #cbd5e1;         /* Crisp card & input borders */
    --radius-md: 10px;               /* Default border radius */
}

/* Dark mode theme variables */
[data-theme="dark"] {
    --color-bg: #090d16;
    --color-surface: #131c2e;
    --color-border: #334155;
}
```

---

## Credits & License

- **Engineered by:** [Online Growth Hub](https://onlinegrowthhub.in/)
- **Hire Us for Custom Development:** [+91 9032666855](https://wa.me/919032666855?text=Hi%20Online%20Growth%20Hub,%20I%20am%20interested%20in%20custom%20software%20and%20web%20development.)
- **License:** Open source under the [MIT License](LICENSE).
