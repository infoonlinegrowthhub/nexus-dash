# Nexus Dash — Universal AI Agent Instructions

This repository is the **Nexus Dash** zero-build Admin UI Design System (22 responsive views in pure HTML5, CSS3, and vanilla ES6 JavaScript).

When building, customizing, or porting this admin panel into **any framework** (HTML5, Laravel Blade, CodeIgniter 3/4, Core PHP, Django/Flask, Express/EJS, React/Next.js):

1. **Read the canonical skill first:** [`.agents/skills/nexus-dash-ui/SKILL.md`](.agents/skills/nexus-dash-ui/SKILL.md)
2. **Use the exact stylesheet & fonts:** Load `Plus Jakarta Sans` + `Inter` Google Fonts and `css/styles.css` intact. Do **NOT** mix Bootstrap or unprefixed Tailwind resets alongside `css/styles.css`.
3. **Preserve the DOM shell:** `.app-container` -> `.sidebar` + `.main-wrapper` -> `.topbar` + `.content-container` + `.app-footer` (or `body.auth-layout` -> `.auth-card` for auth/error screens).
4. **Maintain mobile-first zero-overflow & consistent components:** Follow mobile-first `min-width` breakpoints (`>= 1200px` keeps all 6 KPI cards in one horizontal row), wrap every `<table>` inside `.table-responsive-wrapper`, use `.form-grid-2` for 2-column form inputs, use `.entity-card` + `.action-btn-group` (`action-view`, `action-edit`, `action-delete`) + `.profile-grid` / `.settings-grid-2`, keep `min-width: 0` on panels/charts, and verify across `360px` mobile, `768px` tablet, `1366px` laptop, and `1440px+` desktop in both Light and Dark themes.
5. **Framework adapters:** Follow [`.agents/skills/nexus-dash-ui/references/framework-guides.md`](.agents/skills/nexus-dash-ui/references/framework-guides.md) and [`.agents/skills/nexus-dash-ui/references/components-catalog.md`](.agents/skills/nexus-dash-ui/references/components-catalog.md).
