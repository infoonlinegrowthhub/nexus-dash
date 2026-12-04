# Nexus Dash — Universal AI Agent Instructions

This repository is the **Nexus Dash** zero-build Admin UI Design System (22 responsive views in pure HTML5, CSS3, and vanilla ES6 JavaScript).

When building, customizing, or porting this admin panel into **any framework** (HTML5, Laravel Blade, CodeIgniter 3/4, Core PHP, Django/Flask, Express/EJS, React/Next.js):

1. **Read the canonical skill first:** [`.agents/skills/nexus-dash-ui/SKILL.md`](.agents/skills/nexus-dash-ui/SKILL.md)
2. **Use the exact stylesheet & fonts:** Load `Plus Jakarta Sans` + `Inter` Google Fonts and `css/styles.css` intact. Do **NOT** mix Bootstrap or unprefixed Tailwind resets alongside `css/styles.css`.
3. **Preserve the DOM shell:** `.app-container` -> `.sidebar` + `.main-wrapper` -> `.topbar` + `.content-container` + `.app-footer` (or `body.auth-layout` -> `.auth-card` for auth/error screens).
4. **Maintain zero-overflow responsiveness:** Keep every `<table>` inside `.table-responsive-wrapper`, use `.form-grid-2` for 2-column form inputs, keep `min-width: 0` on panels/charts, and verify across `360px` mobile, `768px` tablet, `1366px` laptop, and `1440px+` desktop in both Light and Dark themes.
5. **Framework adapters:** Follow [`.agents/skills/nexus-dash-ui/references/framework-guides.md`](.agents/skills/nexus-dash-ui/references/framework-guides.md) and [`.agents/skills/nexus-dash-ui/references/components-catalog.md`](.agents/skills/nexus-dash-ui/references/components-catalog.md).
