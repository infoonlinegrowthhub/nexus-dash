# CLAUDE.md — Nexus Dash Project Guide

This repository provides the **Nexus Dash** pure-CSS/vanilla-JS Admin Dashboard template and reusable UI system.

## Mandatory Instructions for Claude Code

Before generating or editing any UI page or porting this dashboard to Laravel, CodeIgniter, Core PHP, Django, or React/Next.js:

1. Read [`.agents/skills/nexus-dash-ui/SKILL.md`](.agents/skills/nexus-dash-ui/SKILL.md).
2. Read [`.agents/skills/nexus-dash-ui/references/components-catalog.md`](.agents/skills/nexus-dash-ui/references/components-catalog.md) for exact HTML class structures.
3. If integrating into a backend/frontend framework, follow [`.agents/skills/nexus-dash-ui/references/framework-guides.md`](.agents/skills/nexus-dash-ui/references/framework-guides.md).
4. Never inject Bootstrap CSS or conflicting Tailwind global resets over `css/styles.css`, and never use unpinned `@latest` CDN tags (pin `cdnjs.cloudflare.com`). Preserve the `Plus Jakarta Sans` + `Inter` fonts, 48px-multiple favicons, INR (`₹`) default formatting, mobile-first breakpoints (`>= 1200px` 6-KPI single row), `.app-container` shell, `.full-editor-grid` Studios, `.entity-card` + `.action-btn-group` + `.profile-grid` / `.settings-grid-2`, `.table-responsive-wrapper` (`td[data-label]` mobile cards + `.cell-nowrap`), `.form-grid-2`, JSON-LD `@graph` / `/llms.txt` / `/robots.txt` / `410` SEO/GEO hygiene, `try/catch` storage guards, and Light/Dark `[data-theme="dark"]` support.
