/**
 * Nexus Dash - Global Application Controller
 * Purpose: Manages layout initialization, dark mode theme switching, mobile drawer, dropdowns, and icon rendering.
 */

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    populateSiteConfig();
    injectDynamicKnowledgeGraph();
    renderNavigation();
    setupGlobalEventListeners();

    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
});

/**
 * Formats numbers using INR (₹) default or configured workspace currency
 */
function formatCurrency(amount, currencyOverride = null) {
    const num = Number(String(amount).replace(/[^0-9.-]/g, "")) || 0;
    const code = currencyOverride || (typeof SiteConfig !== "undefined" ? SiteConfig.currency : "INR") || "INR";
    const locale = code === "INR" ? "en-IN" : code === "GBP" ? "en-GB" : "en-US";
    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: code,
            maximumFractionDigits: Number.isInteger(num) ? 0 : 2
        }).format(num);
    } catch (e) {
        const sym = code === "INR" ? "₹" : code === "USD" ? "$" : code === "EUR" ? "€" : "£";
        return sym + num.toLocaleString(locale);
    }
}

/**
 * Dynamically injects Schema.org @graph (Organization, WebSite, WebPage) for AI Search / GEO
 */
function injectDynamicKnowledgeGraph() {
    if (typeof SiteConfig === "undefined") return;
    try {
        const brandName = SiteConfig.appName || "Nexus Dash";
        const origin = SiteConfig.canonicalOrigin || "https://nexusdash.in";
        const pageUrl = window.location.href || origin;
        const pageTitle = document.title || `${brandName} | ${SiteConfig.brandDomain || "nexusdash.in"}`;

        let graphEl = document.getElementById("nexus-jsonld-graph");
        if (!graphEl) {
            graphEl = document.createElement("script");
            graphEl.type = "application/ld+json";
            graphEl.id = "nexus-jsonld-graph";
            document.head.appendChild(graphEl);
        }

        const graphPayload = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Organization",
                    "@id": `${origin}/#organization`,
                    "name": brandName,
                    "legalName": SiteConfig.legalEntityName || brandName,
                    "url": origin,
                    "email": SiteConfig.supportEmail || "support@nexusdash.in",
                    "telephone": SiteConfig.supportPhone || "+91 9032666855"
                },
                {
                    "@type": "WebSite",
                    "@id": `${origin}/#website`,
                    "url": origin,
                    "name": brandName,
                    "publisher": { "@id": `${origin}/#organization` }
                },
                {
                    "@type": "WebPage",
                    "@id": `${pageUrl}#webpage`,
                    "url": pageUrl,
                    "name": pageTitle,
                    "isPartOf": { "@id": `${origin}/#website` },
                    "about": { "@id": `${origin}/#organization` }
                }
            ]
        };

        graphEl.textContent = JSON.stringify(graphPayload);
    } catch (e) {}
}

/**
 * Initializes and switches Light / Dark Mode theme safely
 */
function initTheme() {
    let savedTheme = "light";
    try {
        savedTheme = localStorage.getItem("nexus_theme") || "light";
    } catch (e) {}
    setTheme(savedTheme);

    const themeToggleBtns = document.querySelectorAll(".theme-toggle-btn");
    themeToggleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(nextTheme);
        });
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
        localStorage.setItem("nexus_theme", theme);
    } catch (e) {}

    if (typeof refreshChartsTheme === "function") {
        refreshChartsTheme(theme);
    } else if (window.Chart) {
        Chart.defaults.color = theme === "dark" ? "#cbd5e1" : "#334155";
        Chart.defaults.borderColor = theme === "dark" ? "#1e293b" : "#e2e8f0";
    }

    // Re-inject single-icon theme button SVGs cleanly on toggle
    const targetIcon = theme === "dark" ? "sun" : "moon";
    document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
        const hasDualIcons = btn.querySelector(".moon-icon") && btn.querySelector(".sun-icon");
        if (hasDualIcons) return;
        btn.innerHTML = `<i data-lucide="${targetIcon}" class="theme-icon" style="width: 18px; height: 18px;"></i>`;
    });

    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

/**
 * Injects brand & user configuration from config/site.js
 */
function populateSiteConfig() {
    if (typeof SiteConfig === "undefined") return;

    try {
        const storedConfig = JSON.parse(localStorage.getItem("nexus_site_config") || "null");
        if (storedConfig && typeof storedConfig === "object") {
            if (storedConfig.appName) SiteConfig.appName = storedConfig.appName;
            if (storedConfig.appSubtitle) SiteConfig.appSubtitle = storedConfig.appSubtitle;
            if (storedConfig.brandDomain) SiteConfig.brandDomain = storedConfig.brandDomain;
            if (storedConfig.currency) SiteConfig.currency = storedConfig.currency;
            if (storedConfig.legalEntityName) SiteConfig.legalEntityName = storedConfig.legalEntityName;
            if (storedConfig.gstin) SiteConfig.gstin = storedConfig.gstin;
            if (storedConfig.currentUser && typeof storedConfig.currentUser === "object") {
                Object.assign(SiteConfig.currentUser, storedConfig.currentUser);
            }
        }
    } catch (err) {
        // Ignore invalid JSON overrides
    }

    // Brand headers
    document.querySelectorAll(".site-brand-title").forEach(el => el.textContent = SiteConfig.appName);
    document.querySelectorAll(".site-brand-subtitle").forEach(el => el.textContent = SiteConfig.appSubtitle);

    // Status Pill
    const statusTextEl = document.getElementById("topbar-status-text");
    if (statusTextEl) statusTextEl.textContent = SiteConfig.statusText;

    // User details
    const userNameEl = document.getElementById("topbar-user-name");
    if (userNameEl) userNameEl.textContent = SiteConfig.currentUser.name;

    const userRoleEl = document.getElementById("topbar-user-role");
    if (userRoleEl) userRoleEl.textContent = SiteConfig.currentUser.role;

    const greetingUserEl = document.getElementById("greeting-user-name");
    if (greetingUserEl) greetingUserEl.textContent = SiteConfig.currentUser.name;

    // User Initials
    document.querySelectorAll(".user-initials").forEach(el => {
        el.textContent = SiteConfig.currentUser.initials;
    });

    // Dropdown Details
    const dropdownNameEl = document.getElementById("dropdown-user-name");
    if (dropdownNameEl) dropdownNameEl.textContent = SiteConfig.currentUser.name;

    const dropdownEmailEl = document.getElementById("dropdown-user-email");
    if (dropdownEmailEl) dropdownEmailEl.textContent = SiteConfig.currentUser.email;
}

/**
 * Builds the sidebar navigation from js/menu.js
 */
function renderNavigation() {
    if (typeof renderSidebarNavigation === "function") {
        renderSidebarNavigation("sidebar-nav-container");
    }
}

/**
 * Global UI Event Listeners for mobile drawer, dropdowns, and escape key
 */
function setupGlobalEventListeners() {
    const sidebar = document.getElementById("app-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const openBtn = document.getElementById("mobile-menu-open-btn");
    const closeBtn = document.getElementById("mobile-menu-close-btn");

    function openMobileSidebar() {
        if (sidebar && backdrop) {
            sidebar.classList.add("sidebar-open");
            backdrop.classList.add("show");
            document.body.style.overflow = "hidden";
        }
    }

    function closeMobileSidebar() {
        if (sidebar && backdrop) {
            sidebar.classList.remove("sidebar-open");
            backdrop.classList.remove("show");
            document.body.style.overflow = "";
        }
    }

    if (openBtn) openBtn.addEventListener("click", openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeMobileSidebar);
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

    // Close drawer automatically after tapping any sidebar link on mobile
    if (sidebar) {
        sidebar.addEventListener("click", (e) => {
            if (e.target.closest(".sidebar-link") && window.innerWidth < 1024) {
                closeMobileSidebar();
            }
        });
    }

    // Global Topbar Search Filter (syncs with table search or filters page cards/rows)
    const globalSearchInput = document.querySelector(".topbar-search .search-input");
    if (globalSearchInput) {
        globalSearchInput.addEventListener("input", (e) => {
            const query = e.target.value.trim().toLowerCase();
            const tableSearch = document.querySelector(".table-search-input");
            if (tableSearch) {
                tableSearch.value = e.target.value;
                tableSearch.dispatchEvent(new Event("input", { bubbles: true }));
                return;
            }

            const filterables = document.querySelectorAll(
                ".template-page-card, .toggle-card, .product-card, .notification-item, .kanban-card, .conversation-item"
            );
            if (filterables.length > 0) {
                filterables.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    item.style.display = query === "" || text.includes(query) ? "" : "none";
                });
                return;
            }

            const tableRows = document.querySelectorAll(".data-table tbody tr");
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = query === "" || text.includes(query) ? "" : "none";
            });
        });
    }

    // User Dropdown
    const userMenuBtn = document.getElementById("user-menu-btn");
    const userDropdown = document.getElementById("user-dropdown-menu");

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle("show");
        });

        document.addEventListener("click", (e) => {
            if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove("show");
            }
        });
    }

    // Escape Key Handler for accessibility
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMobileSidebar();
            if (userDropdown) userDropdown.classList.remove("show");
            if (typeof closeModal === "function") {
                const openModals = document.querySelectorAll(".modal-overlay.modal-open");
                openModals.forEach(m => closeModal(m.id));
            }
        }
    });

    // Password Visibility Toggle Delegation (Auth / Profile / Settings)
    document.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest(".password-toggle-btn");
        if (!toggleBtn) return;
        const wrapper = toggleBtn.closest(".password-wrapper");
        if (!wrapper) return;
        const input = wrapper.querySelector("input");
        if (!input) return;

        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
        toggleBtn.innerHTML = `<i data-lucide="${isHidden ? "eye-off" : "eye"}" style="width: 16px; height: 16px;"></i>`;
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    });

    // Tab Navigation Components
    const tabGroups = document.querySelectorAll(".tab-navigation");
    tabGroups.forEach(group => {
        const tabs = group.querySelectorAll(".tab-btn");
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                const targetId = tab.getAttribute("data-tab-target");
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");

                const parentCard = group.closest(".tab-container") || document;
                const panes = parentCard.querySelectorAll(".tab-pane");
                panes.forEach(pane => {
                    pane.classList.remove("active");
                    if (pane.id === targetId) {
                        pane.classList.add("active");
                    }
                });
            });
        });
    });
}
