# Nexus Dash — Multi-Framework Integration Blueprints

Use these exact integration templates when building an admin panel in **Laravel**, **CodeIgniter 3/4**, **Core PHP**, **Django / Flask**, or **Node.js / Express / React** while keeping 100% identical Nexus Dash UI/UX.

> **Golden Rule for All Frameworks:**
> Copy `css/styles.css`, `assets/images/`, and the JS helpers (`js/app.js`, `js/toast.js`, `js/modals.js`, `js/forms.js`, `js/charts.js`, `js/editor.js`) into your framework's public static folder (`public/nexus/`, `public/assets/nexus/`, or `static/nexus/`).
> **Do NOT use `js/menu.js`** when your sidebar links are driven by server routes — render the sidebar menu directly in your server layout template so route helpers (`route()`, `base_url()`, `url_for()`) control the `.active` class cleanly.

---

## 1. Laravel (10 / 11 / 12 Blade)

### Asset Placement
Place Nexus Dash files under `public/nexus/` (`public/nexus/css/styles.css`, `public/nexus/js/app.js`, etc.).

### Master Layout (`resources/views/layouts/admin.blade.php`)
```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Dashboard') - {{ config('app.name', 'Nexus Dash') }} | nexusdash.in</title>
    <link rel="icon" type="image/svg+xml" sizes="48x48" href="{{ asset('nexus/assets/images/favicon-48.svg') }}">
    <link rel="icon" type="image/svg+xml" sizes="96x96" href="{{ asset('nexus/assets/images/favicon-96.svg') }}">
    <link rel="icon" type="image/svg+xml" sizes="144x144" href="{{ asset('nexus/assets/images/favicon-144.svg') }}">
    <link rel="icon" type="image/svg+xml" sizes="192x192" href="{{ asset('nexus/assets/images/favicon-192.svg') }}">
    <script>try { document.documentElement.setAttribute("data-theme", localStorage.getItem("nexus_theme") || "light"); } catch (e) {}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="preload" as="style" href="{{ asset('nexus/css/styles.css') }}">
    <link rel="stylesheet" href="{{ asset('nexus/css/styles.css') }}">
    @stack('styles')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lucide/1.86.0/lucide.min.js"></script>
</head>
<body>
    <div class="app-container">
        <div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>

        <aside class="sidebar" id="app-sidebar" aria-label="Primary Navigation">
            <div class="sidebar-header">
                <a href="{{ route('admin.dashboard') }}" class="brand-wrapper">
                    <div class="brand-badge">{{ strtoupper(substr(config('app.name', 'N'), 0, 1)) }}</div>
                    <div class="brand-details">
                        <span class="brand-title">{{ config('app.name', 'Nexus Dash') }}</span>
                        <span class="brand-subtitle">Enterprise Commerce &amp; Ops</span>
                    </div>
                </a>
                <button type="button" class="sidebar-close-btn" id="mobile-menu-close-btn" aria-label="Close sidebar">
                    <i data-lucide="x" style="width: 18px; height: 18px;"></i>
                </button>
            </div>

            <nav class="sidebar-content" aria-label="Sidebar Menu">
                <div class="sidebar-group">
                    <h3 class="sidebar-group-title">Overview</h3>
                    <ul class="sidebar-menu-list">
                        <li class="sidebar-menu-item">
                            <a href="{{ route('admin.dashboard') }}" class="sidebar-link {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}">
                                <div class="sidebar-link-content">
                                    <i data-lucide="layout-grid" class="sidebar-icon"></i>
                                    <span class="sidebar-link-label">Dashboard</span>
                                </div>
                            </a>
                        </li>
                        <li class="sidebar-menu-item">
                            <a href="{{ route('admin.users.index') }}" class="sidebar-link {{ request()->routeIs('admin.users.*') ? 'active' : '' }}">
                                <div class="sidebar-link-content">
                                    <i data-lucide="users" class="sidebar-icon"></i>
                                    <span class="sidebar-link-label">Users</span>
                                </div>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>

            <div class="sidebar-footer">
                <a href="{{ route('admin.profile') }}" class="sidebar-user-tile">
                    <div class="sidebar-user-avatar">{{ strtoupper(substr(auth()->user()->name ?? 'AU', 0, 2)) }}</div>
                    <div class="sidebar-user-details">
                        <p class="sidebar-user-name">{{ auth()->user()->name ?? 'Admin User' }}</p>
                        <p class="sidebar-user-role">{{ auth()->user()->role ?? 'Administrator' }}</p>
                    </div>
                </a>
            </div>
        </aside>

        <div class="main-wrapper">
            <header class="topbar">
                <div class="topbar-left">
                    <button type="button" class="menu-toggle-btn" id="mobile-menu-open-btn" aria-label="Open sidebar">
                        <i data-lucide="menu" style="width: 20px; height: 20px;"></i>
                    </button>
                    <form action="{{ url()->current() }}" method="GET" class="topbar-search">
                        <i data-lucide="search" class="search-icon"></i>
                        <input type="text" name="q" value="{{ request('q') }}" class="search-input" placeholder="Search records..." aria-label="Global search">
                    </form>
                </div>
                <div class="topbar-right">
                    <span class="status-pill"><span class="status-dot"></span><span>System healthy</span></span>
                    <button type="button" class="icon-btn theme-toggle-btn" aria-label="Toggle theme">
                        <i data-lucide="moon" class="theme-icon" style="width: 18px; height: 18px;"></i>
                    </button>
                    <div class="user-menu-wrapper">
                        <button type="button" class="user-menu-btn" id="user-menu-btn" aria-label="User menu">
                            <div class="user-avatar">{{ strtoupper(substr(auth()->user()->name ?? 'AU', 0, 2)) }}</div>
                            <div class="user-info">
                                <span class="user-name">{{ auth()->user()->name ?? 'Admin User' }}</span>
                                <span class="user-role">{{ auth()->user()->role ?? 'Administrator' }}</span>
                            </div>
                            <i data-lucide="chevron-down" class="dropdown-chevron"></i>
                        </button>
                        <div class="user-dropdown" id="user-dropdown-menu" role="menu">
                            <a href="{{ route('admin.profile') }}" class="dropdown-item"><i data-lucide="user" style="width: 15px;"></i> Profile</a>
                            <div class="dropdown-divider"></div>
                            <form method="POST" action="{{ route('logout') }}">
                                @csrf
                                <button type="submit" class="dropdown-item" style="width: 100%;"><i data-lucide="log-out" style="width: 15px;"></i> Sign Out</button>
                            </form>
                        </div>
                    </div>
                </div>
            </header>

            <main class="content-container">
                @yield('content')
            </main>

            <footer class="app-footer">
                <div>{{ config('app.name', 'Nexus Dash') }}</div>
                <div class="footer-links"><span>&copy; {{ date('Y') }}</span></div>
            </footer>
        </div>
    </div>

    <script src="{{ asset('nexus/js/toast.js') }}"></script>
    <script src="{{ asset('nexus/js/modals.js') }}"></script>
    <script src="{{ asset('nexus/js/app.js') }}"></script>
    @if(session('success'))
        <script>document.addEventListener('DOMContentLoaded', () => showToast(@json(session('success')), 'success'));</script>
    @endif
    @if(session('error'))
        <script>document.addEventListener('DOMContentLoaded', () => showToast(@json(session('error')), 'danger'));</script>
    @endif
    @stack('scripts')
</body>
</html>
```

### Laravel Form Validation & Pagination Pattern
- **Form Fields with `@error`**:
  ```blade
  <div class="form-group">
      <label for="email" class="form-label">Email Address</label>
      <input type="email" id="email" name="email" value="{{ old('email') }}" class="form-input @error('email') input-error @enderror" required>
      @error('email')
          <span class="field-error-message" role="alert">{{ $message }}</span>
      @enderror
  </div>
  ```
- **Laravel Pagination Footer**:
  ```blade
  <div class="table-pagination-footer">
      <div class="pagination-info">
          Showing <strong>{{ $records->firstItem() ?? 0 }}</strong> to <strong>{{ $records->lastItem() ?? 0 }}</strong> of <strong>{{ $records->total() }}</strong> entries
      </div>
      <div class="pagination-controls">
          <a href="{{ $records->previousPageUrl() ?? '#' }}" class="pagination-btn" @if($records->onFirstPage()) style="opacity:0.4;pointer-events:none;" @endif>Previous</a>
          @foreach($records->getUrlRange(max(1, $records->currentPage() - 2), min($records->lastPage(), $records->currentPage() + 2)) as $page => $url)
              <a href="{{ $url }}" class="pagination-btn {{ $page == $records->currentPage() ? 'active' : '' }}">{{ $page }}</a>
          @endforeach
          <a href="{{ $records->nextPageUrl() ?? '#' }}" class="pagination-btn" @if(!$records->hasMorePages()) style="opacity:0.4;pointer-events:none;" @endif>Next</a>
      </div>
  </div>
  ```

---

## 2. CodeIgniter 4 & CodeIgniter 3

### CodeIgniter 4 Master Layout (`app/Views/layouts/admin.php`)
- Place Nexus assets in `public/nexus/` and reference with `base_url('nexus/css/styles.css')`.
- Active nav link detection: `url_is('admin/users*') ? 'active' : ''`.
- Forms: Include `<?= csrf_field() ?>` and map validation errors (`session('errors.field')`) to `.input-error` + `<span class="field-error-message">`.
- Sections:
  - Content slot: `<?= $this->renderSection('content') ?>`
  - Scripts slot: `<?= $this->renderSection('scripts') ?>`
- Flash toasts:
  ```php
  <?php if (session()->getFlashdata('success')): ?>
      <script>document.addEventListener('DOMContentLoaded', () => showToast(<?= json_encode(session()->getFlashdata('success')) ?>, 'success'));</script>
  <?php endif; ?>
  ```

### CodeIgniter 3 Partial Layout (`application/views/admin/includes/`)
Split the App Shell cleanly into:
- `header.php` (`<!DOCTYPE html>` through `<div class="app-container">`, `<div class="sidebar-backdrop">`)
- `sidebar.php` (`<aside class="sidebar">...</aside>` checking `$active_menu === 'users'` for `.active`, followed by `<div class="main-wrapper">`)
- `topbar.php` (`<header class="topbar">...</header><main class="content-container">`)
- `footer.php` (`</main><footer class="app-footer">...</footer></div></div>` + `<script src="<?= base_url('assets/nexus/js/app.js') ?>">`)

---

## 3. Core PHP (Modular Include Architecture)

Structure any vanilla PHP admin panel as:
```text
admin/
├── assets/nexus/        # Copied css/styles.css, js/*.js, assets/images/*
├── includes/
│   ├── header.php       # Sets $pageTitle, loads Google Fonts & styles.css
│   ├── sidebar.php      # Checks $activeNav === 'orders' for .active
│   ├── topbar.php       # Sticky header + user menu
│   └── footer.php       # Footer + toast/modal/app JS + flash session toast
└── users.php            # Requires header, sidebar, topbar -> <section class="card-panel"> -> footer
```
Always use `htmlspecialchars($val, ENT_QUOTES, 'UTF-8')` when echoing dynamic values into `.data-table td` and `.kpi-value`.

---

## 4. Python (Django / Flask Jinja2) & Node.js (Express EJS / React / Next.js)

- **Django / Flask (Jinja2)**:
  - Create `templates/layouts/admin.html` with `{% block title %}`, `{% block content %}`, and `{% block scripts %}`.
  - Serve CSS/JS via `{% static 'nexus/css/styles.css' %}` (Django) or `{{ url_for('static', filename='nexus/css/styles.css') }}` (Flask).
  - Active links: `{% if request.resolver_match.url_name == 'users_list' %}active{% endif %}`.
- **Express (EJS)**:
  - Use `<%- include('partials/header') %>`, `<%- include('partials/sidebar', { activePage: 'users' }) %>`, `<%- include('partials/topbar') %>`, `<%- include('partials/footer') %>`.
- **React / Next.js**:
  - Import `styles.css` in your root layout (`app/layout.tsx` or `main.tsx`).
  - Wrap `<AdminLayout>` with `<div className="app-container">` -> `<Sidebar />` + `<div className="main-wrapper">` -> `<Topbar />` + `<main className="content-container">{children}</main>` + `<Footer />`.
  - Keep exact CSS class names (`className="card-panel"`, `className="kpi-grid"`, `className="entity-grid"`, `className="entity-card"`, `className="table-responsive-wrapper"`, `className="data-table"`).

---

## 5. Full CRUD Action Groups & Balanced Two-Column Layouts

Across every generated backend view (Laravel, CodeIgniter, Core PHP, Django, Express, React):
1. **Standard Table & Card Row Actions**: Always render `.action-btn-group` with `.action-view` (`eye`), `.action-edit` (`edit-2`), and `.action-delete` (`trash-2`) buttons. For view/inspect modals, call `openDetailModal({ title, subtitle, badge, badgeClass, fields, htmlContent })` from `js/modals.js`.
2. **Rich Card Views**: Whenever displaying non-tabular entities (products, campaigns, rules, integrations, templates), render `.entity-grid` (3 columns on `>= 1024px`) containing `.entity-card` -> `.entity-card-icon.tone-*` + `.entity-meta-grid` + `.entity-card-footer`.
3. **Zero-Void Settings & Profile**: Wrap profile and settings tabs in `.profile-grid` and `.settings-grid-2` (automatically 2 columns on desktop `>= 1024px`, 1 column on mobile) and use `.password-wrapper` + `.password-toggle-btn` for every password input.
4. **Full-Page Studios & Mobile Table Cards**: Use `.full-editor-grid` + `.editor-sidebar-sticky` for product/article CRUD pages, put `data-label` on every `<td data-label="...">` with `.cell-nowrap` on IDs/dates/INR values, default currency to **INR (`₹`)**, pin `cdnjs.cloudflare.com` CDNs (`lucide/1.86.0`, `Chart.js/4.4.1`, `quill/2.0.2`), and include `@graph` JSON-LD, `/llms.txt`, `/robots.txt`, and HTTP `410` gone handlers for retired routes.
