# GitHub Copilot Instructions — Nexus Dash

When generating or adapting admin dashboard views from **Nexus Dash** (for standalone HTML5, Laravel Blade, CodeIgniter, Core PHP, Django/Flask, Express, or React/Next.js):

1. Follow the full specification in [`.agents/skills/nexus-dash-ui/SKILL.md`](../.agents/skills/nexus-dash-ui/SKILL.md).
2. Reference [`design-system.md`](../.agents/skills/nexus-dash-ui/references/design-system.md), [`components-catalog.md`](../.agents/skills/nexus-dash-ui/references/components-catalog.md), and [`framework-guides.md`](../.agents/skills/nexus-dash-ui/references/framework-guides.md).
3. Always keep `css/styles.css` unchanged, include the `Plus Jakarta Sans` + `Inter` Google Fonts `<link>` and early `data-theme` script, wrap tables in `.table-responsive-wrapper`, use `.form-grid-2` for two-column forms, use `.entity-card` + `.action-btn-group` + `.profile-grid` / `.settings-grid-2`, keep all 6 dashboard KPIs in a single row at `>= 1200px`, and verify mobile (`360px`), laptop (`1366px`), and desktop (`1440px+`) responsiveness.
