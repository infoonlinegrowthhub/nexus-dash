/**
 * Nexus Dash - Enterprise Navigation Menu
 * Purpose: Declares grouped e-commerce, CMS, finance, SEO/GEO, and operations navigation hierarchy.
 */

const NavigationMenuConfig = [
    {
        groupTitle: "Overview",
        items: [
            { id: "nav-dashboard", label: "Dashboard", icon: "layout-grid", url: "index.html" },
            { id: "nav-analytics", label: "Analytics", icon: "bar-chart-2", url: "analytics.html" },
            { id: "nav-reports", label: "Reports", icon: "file-text", url: "reports.html" }
        ]
    },
    {
        groupTitle: "Catalog & CMS",
        items: [
            { id: "nav-products", label: "Products", icon: "package", url: "products.html", aliases: ["product-editor.html"] },
            { id: "nav-categories", label: "Categories", icon: "folder-tree", url: "categories.html" },
            { id: "nav-content", label: "Blog & Posts", icon: "file-edit", url: "content.html", aliases: ["post-editor.html"] },
            { id: "nav-messages", label: "Messages", icon: "mail", url: "messages.html", badge: "2" }
        ]
    },
    {
        groupTitle: "Sales & Billing",
        items: [
            { id: "nav-orders", label: "Orders", icon: "shopping-cart", url: "orders.html" },
            { id: "nav-customers", label: "Customers", icon: "contact", url: "customers.html" },
            { id: "nav-coupons", label: "Coupons", icon: "ticket", url: "coupons.html" },
            { id: "nav-invoices", label: "Invoices & Labels", icon: "receipt", url: "invoices.html" }
        ]
    },
    {
        groupTitle: "Gateways & Policies",
        items: [
            { id: "nav-payments", label: "Payment Gateways", icon: "credit-card", url: "payments.html" },
            { id: "nav-shipping", label: "Shipping Partners", icon: "truck", url: "shipping.html" },
            { id: "nav-policies", label: "Store Policies", icon: "scale", url: "policies.html" }
        ]
    },
    {
        groupTitle: "Operations & SEO",
        items: [
            { id: "nav-campaigns", label: "Campaigns", icon: "megaphone", url: "campaigns.html" },
            { id: "nav-tasks", label: "Tasks", icon: "check-circle", url: "tasks.html" },
            { id: "nav-automations", label: "Automations", icon: "zap", url: "automations.html" },
            { id: "nav-seo", label: "SEO & AI GEO", icon: "globe", url: "seo-settings.html" },
            { id: "nav-integrations", label: "Integrations", icon: "plug", url: "integrations.html" }
        ]
    },
    {
        groupTitle: "System",
        items: [
            { id: "nav-users", label: "Users", icon: "users", url: "users.html" },
            { id: "nav-templates", label: "Templates", icon: "layout", url: "templates.html" },
            { id: "nav-notifications", label: "Notifications", icon: "bell", url: "notifications.html", badge: "3" },
            { id: "nav-team", label: "Team", icon: "shield", url: "team.html" },
            { id: "nav-settings", label: "Settings", icon: "settings", url: "settings.html" }
        ]
    }
];

function renderSidebarNavigation(targetContainerId, activePageOverride = null) {
    const container = document.getElementById(targetContainerId);
    if (!container) return;

    let currentPage = activePageOverride;
    if (!currentPage) {
        const path = window.location.pathname || "";
        const page = path.split("/").pop();
        currentPage = page && page !== "" ? page : "index.html";
    }

    let markup = "";

    NavigationMenuConfig.forEach((group) => {
        markup += `<div class="sidebar-group">`;
        if (group.groupTitle) {
            markup += `<h3 class="sidebar-group-title">${group.groupTitle}</h3>`;
        }
        markup += `<ul class="sidebar-menu-list">`;

        group.items.forEach((item) => {
            const isActive = item.url === currentPage || (Array.isArray(item.aliases) && item.aliases.includes(currentPage));
            const activeClass = isActive ? " active" : "";
            const ariaCurrent = isActive ? ` aria-current="page"` : "";

            markup += `
                <li class="sidebar-menu-item">
                    <a href="${item.url}" class="sidebar-link${activeClass}" id="${item.id}"${ariaCurrent}>
                        <div class="sidebar-link-content">
                            <i data-lucide="${item.icon}" class="sidebar-icon"></i>
                            <span class="sidebar-link-label">${item.label}</span>
                        </div>
                        ${item.badge ? `<span class="sidebar-badge">${item.badge}</span>` : ""}
                    </a>
                </li>
            `;
        });

        markup += `</ul></div>`;
    });

    container.innerHTML = markup;

    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}
