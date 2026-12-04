# Nexus Dash (NexusDash)

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Build%20%2F%20Pure%20Vanilla-blue.svg)](index.html)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%7C%20Tablet%20%7C%20Desktop-purple.svg)](index.html)
[![Dark Mode](https://img.shields.io/badge/Theme-Light%20%26%20Dark%20Mode-slate.svg)](index.html)

A modern, lightweight, and fully responsive administrative dashboard template built with **pure HTML5, modern CSS3, and vanilla JavaScript**. 

Nexus Dash provides a robust, production-grade starting point for web applications, SaaS dashboards, e-commerce admin panels, CRM systems, schools, non-profits, and developer internal tools—**with zero build steps, zero npm dependencies, and zero framework lock-in**.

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
- **Prebuilt Complete Screens:** 22 ready-to-use HTML pages covering every common administrative workflow.
- **Native Dark Mode:** Instant light/dark theme toggle stored in `localStorage` with zero layout flicker.
- **Rich Text Editing:** Pinned CDN integration with **Quill.js** for articles, products, campaigns, message replies, and notification templates.
- **Interactive Visualizations:** Responsive charts powered by **Chart.js** CDN (Line, Bar, Donut, Pie, Horizontal Bar).
- **Clean Vector Icons:** Scalable vector icons via **Lucide Icons** CDN.
- **Interactive Components:** Accessible modals, confirm dialogs, toast notifications, drag-and-drop Kanban pipeline, searchable/sortable/paginated data tables with multi-select checkboxes, and real CSV downloads.
- **Crisp Modern Typography:** Loaded with **Plus Jakarta Sans** (headings & KPI numerals with `tabular-nums`) and **Inter** (UI & tables) plus clean system-UI fallbacks—eliminating thin Windows font rendering.
- **Mobile-First 100% Responsive & Zero Overflow:** Rebuilt with progressive `min-width` breakpoints (`320px+` -> `341px` -> `480px` -> `640px` -> `768px` -> `1024px` -> `1200px` -> `1440px+`): all **6 KPI cards fit cleanly on a single row at `>= 1200px`** (`1366×768` laptops and desktops), with zero horizontal clipping and accessible touch controls.
- **Consistent Rich Cards & Full CRUD Everywhere:** Unified `.entity-card` design with semantic `.tone-*` icon badges, `.entity-meta-grid` tiles, standardized `.action-btn-group` (`View`, `Edit`, `Delete`), `openDetailModal()` inspection dialogs, balanced `.profile-grid`/`.settings-grid-2` 2-column layouts, mobile list/thread messaging toggle, and password visibility toggles on Auth/Settings.
- **AI Agent & Multi-Framework Ready:** Ships with a universal Agent Skill ([`.agents/skills/nexus-dash-ui/SKILL.md`](.agents/skills/nexus-dash-ui/SKILL.md)), [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`GEMINI.md`](GEMINI.md), Cursor rules, and Copilot instructions—plus complete integration blueprints for **Laravel (Blade)**, **CodeIgniter 3/4**, **Core PHP**, **Django/Flask**, and **Express/React**.

---

## Complete Prebuilt Pages (22 Available)

| Category | Page | File | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Overview** | **Dashboard** | [`index.html`](index.html) | 6 KPI tiles on 1 row (`>=1200px`), interactive charts, showcase category filters, CSV export & detail view |
| | **Analytics** | [`analytics.html`](analytics.html) | 4 KPI summary cards, period filter (`Current/Previous Year`, `Quarter`), 4 Chart.js charts & CSV export |
| | **Reports** | [`reports.html`](reports.html) | Financial summary strip, working month filter, Create/Edit/View/Delete modal & CSV export |
| **Management** | **Users** | [`users.html`](users.html) | Paginated table, multi-select checkboxes + Bulk Delete, View/Edit/Delete actions & Add/Edit modal |
| | **Customers** | [`customers.html`](customers.html) | CRM directory with Create/Edit/View/Delete customer modals, lifetime spend & CSV export |
| | **Orders** | [`orders.html`](orders.html) | Order ledger with Create/Edit/View/Delete order modals, status filters & CSV export |
| | **Products** | [`products.html`](products.html) | Search & Category/Stock filters, rich `.product-card` Grid/Table toggle, CRUD + Quill editor |
| | **Content** | [`content.html`](content.html) | Article table with draft/published filter, View/Edit-in-place/Delete CRUD & Quill editor |
| | **Messages** | [`messages.html`](messages.html) | Mobile-first list/thread switcher (`< 1024px` back button), New Message modal & Delete Thread |
| **Operations** | **Campaigns** | [`campaigns.html`](campaigns.html) | Search/filter bar, 6 rich `.entity-card` outreach items, toggles, View/Edit/Delete & Quill modal |
| | **Tasks** | [`tasks.html`](tasks.html) | Filter bar, 3-column priority-accented Kanban board, drag-and-drop & Create/View/Edit/Delete tasks |
| | **Automations** | [`automations.html`](automations.html) | Filter bar, 6 `.entity-card` workflow rules with trigger/action boxes, toggles & full CRUD modal |
| | **Integrations** | [`integrations.html`](integrations.html) | Filter bar, 6 connectors with Configure credentials modal, toggles, View inspect & Remove |
| **Settings** | **Templates** | [`templates.html`](templates.html) | Search & category filters, 6 `.entity-card` schemas, View/Duplicate/Edit-in-place/Delete + Quill |
| | **Notifications** | [`notifications.html`](notifications.html) | 4 summary KPIs, 2-col `.notification-grid`, Broadcast Alert modal, filter pills & dismiss/toggle |
| | **Team** | [`team.html`](team.html) | Search/Role filters, inline role selector, Invite/Edit member modal, View & real Revoke |
| | **Settings** | [`settings.html`](settings.html) | Balanced 2-col `.settings-grid-2` tabs, persistent workspace branding & password visibility toggles |
| **Account** | **Profile** | [`profile.html`](profile.html) | Balanced 2-col `.profile-grid` identity telemetry & persistent profile editor |
| **Auth** | **Sign In** | [`login.html`](login.html) | Responsive auth card with Dark Mode toggle, password show/hide toggle & field validation |
| | **Register** | [`register.html`](register.html) | Onboarding card with Dark Mode toggle, password show/hide toggle & terms check |
| | **Forgot Password** | [`forgot-password.html`](forgot-password.html) | Password recovery request form with Dark Mode toggle & validation |
| **Error** | **Not Found (404)** | [`404.html`](404.html) | Standalone error screen with Dark Mode toggle and dashboard link |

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
│   └── images/          # Clean SVG vector assets (avatar, product, empty-state, favicon)
├── config/
│   └── site.js          # App branding, user info, and configuration values
├── css/
│   └── styles.css       # Complete layout, design values, dark mode & responsive rules
├── data/
│   └── mock.js          # KPI metrics, chart datasets, users, products, tasks & table rows
├── js/
│   ├── app.js           # Theme toggle, mobile drawer, dropdowns & global search controller
│   ├── charts.js        # Theme-aware Chart.js initialization (Dashboard & Analytics)
│   ├── editor.js        # Quill.js wrapper with character/word counters & hidden input sync
│   ├── forms.js         # Client-side form validation with accessible error states
│   ├── menu.js          # Sidebar grouped menu configuration and dynamic renderer
│   ├── modals.js        # Accessible modal dialogs with focus trapping and Escape key
│   ├── tables.js        # DataTable engine (search, sort, pagination, multi-select, CSV export)
│   └── toast.js         # Lightweight floating toast notification controller
├── .env.example         # Optional environment configuration placeholder
├── .gitignore           # Version control exclusions
├── index.html           # Main dashboard view (+ 21 additional prebuilt HTML views)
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
    appName: "Your App Name",
    appSubtitle: "Admin Console",
    statusText: "System healthy",
    currentUser: {
        name: "Admin User",
        initials: "AU",
        role: "Administrator",
        email: "admin@example.com"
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
