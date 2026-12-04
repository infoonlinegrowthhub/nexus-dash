# Nexus Dash — Complete Component & Page Blueprints

Use these exact HTML structures and CSS classes when generating new pages or translating Nexus Dash views into any framework.

---

## 1. Master App Shell (Authenticated Pages)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title - Nexus Dash | nexusdash.in</title>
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
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lucide/1.86.0/lucide.min.js"></script>
</head>
<body>
    <div class="app-container">
        <div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>

        <aside class="sidebar" id="app-sidebar" aria-label="Primary Navigation">
            <div class="sidebar-header">
                <a href="index.html" class="brand-wrapper">
                    <div class="brand-badge">N</div>
                    <div class="brand-details">
                        <span class="brand-title site-brand-title">Nexus Dash</span>
                        <span class="brand-subtitle site-brand-subtitle">Commerce &amp; Ops</span>
                    </div>
                </a>
                <button type="button" class="sidebar-close-btn" id="mobile-menu-close-btn" aria-label="Close sidebar">
                    <i data-lucide="x" style="width: 18px; height: 18px;"></i>
                </button>
            </div>

            <!-- Static/Server-Rendered Sidebar Groups (or #sidebar-nav-container for menu.js) -->
            <nav class="sidebar-content" id="sidebar-nav-container" aria-label="Sidebar Menu">
                <div class="sidebar-group">
                    <h3 class="sidebar-group-title">Overview</h3>
                    <ul class="sidebar-menu-list">
                        <li class="sidebar-menu-item">
                            <a href="/dashboard" class="sidebar-link active" aria-current="page">
                                <div class="sidebar-link-content">
                                    <i data-lucide="layout-grid" class="sidebar-icon"></i>
                                    <span class="sidebar-link-label">Dashboard</span>
                                </div>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>

            <div class="sidebar-footer">
                <a href="profile.html" class="sidebar-user-tile">
                    <div class="sidebar-user-avatar user-initials">AU</div>
                    <div class="sidebar-user-details">
                        <p class="sidebar-user-name" id="sidebar-user-name">Admin User</p>
                        <p class="sidebar-user-role" id="sidebar-user-role">Administrator</p>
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
                    <div class="topbar-search">
                        <i data-lucide="search" class="search-icon"></i>
                        <input type="text" class="search-input" placeholder="Search records..." aria-label="Global search">
                    </div>
                </div>
                <div class="topbar-right">
                    <span class="status-pill">
                        <span class="status-dot"></span>
                        <span id="topbar-status-text">System healthy</span>
                    </span>
                    <button type="button" class="icon-btn theme-toggle-btn" aria-label="Toggle theme">
                        <i data-lucide="moon" class="theme-icon" style="width: 18px; height: 18px;"></i>
                    </button>
                    <a href="notifications.html" class="icon-btn" aria-label="Notifications">
                        <i data-lucide="bell" style="width: 18px; height: 18px;"></i>
                        <span class="btn-badge"></span>
                    </a>
                    <a href="settings.html" class="icon-btn topbar-help-btn" aria-label="Settings">
                        <i data-lucide="help-circle" style="width: 18px; height: 18px;"></i>
                    </a>
                    <div class="user-menu-wrapper">
                        <button type="button" class="user-menu-btn" id="user-menu-btn" aria-label="User menu">
                            <div class="user-avatar user-initials">AU</div>
                            <div class="user-info">
                                <span class="user-name" id="topbar-user-name">Admin User</span>
                                <span class="user-role" id="topbar-user-role">Administrator</span>
                            </div>
                            <i data-lucide="chevron-down" class="dropdown-chevron"></i>
                        </button>
                        <div class="user-dropdown" id="user-dropdown-menu" role="menu">
                            <div class="dropdown-header">
                                <p class="dropdown-header-name">Admin User</p>
                                <p class="dropdown-header-email">admin@example.com</p>
                            </div>
                            <a href="profile.html" class="dropdown-item"><i data-lucide="user" style="width: 15px;"></i> Profile</a>
                            <a href="settings.html" class="dropdown-item"><i data-lucide="settings" style="width: 15px;"></i> Settings</a>
                            <div class="dropdown-divider"></div>
                            <a href="login.html" class="dropdown-item"><i data-lucide="log-out" style="width: 15px;"></i> Sign Out</a>
                        </div>
                    </div>
                </div>
            </header>

            <main class="content-container">
                <section class="page-header">
                    <div>
                        <h1 class="page-header-title">Page Heading</h1>
                        <p class="page-header-subtitle">Concise page summary</p>
                    </div>
                    <div class="page-header-actions">
                        <button type="button" class="btn-secondary">Export CSV</button>
                        <button type="button" class="btn-primary" data-open-modal="modal-create">New Record</button>
                    </div>
                </section>
                <!-- Page content sections -->
            </main>

            <footer class="app-footer">
                <div>NexusDash v2.0 &bull; Engineered by <a href="https://onlinegrowthhub.in/" target="_blank" rel="noopener">Online Growth Hub</a></div>
                <div class="footer-links">
                    <a href="policies.html">Policies</a> &bull; <a href="seo-settings.html">SEO &amp; GEO</a>
                </div>
            </footer>
        </div>
    </div>

    <script src="js/toast.js"></script>
    <script src="js/modals.js"></script>
    <script src="js/forms.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

---

## 2. KPI Metrics Grid (6-Col Row >=1200px, Semantic Tones)

```html
<section class="kpi-grid">
    <div class="kpi-card">
        <div class="kpi-card-header">
            <!-- Supported tones: .tone-primary | .tone-info | .tone-teal | .tone-warning | .tone-purple | .tone-danger -->
            <div class="kpi-icon-box tone-primary"><i data-lucide="users" style="width: 17px; height: 17px;"></i></div>
            <span class="kpi-trend-pill up"><i data-lucide="trending-up" style="width: 12px; height: 12px;"></i> +12.4%</span>
        </div>
        <div class="kpi-card-body">
            <div class="kpi-value">24,582</div>
            <div class="kpi-label">Total Users</div>
            <div class="kpi-caption">vs previous 30 days</div>
        </div>
    </div>
</section>
```
*(Use `.kpi-grid-4` for 4-card strips like Analytics/Notifications, `.kpi-grid-3` for 3-card strips like Reports, and `.kpi-trend-pill down` with `trending-down` for negative deltas.)*

---

## 3. Charts Layout (Dashboard & Analytics)

- **Dashboard Split (`1.65fr / 1.35fr`)**:
  ```html
  <section class="charts-grid">
      <div class="card-panel">
          <div class="card-panel-header">
              <div>
                  <h2 class="panel-title">Activity Overview</h2>
                  <p class="panel-subtitle">Performance trends</p>
              </div>
              <select class="time-range-select"><option>Last 7 Days</option></select>
          </div>
          <div class="chart-wrapper"><canvas id="activity-line-chart"></canvas></div>
      </div>
      <div class="card-panel">
          <div class="card-panel-header">
              <div>
                  <h2 class="panel-title">Status Breakdown</h2>
                  <p class="panel-subtitle">Distribution by outcome</p>
              </div>
          </div>
          <div class="donut-wrapper"><canvas id="status-donut-chart"></canvas></div>
          <div class="donut-legend">
              <div class="legend-item"><span class="legend-dot" style="background:#10b981;"></span><span>Completed (65%)</span></div>
          </div>
      </div>
  </section>
  ```
- **2×2 Analytics Grid**: `<section class="charts-grid-2x2">` containing 4 `.card-panel` -> `.chart-wrapper` cards.

---

## 4. CRUD Data Table, Toolbar, Badges & Pagination

```html
<section class="card-panel">
    <div class="table-toolbar">
        <div class="table-toolbar-left">
            <div class="table-search-box">
                <i data-lucide="search" class="table-search-icon"></i>
                <input type="text" class="table-search-input" placeholder="Search records...">
            </div>
            <select class="form-select">
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
            </select>
        </div>
        <div class="table-toolbar-right">
            <button type="button" class="btn-secondary">Filter</button>
        </div>
    </div>

    <div class="table-responsive-wrapper">
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Status</th>
                    <th style="text-align: right;">Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td data-label="ID" class="cell-nowrap">#001</td>
                    <td data-label="User">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div class="avatar-badge-sm">SJ</div>
                            <div>
                                <div class="table-cell-primary">Sarah Jenkins</div>
                                <div class="table-cell-secondary">sarah@nexusdash.in</div>
                            </div>
                        </div>
                    </td>
                    <td data-label="Status" class="cell-nowrap"><span class="badge badge-success">Active</span></td>
                    <td data-label="Actions" class="cell-nowrap" style="text-align: right;">
                        <div class="action-btn-group" style="justify-content: flex-end;">
                            <button type="button" class="action-btn action-view" title="View"><i data-lucide="eye" style="width: 14px; height: 14px;"></i></button>
                            <button type="button" class="action-btn action-edit" title="Edit"><i data-lucide="edit-2" style="width: 14px; height: 14px;"></i></button>
                            <button type="button" class="action-btn action-delete" title="Delete"><i data-lucide="trash-2" style="width: 14px; height: 14px;"></i></button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="table-pagination-footer">
        <div class="pagination-info">Showing <strong>1</strong> to <strong>10</strong> of <strong>48</strong> entries</div>
        <div class="pagination-controls">
            <button type="button" class="pagination-btn" disabled>Previous</button>
            <button type="button" class="pagination-btn active">1</button>
            <button type="button" class="pagination-btn">2</button>
            <button type="button" class="pagination-btn">Next</button>
        </div>
    </div>
</section>
```
**Badges:** `.badge-success`, `.badge-info`, `.badge-warning`, `.badge-danger`.

---

## 5. Modals, Forms & Rich Text Editor

```html
<div class="modal-overlay" id="modal-create" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-header">
            <h3 class="modal-title">Create Record</h3>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Close">&times;</button>
        </div>
        <form id="create-form" novalidate>
            <div class="modal-body">
                <div class="form-group">
                    <label for="name" class="form-label">Name</label>
                    <input type="text" id="name" class="form-input" required minlength="2">
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="role" class="form-label">Role</label>
                        <select id="role" class="form-select-ctrl"><option>Admin</option></select>
                    </div>
                    <div class="form-group">
                        <label for="status" class="form-label">Status</label>
                        <select id="status" class="form-select-ctrl"><option>Active</option></select>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-secondary" data-close-modal>Cancel</button>
                <button type="submit" class="btn-primary">Save</button>
            </div>
        </form>
    </div>
</div>
```
- **Validation Error State**: Add `.input-error` to `.form-input` / `.form-textarea` and render `<span class="field-error-message" role="alert">Error text</span>` inside `.form-group`.
- **Quill.js Editor**: `<input type="hidden" id="body-hidden" name="body"><div id="editor"></div>` initialized via `initEditor("#editor", { hiddenInputId: "body-hidden" })`.

---

## 6. Universal Entity Cards & Specialized Views

- **Entity Cards (`.entity-grid`, `campaigns`, `automations`, `integrations`, `templates`)**:
  ```html
  <section class="entity-grid">
      <div class="entity-card">
          <div class="entity-card-header">
              <div class="entity-card-head-left">
                  <div class="entity-card-icon tone-purple"><i data-lucide="megaphone" style="width: 17px; height: 17px;"></i></div>
                  <div class="entity-card-title-group">
                      <h3 class="entity-card-title">Autumn Product Launch</h3>
                      <p class="entity-card-subtitle">Email Newsletter &bull; 18,400 recipients</p>
                  </div>
              </div>
              <label class="switch-toggle"><input type="checkbox" class="switch-input" checked><span class="switch-slider"></span></label>
          </div>
          <div class="entity-meta-grid">
              <div class="entity-meta-item"><span class="entity-meta-label">Budget</span><span class="entity-meta-value">₹85,000</span></div>
              <div class="entity-meta-item"><span class="entity-meta-label">Conversion</span><span class="entity-meta-value">4.8%</span></div>
          </div>
          <div class="entity-card-footer">
              <span class="badge badge-success">Active</span>
              <div class="action-btn-group">
                  <button type="button" class="action-btn action-view" title="View"><i data-lucide="eye" style="width: 14px; height: 14px;"></i></button>
                  <button type="button" class="action-btn action-edit" title="Edit"><i data-lucide="edit-2" style="width: 14px; height: 14px;"></i></button>
                  <button type="button" class="action-btn action-delete" title="Delete"><i data-lucide="trash-2" style="width: 14px; height: 14px;"></i></button>
              </div>
          </div>
      </div>
  </section>
  ```
- **Products Grid & Table Toggle**: `.view-toggle-group` -> `.view-toggle-btn.active` switching `.products-grid` (`.product-card` containing `.entity-meta-grid` & `.entity-card-footer`) and `.card-panel` table.
- **Kanban Board**: `.kanban-board-wrapper` -> `.kanban-board` -> 3 `.kanban-column` -> `.kanban-card-list` -> `.kanban-card.priority-high|.priority-medium|.priority-low` (with `.kanban-status-select` and `.action-btn-group`).
- **Mobile-First Two-Pane Chat Inbox**: `.messages-layout` (add `.thread-active` on `< 1024px` when thread selected, with `.messages-back-btn` inside `.message-thread-header`) -> `.messages-sidebar` + `.message-thread-pane` (`.message-bubbles-area` + `.message-reply-container`).
- **Notifications Center (Zero Double Box)**: `.kpi-grid-4` summary cards + `.notification-filter-bar` + `.notification-grid` -> `.notification-item.unread` with `.entity-card-icon.tone-*` and `.action-btn-group` (`View`, `Toggle Read`, `Delete`).
- **Full-Page Studios (`product-editor.html`, `post-editor.html`)**: `.full-editor-grid` splits into a main content column (with spacious `.media-dropzone` + `.media-gallery-grid` multi-image uploader and Quill `2.0.2` inline image upload) and `.editor-sidebar-sticky` holding live SERP/JSON-LD `@graph` previews & category mapping.
- **Categories (`categories.html`), Profile (`profile.html`), Settings (`settings.html`), Coupons (`coupons.html`)**: Category cards with `.cat-thumb` uploaders, profile photo uploaders (`avatarUrl`), store brand logo upload, Tax & GST Slabs tab (`MockTaxSlabsData`), and coupon `.usage-progress` bars.
- **GST Invoices, Labels, Shipping, Indian Gateways, Policies & SEO (`invoices.html`, `shipping.html`, `payments.html`, `policies.html`, `seo-settings.html`)**: Dual-tab Billing & GST Slabs manager (`invoices.html?tab=tax-slabs`), `.modal-overlay.print-active` isolated printing for A4 Tax Invoices (`.print-invoice-sheet`, itemized `.invoice-line-table`, authorized signature upload) and `4×6` Thermal SVG Barcode Courier Labels (`.print-label-sheet`), Indian carrier toggles (`Shiprocket`, `Delhivery`, `Blue Dart`, `DTDC`, `DHL`, `FedEx`), Gateway cards (`Razorpay`, `Cashfree`, `PhonePe`, `Paytm UPI`, `COD`, `Stripe`), and SEO/GEO/`410` manager.
- **Balanced Two-Column Settings & Profile**: `.profile-grid` (`>= 1024px` 2-col identity card + edit form) and `.tab-container.card-panel` -> `.tab-pane` -> `.settings-grid-2` (`>= 1024px` 2-col settings cards/forms).
- **Auth & 404**: `<body class="auth-layout">` + `.auth-theme-toggle` + `<div class="auth-card">` + `.password-wrapper` with `.password-toggle-btn`.
