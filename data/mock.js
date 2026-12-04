/**
 * Nexus Dash - Enterprise Mock Data Repository & Persistent Store
 * Purpose: Centralizes INR-default datasets, e-commerce catalogs, billing/GST, logistics, gateways, policies, and SEO/GEO state.
 */

const NexusStore = {
    load(key, fallback) {
        try {
            const raw = localStorage.getItem("nexus_data_" + key);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(fallback) && Array.isArray(parsed)) return parsed;
                if (typeof fallback === "object" && parsed && typeof parsed === "object") return parsed;
            }
        } catch (e) {}
        return Array.isArray(fallback) ? JSON.parse(JSON.stringify(fallback)) : Object.assign({}, fallback);
    },
    save(key, value) {
        try {
            localStorage.setItem("nexus_data_" + key, JSON.stringify(value));
        } catch (e) {}
    },
    resetAll() {
        try {
            Object.keys(localStorage).forEach(k => {
                if (k.startsWith("nexus_data_")) localStorage.removeItem(k);
            });
        } catch (e) {}
    }
};

const KpiMetricsData = [
    { id: "kpi-total-users", label: "Total Users", value: "24,582", trend: "+12.4%", trendUp: true, icon: "users", tone: "primary", caption: "vs previous 30 days" },
    { id: "kpi-active-sessions", label: "Active Sessions", value: "1,842", trend: "+5.8%", trendUp: true, icon: "activity", tone: "info", caption: "Current live buyers" },
    { id: "kpi-revenue", label: "Net Revenue", value: "₹48,25,000", trend: "+18.2%", trendUp: true, icon: "indian-rupee", tone: "teal", caption: "Monthly recurring & orders" },
    { id: "kpi-new-orders", label: "New Orders", value: "624", trend: "-2.1%", trendUp: false, icon: "shopping-bag", tone: "warning", caption: "Processed this week" },
    { id: "kpi-open-tasks", label: "Open Tasks", value: "38", trend: "+4", trendUp: true, icon: "check-square", tone: "purple", caption: "12 high priority" },
    { id: "kpi-pending-items", label: "Pending Dispatch", value: "17", trend: "-8%", trendUp: false, icon: "truck", tone: "danger", caption: "Awaiting AWB pickup" }
];

const ChartDataSets = {
    activity: {
        "7d": {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            primarySeries: [420, 610, 580, 720, 890, 940, 1020],
            secondarySeries: [650, 890, 820, 1050, 1280, 1340, 1480]
        },
        "30d": {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            primarySeries: [3200, 4800, 5600, 6900],
            secondarySeries: [4500, 6800, 7900, 9800]
        },
        "90d": {
            labels: ["Month 1", "Month 2", "Month 3"],
            primarySeries: [14200, 18500, 24582],
            secondarySeries: [19800, 26400, 35200]
        }
    },
    statusBreakdown: {
        labels: ["Completed", "In progress", "Failed"],
        values: [65, 25, 10],
        colors: ["#10b981", "#3b82f6", "#ef4444"]
    },
    analytics: {
        trafficTrend: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            organic: [12000, 15000, 18000, 22000, 26000, 31000, 35000, 39000, 42000, 47000, 52000, 58000],
            referral: [5000, 6200, 7800, 9100, 10400, 12200, 13500, 14800, 16200, 17500, 19000, 21500]
        },
        revenueByChannel: {
            labels: ["Direct Search", "Email & WhatsApp", "UPI Campaigns", "Social Reels", "Paid Search"],
            values: [2450000, 1820000, 1290000, 940000, 1560000]
        },
        deviceBreakdown: {
            labels: ["Desktop", "Mobile Browser", "Tablet Device"],
            values: [54, 41, 5],
            colors: ["#10b981", "#3b82f6", "#f59e0b"]
        },
        regionalDistribution: {
            labels: ["West India", "South India", "North India", "East & NE", "International"],
            values: [36, 28, 22, 9, 5]
        }
    },
    analyticsPeriods: {
        "this-year": {
            summary: { visitors: "3,95,200", revenue: "₹80,60,000", bounceRate: "31.4%", conversionRate: "4.6%" },
            trafficTrend: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                organic: [12000, 15000, 18000, 22000, 26000, 31000, 35000, 39000, 42000, 47000, 52000, 58000],
                referral: [5000, 6200, 7800, 9100, 10400, 12200, 13500, 14800, 16200, 17500, 19000, 21500]
            },
            revenueByChannel: {
                labels: ["Direct Search", "Email & WhatsApp", "UPI Campaigns", "Social Reels", "Paid Search"],
                values: [2450000, 1820000, 1290000, 940000, 1560000]
            },
            deviceBreakdown: {
                labels: ["Desktop", "Mobile Browser", "Tablet Device"],
                values: [54, 41, 5],
                colors: ["#10b981", "#3b82f6", "#f59e0b"]
            },
            regionalDistribution: {
                labels: ["West India", "South India", "North India", "East & NE", "International"],
                values: [36, 28, 22, 9, 5]
            }
        },
        "last-year": {
            summary: { visitors: "2,84,900", revenue: "₹61,40,000", bounceRate: "35.8%", conversionRate: "3.9%" },
            trafficTrend: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                organic: [9000, 10500, 12200, 14800, 17400, 20100, 22500, 25000, 28400, 31200, 34900, 38500],
                referral: [3800, 4200, 4900, 5800, 6600, 7900, 8800, 9600, 10800, 11400, 12500, 14100]
            },
            revenueByChannel: {
                labels: ["Direct Search", "Email & WhatsApp", "UPI Campaigns", "Social Reels", "Paid Search"],
                values: [1920000, 1410000, 980000, 690000, 1140000]
            },
            deviceBreakdown: {
                labels: ["Desktop", "Mobile Browser", "Tablet Device"],
                values: [60, 34, 6],
                colors: ["#10b981", "#3b82f6", "#f59e0b"]
            },
            regionalDistribution: {
                labels: ["West India", "South India", "North India", "East & NE", "International"],
                values: [40, 25, 22, 8, 5]
            }
        },
        "last-quarter": {
            summary: { visitors: "1,57,000", revenue: "₹34,25,000", bounceRate: "28.9%", conversionRate: "5.2%" },
            trafficTrend: {
                labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10", "Week 11", "Week 12"],
                organic: [39000, 40500, 41800, 43200, 45100, 46900, 48800, 50200, 52100, 54000, 56200, 58000],
                referral: [15200, 15900, 16400, 16900, 17400, 18100, 18700, 19200, 19800, 20400, 21000, 21500]
            },
            revenueByChannel: {
                labels: ["Direct Search", "Email & WhatsApp", "UPI Campaigns", "Social Reels", "Paid Search"],
                values: [1080000, 790000, 540000, 415000, 600000]
            },
            deviceBreakdown: {
                labels: ["Desktop", "Mobile Browser", "Tablet Device"],
                values: [51, 43, 6],
                colors: ["#10b981", "#3b82f6", "#f59e0b"]
            },
            regionalDistribution: {
                labels: ["West India", "South India", "North India", "East & NE", "International"],
                values: [34, 30, 23, 8, 5]
            }
        }
    }
};

const QuickActionsData = [
    { id: "action-create-product", title: "Add Product", description: "Open full-page Product Studio with GST, variants & SEO schema", icon: "package-plus", url: "product-editor.html" },
    { id: "action-new-post", title: "Write Blog Post", description: "Publish SEO/GEO article with Article JSON-LD in full studio", icon: "file-plus", url: "post-editor.html" },
    { id: "action-manage-coupons", title: "Create Coupon", description: "Launch ₹ / % promo codes and flash campaign rules", icon: "ticket", url: "coupons.html" },
    { id: "action-invoices", title: "GST Invoices & Labels", description: "Print GST tax invoices and 4x6 courier AWB labels", icon: "receipt", url: "invoices.html" },
    { id: "action-payments", title: "Payment Gateways", description: "Configure Razorpay, Cashfree, PhonePe, UPI & Stripe", icon: "credit-card", url: "payments.html" },
    { id: "action-seo-geo", title: "SEO & AI GEO Hub", description: "Manage @graph JSON-LD, /llms.txt, robots.txt & 410 routes", icon: "globe", url: "seo-settings.html" }
];

const RecentRecordsData = [
    { id: "REF-1001", title: "Enterprise Gateway Bulk Supply", category: "Hardware", account: "Alpha Infotech Pvt Ltd", budget: "₹12,40,000", status: "Completed", statusType: "success" },
    { id: "REF-1002", title: "Cloud Cluster Provisioning", category: "DevOps & Cloud", account: "Beacon Logistics India", budget: "₹8,65,000", status: "In progress", statusType: "info" },
    { id: "REF-1003", title: "Zero-Trust Compliance Audit", category: "Cybersecurity", account: "Crest Finserv Ltd", budget: "₹15,20,000", status: "Completed", statusType: "success" },
    { id: "REF-1004", title: "UPI Reconciliation Pipeline", category: "FinTech", account: "Delta Mart Retail", budget: "₹4,80,000", status: "Pending", statusType: "warning" },
    { id: "REF-1005", title: "Storefront PWA Optimization", category: "Web Engineering", account: "Echo Ventures", budget: "₹9,30,000", status: "In progress", statusType: "info" }
];

const MockUsersData = [
    { id: "USR-001", name: "Sarah Jenkins", email: "sarah.j@nexusdash.in", role: "Super Admin", status: "Active", joined: "12 Jan 2026", avatar: "SJ" },
    { id: "USR-002", name: "Michael Chang", email: "m.chang@nexusdash.in", role: "Manager", status: "Active", joined: "18 Jan 2026", avatar: "MC" },
    { id: "USR-003", name: "Elena Rostova", email: "elena.r@nexusdash.in", role: "Editor", status: "Active", joined: "24 Jan 2026", avatar: "ER" },
    { id: "USR-004", name: "David Kim", email: "d.kim@nexusdash.in", role: "Developer", status: "Pending", joined: "02 Feb 2026", avatar: "DK" },
    { id: "USR-005", name: "Amara Diallo", email: "amara.d@nexusdash.in", role: "Analyst", status: "Active", joined: "14 Feb 2026", avatar: "AD" },
    { id: "USR-006", name: "Lucas Vance", email: "l.vance@nexusdash.in", role: "Viewer", status: "Inactive", joined: "20 Feb 2026", avatar: "LV" },
    { id: "USR-007", name: "Rachel Adams", email: "r.adams@nexusdash.in", role: "Manager", status: "Active", joined: "01 Mar 2026", avatar: "RA" },
    { id: "USR-008", name: "Vikram Kulkarni", email: "vikram.k@nexusdash.in", role: "Developer", status: "Active", joined: "10 Mar 2026", avatar: "VK" },
    { id: "USR-009", name: "Priya Patel", email: "p.patel@nexusdash.in", role: "Editor", status: "Active", joined: "19 Mar 2026", avatar: "PP" },
    { id: "USR-010", name: "Ananya Iyer", email: "ananya.i@nexusdash.in", role: "Analyst", status: "Pending", joined: "28 Mar 2026", avatar: "AI" }
];

const MockCustomersData = [
    { id: "CUST-501", name: "Apex Global Dynamics", contact: "Mark Foster", email: "mfoster@apexglobal.example", city: "Mumbai", gstin: "27AABCA9011K1Z5", orders: 28, totalSpent: "₹48,50,000", status: "Active" },
    { id: "CUST-502", name: "BlueSky Media Corp", contact: "Jessica Taylor", email: "jtaylor@bluesky.example", city: "Bengaluru", gstin: "29AAACB7412D1ZT", orders: 19, totalSpent: "₹31,20,000", status: "Active" },
    { id: "CUST-503", name: "Cedar Ridge Health", contact: "Dr. Rohan Mehta", email: "rohan@cedarridge.example", city: "Pune", gstin: "27AAACC1122P1Z2", orders: 42, totalSpent: "₹74,90,000", status: "Active" },
    { id: "CUST-504", name: "Dovetail Interiors Ltd", contact: "Clara Oswald", email: "coswald@dovetail.example", city: "Hyderabad", gstin: "36AAACD5501R1Z9", orders: 8, totalSpent: "₹9,40,000", status: "Pending" },
    { id: "CUST-505", name: "Evergreen Logistics", contact: "Robert Shaw", email: "rshaw@evergreen.example", city: "Chennai", gstin: "33AAACE2288F1Z4", orders: 35, totalSpent: "₹56,10,000", status: "Active" },
    { id: "CUST-506", name: "Focal Point Optics", contact: "Neha Sharma", email: "neha@focalpoint.example", city: "Delhi", gstin: "07AAACF6610M1Z1", orders: 3, totalSpent: "₹2,85,000", status: "Inactive" },
    { id: "CUST-507", name: "Garrison Security", contact: "Arjun Nair", email: "arjun@garrison.example", city: "Kochi", gstin: "32AAACG8820H1Z7", orders: 15, totalSpent: "₹22,70,000", status: "Active" },
    { id: "CUST-508", name: "Harbor Freight Systems", contact: "Owen Grady", email: "ogrady@harborfl.example", city: "Ahmedabad", gstin: "24AAACH3345J1Z8", orders: 22, totalSpent: "₹38,40,000", status: "Active" }
];

const MockOrdersData = [
    { id: "ORD-9401", customer: "Apex Global Dynamics", date: "04 Nov 2026", items: 5, total: "₹3,45,000", paymentMethod: "Razorpay UPI", awb: "DLV-88412093", status: "Completed" },
    { id: "ORD-9402", customer: "BlueSky Media Corp", date: "04 Nov 2026", items: 2, total: "₹1,28,000", paymentMethod: "Cashfree NEFT", awb: "SHP-44109281", status: "Processing" },
    { id: "ORD-9403", customer: "Cedar Ridge Health", date: "03 Nov 2026", items: 8, total: "₹6,92,000", paymentMethod: "Corporate Net-30", awb: "BLD-99210445", status: "Completed" },
    { id: "ORD-9404", customer: "Dovetail Interiors Ltd", date: "03 Nov 2026", items: 1, total: "₹45,000", paymentMethod: "PhonePe Business", awb: "Pending", status: "Pending" },
    { id: "ORD-9405", customer: "Evergreen Logistics", date: "02 Nov 2026", items: 4, total: "₹2,10,000", paymentMethod: "Stripe Intl Card", awb: "DHL-77120311", status: "Completed" },
    { id: "ORD-9406", customer: "Focal Point Optics", date: "01 Nov 2026", items: 1, total: "₹32,000", paymentMethod: "Cash on Delivery", awb: "Cancelled", status: "Cancelled" },
    { id: "ORD-9407", customer: "Garrison Security", date: "01 Nov 2026", items: 6, total: "₹4,85,000", paymentMethod: "Razorpay NetBanking", awb: "DLV-55019283", status: "Completed" },
    { id: "ORD-9408", customer: "Harbor Freight Systems", date: "31 Oct 2026", items: 3, total: "₹1,75,000", paymentMethod: "Paytm PG", awb: "SHP-33102944", status: "Processing" }
];

const MockCategoriesData = [
    { id: "CAT-01", type: "Product", name: "Hardware & Networking", slug: "hardware-networking", parent: "Root", count: 24, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Enterprise Hardware & Gateways - Nexus Dash | nexusdash.in", seoDesc: "High-throughput commercial networking hardware and routers with GST billing." },
    { id: "CAT-02", type: "Product", name: "SaaS & Cloud Licenses", slug: "saas-cloud-licenses", parent: "Root", count: 18, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Cloud Analytics & Seat Licenses - Nexus Dash | nexusdash.in", seoDesc: "Instant digital activation seats and enterprise telemetry subscriptions." },
    { id: "CAT-03", type: "Product", name: "Security Appliances", slug: "security-appliances", parent: "Root", count: 14, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Zero-Trust Security Keys & Firewalls - Nexus Dash | nexusdash.in", seoDesc: "FIPS certified hardware keys and zero-trust appliances." },
    { id: "CAT-04", type: "Blog", name: "Announcements", slug: "announcements", parent: "Journal", count: 12, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Official Releases & Product Announcements - Nexus Dash | nexusdash.in", seoDesc: "Release roadmaps, platform updates, and company news." },
    { id: "CAT-05", type: "Blog", name: "Engineering", slug: "engineering", parent: "Journal", count: 19, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Distributed Engineering & Security Guides - Nexus Dash | nexusdash.in", seoDesc: "Deep-dive architecture guides, multi-tenant hardening, and benchmarks." },
    { id: "CAT-06", type: "Blog", name: "Architecture & DevOps", slug: "architecture-devops", parent: "Journal", count: 15, image: "assets/images/product-placeholder.svg", active: true, seoTitle: "Cloud Architecture & Core Web Vitals - Nexus Dash | nexusdash.in", seoDesc: "Event-driven infrastructure, sharding, and Core Web Vitals handbooks." }
];

const MockProductsData = [
    {
        id: "PRD-101",
        name: "Enterprise Gateway Hub",
        slug: "enterprise-gateway-hub",
        brand: "Nexus Hardware",
        sku: "EGH-2000",
        hsn: "85176290",
        category: "Hardware & Networking",
        price: "₹41,999",
        numericPrice: 41999,
        mrp: 49999,
        cost: 28500,
        gstRate: 18,
        stock: 64,
        lowStockThreshold: 15,
        weightKg: "2.4",
        dimensions: "32 × 22 × 6 cm",
        stockStatus: "In Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "Enterprise Gateway Hub front chassis",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "Enterprise Gateway Hub front chassis", isPrimary: true },
            { url: "assets/images/product-placeholder.svg", alt: "Rear dual-PSU ports view", isPrimary: false }
        ],
        variants: [
            { label: "Standard 10Gbps (Space Grey)", sku: "EGH-2000-STD", stock: 44, priceDiff: 0 },
            { label: "Pro Dual-PSU (Matte Black)", sku: "EGH-2000-PRO", stock: 20, priceDiff: 6000 }
        ],
        seoTitle: "Enterprise Gateway Hub - Nexus Dash | nexusdash.in",
        seoDesc: "Buy Enterprise Gateway Hub (HSN 85176290) for high-throughput multi-branch routing with 18% GST credit and pan-India courier shipping.",
        description: "<p>Heavy-duty rackmount communication hub engineered for high-throughput Indian & global enterprise branch networks with dual-WAN failover.</p>"
    },
    {
        id: "PRD-102",
        name: "Cloud Analytics Seat License",
        slug: "cloud-analytics-seat-license",
        brand: "Nexus Cloud",
        sku: "CAS-LIC",
        hsn: "998314",
        category: "SaaS & Cloud Licenses",
        price: "₹7,499",
        numericPrice: 7499,
        mrp: 8999,
        cost: 1200,
        gstRate: 18,
        stock: 1200,
        lowStockThreshold: 50,
        weightKg: "0.0",
        dimensions: "Digital Delivery",
        stockStatus: "In Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "Cloud Analytics License Activation Card",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "Cloud Analytics License Activation Card", isPrimary: true }
        ],
        variants: [
            { label: "Annual Single Seat", sku: "CAS-LIC-1Y", stock: 800, priceDiff: 0 },
            { label: "Team 5-Seat Pack", sku: "CAS-LIC-5Y", stock: 400, priceDiff: 26000 }
        ],
        seoTitle: "Cloud Analytics Seat License - Nexus Dash | nexusdash.in",
        seoDesc: "Instant digital SaaS license for real-time behavioral funnel analysis and automated GST reporting.",
        description: "<p>Annual individual user seat for deep behavioral analysis, funnel attribution, and automated reporting.</p>"
    },
    {
        id: "PRD-103",
        name: "Smart IoT Sensor Node",
        slug: "smart-iot-sensor-node",
        brand: "Nexus Telemetry",
        sku: "SIS-N10",
        hsn: "90318000",
        category: "Hardware & Networking",
        price: "₹10,499",
        numericPrice: 10499,
        mrp: 12999,
        cost: 6800,
        gstRate: 18,
        stock: 12,
        lowStockThreshold: 15,
        weightKg: "0.45",
        dimensions: "11 × 11 × 4 cm",
        stockStatus: "Low Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "Smart IoT Environmental Sensor Node",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "Smart IoT Environmental Sensor Node", isPrimary: true }
        ],
        variants: [
            { label: "Wi-Fi + BLE 5.3 Edition", sku: "SIS-N10-WF", stock: 12, priceDiff: 0 }
        ],
        seoTitle: "Smart IoT Sensor Node - Nexus Dash | nexusdash.in",
        seoDesc: "Low-power industrial wireless sensor node for cold-chain, warehouse humidity, and environmental telemetry.",
        description: "<p>Ultra-low power wireless sensor for cold-chain warehouse environmental and real-time telemetry monitoring.</p>"
    },
    {
        id: "PRD-104",
        name: "Security Hardened FIDO2 Key",
        slug: "security-hardened-fido2-key",
        brand: "Nexus Security",
        sku: "SHD-KEY",
        hsn: "85235100",
        category: "Security Appliances",
        price: "₹5,499",
        numericPrice: 5499,
        mrp: 6499,
        cost: 3400,
        gstRate: 18,
        stock: 0,
        lowStockThreshold: 20,
        weightKg: "0.08",
        dimensions: "5 × 2 × 1 cm",
        stockStatus: "Out of Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "FIDO2 USB-C Hardware Security Key",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "FIDO2 USB-C Hardware Security Key", isPrimary: true }
        ],
        variants: [
            { label: "USB-C + NFC Key", sku: "SHD-KEY-C", stock: 0, priceDiff: 0 }
        ],
        seoTitle: "Security Hardened FIDO2 Key - Nexus Dash | nexusdash.in",
        seoDesc: "FIPS compliant USB-C + NFC hardware security key for zero-trust SSO authentication.",
        description: "<p>FIPS-compliant hardware security key for passwordless zero-trust authentication across admin portals.</p>"
    },
    {
        id: "PRD-105",
        name: "Managed Backup NAS Appliance",
        slug: "managed-backup-nas-appliance",
        brand: "Nexus Storage",
        sku: "MBA-4TB",
        hsn: "84717020",
        category: "Security Appliances",
        price: "₹62,500",
        numericPrice: 62500,
        mrp: 72000,
        cost: 44000,
        gstRate: 18,
        stock: 28,
        lowStockThreshold: 10,
        weightKg: "4.8",
        dimensions: "26 × 20 × 18 cm",
        stockStatus: "In Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "4TB Encrypted NAS Backup Appliance",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "4TB Encrypted NAS Backup Appliance", isPrimary: true }
        ],
        variants: [
            { label: "4TB Dual-Mirror", sku: "MBA-4TB-M", stock: 20, priceDiff: 0 },
            { label: "8TB Enterprise RAID", sku: "MBA-8TB-R", stock: 8, priceDiff: 18000 }
        ],
        seoTitle: "Managed Backup NAS Appliance - Nexus Dash | nexusdash.in",
        seoDesc: "Self-healing AES-256 encrypted NAS storage appliance with automated cloud snapshot syncing.",
        description: "<p>Self-healing on-premise encrypted storage node with automated immutable cloud mirroring.</p>"
    },
    {
        id: "PRD-106",
        name: "Developer API Pro Subscription",
        slug: "developer-api-pro-subscription",
        brand: "Nexus Cloud",
        sku: "API-PRO",
        hsn: "998314",
        category: "SaaS & Cloud Licenses",
        price: "₹12,499",
        numericPrice: 12499,
        mrp: 14999,
        cost: 2100,
        gstRate: 18,
        stock: 999,
        lowStockThreshold: 25,
        weightKg: "0.0",
        dimensions: "Cloud API Access",
        stockStatus: "In Stock",
        image: "assets/images/product-placeholder.svg",
        alt: "Developer API Pro Subscription Tier",
        gallery: [
            { url: "assets/images/product-placeholder.svg", alt: "Developer API Pro Subscription Tier", isPrimary: true }
        ],
        variants: [
            { label: "1M Requests / Month", sku: "API-PRO-1M", stock: 999, priceDiff: 0 }
        ],
        seoTitle: "Developer API Pro Subscription - Nexus Dash | nexusdash.in",
        seoDesc: "Unlimited rate limits, Razorpay/Shiprocket webhook relay, and sub-50ms SLA guarantee.",
        description: "<p>High-throughput API gateway with priority webhooks, sandbox replay, and sub-second SLA guarantee.</p>"
    }
];

const MockContentPostsData = [
    { id: "POST-01", title: "Q4 E-Commerce & GEO Roadmap for Indian Brands", slug: "q4-ecommerce-geo-roadmap", author: "Sarah Jenkins", category: "Announcements", tags: "GEO, E-Commerce, Roadmap", status: "Published", views: "3,420", date: "02 Nov 2026", readingTime: "5 min read", image: "assets/images/product-placeholder.svg", seoTitle: "Q4 E-Commerce & GEO Roadmap - Nexus Dash | nexusdash.in", seoDesc: "Discover how structured JSON-LD @graph and INR GST workflows power faster D2C growth.", body: "<p>We are thrilled to launch our Q4 enterprise suite tailored for high-scale Indian and international storefronts with GST invoicing, multi-gateway UPI routing, and AI search GEO schema.</p>" },
    { id: "POST-02", title: "Security Best Practices for Multi-Tenant Storefronts", slug: "security-best-practices-multi-tenant", author: "David Kim", category: "Engineering", tags: "Security, Hardening, 410", status: "Published", views: "2,150", date: "28 Oct 2026", readingTime: "7 min read", image: "assets/images/product-placeholder.svg", seoTitle: "Security Best Practices for Storefronts - Nexus Dash | nexusdash.in", seoDesc: "Harden Apache & Nginx directories, enforce HTTPS 301 canonicals, and isolate tenant schemas.", body: "<p>Securing multi-tenant commerce requires strict directory protection (Options -Indexes), sandboxed browser API checks, and zero-trust validation at every boundary.</p>" },
    { id: "POST-03", title: "Zero CLS & Core Web Vitals Checklist for Retail UX", slug: "zero-cls-core-web-vitals-checklist", author: "Michael Chang", category: "Architecture & DevOps", tags: "CWV, LCP, Performance", status: "Draft", views: "0", date: "25 Oct 2026", readingTime: "6 min read", image: "assets/images/product-placeholder.svg", seoTitle: "Zero CLS & Core Web Vitals Checklist - Nexus Dash | nexusdash.in", seoDesc: "Achieve sub-1.5s LCP and 0.000 CLS using fetchpriority=high, transform: translate3d, and pinned CDNs.", body: "<p>Learn how to eliminate cumulative layout shifts completely across product grids, floating CTAs, and modal sheets.</p>" },
    { id: "POST-04", title: "Integrating Razorpay UPI & Shiprocket Webhooks cleanly", slug: "integrating-razorpay-upi-shiprocket", author: "Elena Rostova", category: "Engineering", tags: "Razorpay, Shiprocket, Webhooks", status: "Published", views: "1,890", date: "15 Oct 2026", readingTime: "8 min read", image: "assets/images/product-placeholder.svg", seoTitle: "Razorpay & Shiprocket Integration Guide - Nexus Dash | nexusdash.in", seoDesc: "Production webhook verification, automatic AWB generation, and GST tax invoice reconciliation.", body: "<p>Step-by-step pattern for signature-verified payment capture and instant courier manifest sync.</p>" },
    { id: "POST-05", title: "Implementing Dynamic /llms.txt & Schema @graph for AI Search", slug: "implementing-llms-txt-schema-graph", author: "Amara Diallo", category: "Architecture & DevOps", tags: "GEO, llms.txt, JSON-LD", status: "Published", views: "2,640", date: "08 Oct 2026", readingTime: "4 min read", image: "assets/images/product-placeholder.svg", seoTitle: "Dynamic /llms.txt & Schema @graph Guide - Nexus Dash | nexusdash.in", seoDesc: "Help ChatGPT, Claude, and Perplexity understand your catalog and official entity identity.", body: "<p>Make your e-commerce brand authoritative across AI engines with disambiguated Organization and Product schemas.</p>" },
    { id: "POST-06", title: "Indian Consumer Protection E-Commerce Policy Templates", slug: "indian-consumer-protection-ecommerce-policies", author: "Priya Patel", category: "Announcements", tags: "Compliance, Policies, India", status: "Draft", views: "0", date: "02 Oct 2026", readingTime: "5 min read", image: "assets/images/product-placeholder.svg", seoTitle: "E-Commerce Policy Compliance Guide - Nexus Dash | nexusdash.in", seoDesc: "Mandatory Refund, Grievance Officer, Privacy, and Shipping disclosures for online brands.", body: "<p>Pre-vetted templates covering grievance officer SLA, GST disclosures, and transparent return timelines.</p>" }
];

const MockCouponsData = [
    { id: "CPN-01", code: "WELCOME20", type: "Percentage", discount: "20%", value: 20, minOrder: "₹999", maxCap: "₹1,500", used: 342, limit: 1000, expiry: "31 Dec 2026", active: true, desc: "Flat 20% off first store order above ₹999." },
    { id: "CPN-02", code: "DIWALI500", type: "Flat INR", discount: "₹500", value: 500, minOrder: "₹2,999", maxCap: "₹500", used: 488, limit: 500, expiry: "20 Nov 2026", active: true, desc: "Festive instant ₹500 cash discount on hardware orders." },
    { id: "CPN-03", code: "UPIINSTANT", type: "Percentage", discount: "10%", value: 10, minOrder: "₹1,499", maxCap: "₹750", used: 190, limit: 800, expiry: "30 Jan 2027", active: true, desc: "Extra 10% instant savings via Razorpay / PhonePe UPI." },
    { id: "CPN-04", code: "FREESHIP", type: "Free Shipping", discount: "100% Ship", value: 0, minOrder: "₹499", maxCap: "₹250", used: 615, limit: 2000, expiry: "31 Mar 2027", active: true, desc: "Free pan-India Delhivery / Bluedart courier delivery." },
    { id: "CPN-05", code: "B2BBULK15", type: "Percentage", discount: "15%", value: 15, minOrder: "₹25,000", maxCap: "₹12,000", used: 41, limit: 200, expiry: "31 Dec 2026", active: false, desc: "Corporate GSTIN bulk order tier rebate." },
    { id: "CPN-06", code: "SAVE250", type: "Flat INR", discount: "₹250", value: 250, minOrder: "₹1,200", maxCap: "₹250", used: 112, limit: 600, expiry: "15 Dec 2026", active: true, desc: "Win-back cart abandonment recovery coupon." }
];

const MockTaxSlabsData = [
    { id: "TAX-01", name: "GST 18% Standard", rate: 18, cgst: 9, sgst: 9, igst: 18, hsnGroup: "IT Hardware, Cloud SaaS & Enterprise Services", isDefault: true, active: true },
    { id: "TAX-02", name: "GST 12% Business", rate: 12, cgst: 6, sgst: 6, igst: 12, hsnGroup: "Networking Components & Accessories", isDefault: false, active: true },
    { id: "TAX-03", name: "GST 5% Essential", rate: 5, cgst: 2.5, sgst: 2.5, igst: 5, hsnGroup: "Print Manuals, Essentials & Apparel", isDefault: false, active: true },
    { id: "TAX-04", name: "GST 28% Luxury", rate: 28, cgst: 14, sgst: 14, igst: 28, hsnGroup: "Premium Appliances & Digital Displays", isDefault: false, active: true },
    { id: "TAX-05", name: "0% GST Exempt", rate: 0, cgst: 0, sgst: 0, igst: 0, hsnGroup: "Zero-Rated Exports & Exempt Services", isDefault: false, active: true }
];

const MockTaxConfig = {
    gstin: "27AABCU9603R1ZM",
    legalName: "Online Growth Hub Pvt. Ltd.",
    stateCode: "27 - Maharashtra",
    priceMode: "inclusive",
    invoicePrefix: "INV-2026-",
    sellerAddress: "Level 8, Trade Tower BKC, Bandra East, Mumbai, Maharashtra 400051",
    enableReverseCharge: false
};

const MockInvoicesData = [
    { id: "INV-2026-1001", orderId: "ORD-9401", customer: "Apex Global Dynamics", gstin: "27AABCA9011K1Z5", subtotal: 292373, tax: 52627, total: 345000, gstRate: 18, taxType: "CGST 9% + SGST 9%", gateway: "Razorpay UPI", awb: "DLV-88412093", courier: "Delhivery Air", date: "04 Nov 2026", weight: "2.4 kg", pin: "400001", address: "Plot 18, MIDC Andheri East, Mumbai, MH 400093", status: "Paid" },
    { id: "INV-2026-1002", orderId: "ORD-9402", customer: "BlueSky Media Corp", gstin: "29AAACB7412D1ZT", subtotal: 108475, tax: 19525, total: 128000, gstRate: 18, taxType: "IGST 18%", gateway: "Cashfree NEFT", awb: "SHP-44109281", courier: "Shiprocket", date: "04 Nov 2026", weight: "1.8 kg", pin: "560001", address: "14th Floor, MG Road Tech Park, Bengaluru, KA 560001", status: "Paid" },
    { id: "INV-2026-1003", orderId: "ORD-9403", customer: "Cedar Ridge Health", gstin: "27AAACC1122P1Z2", subtotal: 586441, tax: 105559, total: 692000, gstRate: 18, taxType: "CGST 9% + SGST 9%", gateway: "Corporate Net-30", awb: "BLD-99210445", courier: "Blue Dart", date: "03 Nov 2026", weight: "6.2 kg", pin: "411001", address: "Tower 4, Koregaon Park, Pune, MH 411001", status: "Paid" },
    { id: "INV-2026-1004", orderId: "ORD-9404", customer: "Dovetail Interiors Ltd", gstin: "36AAACD5501R1Z9", subtotal: 38136, tax: 6864, total: 45000, gstRate: 18, taxType: "IGST 18%", gateway: "PhonePe Business", awb: "NXS-44109920", courier: "Delhivery Surface", date: "03 Nov 2026", weight: "3.1 kg", pin: "500081", address: "Cyber Towers Rd, HITEC City, Hyderabad, TS 500081", status: "Pending" },
    { id: "INV-2026-1005", orderId: "ORD-9405", customer: "Evergreen Logistics", gstin: "33AAACE2288F1Z4", subtotal: 177966, tax: 32034, total: 210000, gstRate: 18, taxType: "IGST 18%", gateway: "Stripe Intl", awb: "DHL-77120311", courier: "DHL Express", date: "02 Nov 2026", weight: "4.5 kg", pin: "600002", address: "Spencer Plaza Wing B, Mount Road, Chennai, TN 600002", status: "Paid" },
    { id: "INV-2026-1006", orderId: "ORD-9407", customer: "Garrison Security", gstin: "32AAACG8820H1Z7", subtotal: 411017, tax: 73983, total: 485000, gstRate: 18, taxType: "IGST 18%", gateway: "Razorpay NetBanking", awb: "DLV-55019283", courier: "Delhivery Surface", date: "01 Nov 2026", weight: "5.0 kg", pin: "682001", address: "Infopark Phase 2, Kakkanad, Kochi, KL 682030", status: "Paid" }
];

const MockShippingPartnersData = [
    { id: "SHP-01", name: "Shiprocket Aggregator", region: "India & 220+ Countries", modes: "Air, Surface, Hyperlocal", pickupPin: "400001", baseRate: "₹45", codSupported: true, active: true, webhook: "https://api.nexusdash.in/webhooks/shiprocket", description: "Automated multi-courier AWB allocation across 29,000+ Indian pin codes with NDR automation." },
    { id: "SHP-02", name: "Delhivery Direct", region: "Pan-India Express", modes: "Air Express & Heavy Freight", pickupPin: "400001", baseRate: "₹52", codSupported: true, active: true, webhook: "https://api.nexusdash.in/webhooks/delhivery", description: "Direct B2C & B2B Part-Truckload express logistics with next-day metro SLA." },
    { id: "SHP-03", name: "Blue Dart Aviation", region: "India Metro Priority", modes: "Priority Air & Dart Plus", pickupPin: "400001", baseRate: "₹78", codSupported: true, active: true, webhook: "https://api.nexusdash.in/webhooks/bluedart", description: "Time-definite next-morning aviation delivery for high-value electronics." },
    { id: "SHP-04", name: "DTDC Express", region: "Tier-2 & Tier-3 Towns", modes: "Surface & Lite", pickupPin: "400001", baseRate: "₹42", codSupported: true, active: false, webhook: "https://api.nexusdash.in/webhooks/dtdc", description: "Cost-effective regional coverage across semi-urban pin codes." },
    { id: "SHP-05", name: "DHL Express Worldwide", region: "International (220+ Nations)", modes: "International Priority Air", pickupPin: "400001", baseRate: "₹1,450", codSupported: false, active: true, webhook: "https://api.nexusdash.in/webhooks/dhl", description: "DDP/DDU customs-cleared international cross-border shipping in 3–5 days." },
    { id: "SHP-06", name: "FedEx International Connect", region: "North America, EU & APAC", modes: "International Economy/Priority", pickupPin: "400001", baseRate: "₹1,620", codSupported: false, active: false, webhook: "https://api.nexusdash.in/webhooks/fedex", description: "Commercial air freight and cross-border D2C parcel fulfillment." }
];

const MockShippingZonesData = [
    { id: "ZN-01", zone: "Within City (Same Metro)", states: "Mumbai / MMR Pincodes", weightRate: "₹40 / kg", freeAbove: "₹499", codFee: "₹35", eta: "24 Hours" },
    { id: "ZN-02", zone: "Regional Zone (West India)", states: "MH, GJ, GA, MP", weightRate: "₹65 / kg", freeAbove: "₹999", codFee: "₹49", eta: "1–2 Days" },
    { id: "ZN-03", zone: "National Metro & Rest of India", states: "All 28 States & 8 UTs", weightRate: "₹89 / kg", freeAbove: "₹1,499", codFee: "₹59", eta: "3–5 Days" },
    { id: "ZN-04", zone: "International Cross-Border", states: "US, UK, EU, UAE, SG, AU", weightRate: "₹1,450 / kg", freeAbove: "₹25,000", codFee: "N/A", eta: "4–7 Days" }
];

const MockPaymentGatewaysData = [
    { id: "PG-01", name: "Razorpay", region: "India", methods: "UPI, RuPay, Cards, NetBanking, EMI", currencies: "INR (₹), USD, EUR", fee: "2.0% + GST (0% RuPay/UPI)", mode: "Live", keyId: "rzp_live_89Kx2a9L1Pq7M", active: true, description: "Primary Indian full-stack payment gateway with Instant Settlements & Auto-Reconciliation." },
    { id: "PG-02", name: "Cashfree Payments", region: "India", methods: "UPI Intent, Payouts, NetBanking", currencies: "INR (₹), USD", fee: "1.95% + GST", mode: "Live", keyId: "CF_LIVE_48290184", active: true, description: "High-success UPI Intent & automated vendor split payouts." },
    { id: "PG-03", name: "PhonePe Business PG", region: "India", methods: "PhonePe App, UPI Collect, Cards", currencies: "INR (₹)", fee: "1.85% + GST", mode: "Sandbox", keyId: "PGTESTPAYUAT", active: false, description: "Direct zero-redirection UPI checkout optimized for mobile conversions." },
    { id: "PG-04", name: "Paytm Payment Gateway", region: "India", methods: "Paytm Wallet, UPI, Postpaid, Cards", currencies: "INR (₹)", fee: "1.99% + GST", mode: "Live", keyId: "NEXUS_MID_2026", active: true, description: "Trusted wallet + UPI Stack with native subscription billing." },
    { id: "PG-05", name: "Cash on Delivery (COD)", region: "India", methods: "Cash / Courier QR Pay on Delivery", currencies: "INR (₹)", fee: "₹49 Courier Handling", mode: "Live", keyId: "COD_MAX_50000", active: true, description: "Pay-at-doorstep with OTP/IVR order confirmation up to ₹50,000." },
    { id: "PG-06", name: "Stripe Global", region: "International", methods: "Visa, Mastercard, Amex, Apple Pay", currencies: "INR, USD, EUR, GBP, SGD", fee: "2.9% + ₹25", mode: "Live", keyId: "pk_live_51Nx92AbC8", active: true, description: "Cross-border global card acquiring with 3D Secure 2 compliance." }
];

const MockPoliciesData = [
    { id: "POL-01", title: "Privacy Policy", slug: "/privacy-policy", category: "Data & IT Act", updated: "04 Nov 2026", active: true, summary: "Covers DPDPA India & GDPR personal data collection, cookie consent, and encryption.", content: "<h2>Privacy Policy</h2><p>Online Growth Hub Pvt. Ltd. (nexusdash.in) respects your privacy in strict compliance with India's Digital Personal Data Protection Act and GDPR.</p><p>Payment credentials are processed exclusively via PCI-DSS Level 1 gateways (Razorpay, Cashfree, Stripe) and never stored in plaintext.</p>" },
    { id: "POL-02", title: "Terms & Conditions", slug: "/terms-and-conditions", category: "Legal Contract", updated: "01 Nov 2026", active: true, summary: "Governs platform usage, GST invoicing, B2B SLAs, and governing jurisdiction.", content: "<h2>Terms & Conditions</h2><p>By accessing nexusdash.in, you agree to abide by commercial purchasing terms governed under Mumbai, India jurisdiction.</p>" },
    { id: "POL-03", title: "Return & Refund Policy", slug: "/refund-cancellation-policy", category: "E-Commerce Rules", updated: "28 Oct 2026", active: true, summary: "7-day unopened return guarantee and 3–5 business day UPI/card refund SLA.", content: "<h2>Return & Refund Policy</h2><p>Eligible hardware items may be returned within 7 days of delivery. Refunds credit automatically to your original UPI ID, bank account, or card within 3–5 working days.</p>" },
    { id: "POL-04", title: "Shipping & Delivery Policy", slug: "/shipping-delivery-policy", category: "Logistics SLA", updated: "22 Oct 2026", active: true, summary: "Same-day dispatch before 4 PM IST and live AWB tracking via Delhivery/Blue Dart/DHL.", content: "<h2>Shipping & Delivery Policy</h2><p>Orders placed before 4:00 PM IST dispatch the same business day. Free shipping applies on prepaid Indian orders above ₹1,499.</p>" },
    { id: "POL-05", title: "Grievance Officer Disclosure", slug: "/grievance-redressal", category: "India Consumer Act 2020", updated: "15 Oct 2026", active: true, summary: "Mandatory Grievance Redressal Officer contact with 48-hour acknowledgment SLA.", content: "<h2>Grievance Redressal Officer</h2><p>Pursuant to Consumer Protection (E-Commerce) Rules, 2020: Reach our Grievance Officer at grievance@nexusdash.in or +91 9032666855. Tickets are acknowledged within 48 hours and resolved within 30 days.</p>" },
    { id: "POL-06", title: "Cookie & AI Discovery Policy", slug: "/cookie-policy", category: "Privacy & AI", updated: "10 Oct 2026", active: true, summary: "Explains essential theme/cart storage and transparent /llms.txt AI indexing.", content: "<p>We use local storage solely for theme preferences and session integrity without third-party invasive tracking pixels.</p>" }
];

const MockGoneUrlsData = [
    { id: "GNE-01", path: "/old-promo-2024", reason: "Expired Diwali 2024 landing page", added: "12 Oct 2026", hits: 148 },
    { id: "GNE-02", path: "/legacy-checkout.php", reason: "Retired insecure PHP endpoint", added: "20 Oct 2026", hits: 89 },
    { id: "GNE-03", path: "/spam-catalog-export", reason: "Spam index cleanup for Google Search", added: "01 Nov 2026", hits: 312 }
];

const MockMessagesData = {
    conversations: [
        { id: "MSG-1", name: "Sarah Jenkins", role: "Super Admin", email: "sarah.j@nexusdash.in", avatar: "SJ", lastMessage: "Let's review the GST settlement report before noon.", time: "10:32 AM", unread: 2 },
        { id: "MSG-2", name: "Apex Global Dynamics", role: "Enterprise Client", email: "mfoster@apexglobal.example", avatar: "AG", lastMessage: "UPI settlement for INV-2026-1001 completed.", time: "Yesterday", unread: 0 },
        { id: "MSG-3", name: "Michael Chang", role: "Manager", email: "m.chang@nexusdash.in", avatar: "MC", lastMessage: "Delhivery AWB pickup manifest synced.", time: "Nov 03", unread: 0 },
        { id: "MSG-4", name: "Elena Rostova", role: "Editor", email: "elena.r@nexusdash.in", avatar: "ER", lastMessage: "Can you review the GEO @graph blog post?", time: "Nov 01", unread: 0 }
    ],
    threads: {
        "MSG-1": [
            { id: "th-1", sender: "Sarah Jenkins", avatar: "SJ", isMe: false, time: "10:15 AM", text: "Good morning! Did you get a chance to verify Razorpay UPI settlement rates?" },
            { id: "th-2", sender: "Admin User", avatar: "AU", isMe: true, time: "10:20 AM", text: "Yes, zero MDR is active on RuPay/UPI and webhook latency is under 45ms." },
            { id: "th-3", sender: "Sarah Jenkins", avatar: "SJ", isMe: false, time: "10:32 AM", text: "Great news. Let's review the GST settlement report before noon." }
        ],
        "MSG-2": [
            { id: "th-201", sender: "Apex Global Dynamics", avatar: "AG", isMe: false, time: "Yesterday, 2:10 PM", text: "Hi team, we just paid ₹3,45,000 via Razorpay UPI for INV-2026-1001." },
            { id: "th-202", sender: "Admin User", avatar: "AU", isMe: true, time: "Yesterday, 2:45 PM", text: "Thank you! GST Tax Invoice is marked Paid and Delhivery AWB DLV-88412093 is scheduled." }
        ],
        "MSG-3": [
            { id: "th-301", sender: "Michael Chang", avatar: "MC", isMe: false, time: "Nov 03, 9:05 AM", text: "Shiprocket + Delhivery webhook retry queue finished cleanly." },
            { id: "th-302", sender: "Admin User", avatar: "AU", isMe: true, time: "Nov 03, 9:18 AM", text: "Awesome work! AWB generation dropped to 300ms." }
        ],
        "MSG-4": [
            { id: "th-401", sender: "Elena Rostova", avatar: "ER", isMe: false, time: "Nov 01, 4:20 PM", text: "Can you review the GEO JSON-LD article in the Blog Studio when free?" }
        ]
    },
    thread: [
        { id: "th-1", sender: "Sarah Jenkins", avatar: "SJ", isMe: false, time: "10:15 AM", text: "Good morning! Did you get a chance to verify Razorpay UPI settlement rates?" },
        { id: "th-2", sender: "Admin User", avatar: "AU", isMe: true, time: "10:20 AM", text: "Yes, zero MDR is active on RuPay/UPI and webhook latency is under 45ms." },
        { id: "th-3", sender: "Sarah Jenkins", avatar: "SJ", isMe: false, time: "10:32 AM", text: "Great news. Let's review the GST settlement report before noon." }
    ]
};

const MockTasksData = {
    todo: [
        { id: "TSK-101", title: "Verify GSTIN B2B invoice webhook sync", category: "Billing", priority: "High", dueDate: "08 Nov 2026" },
        { id: "TSK-102", title: "Audit Razorpay & Cashfree signature verification", category: "Payments", priority: "Medium", dueDate: "12 Nov 2026" },
        { id: "TSK-103", title: "Submit /llms.txt & sitemap to search consoles", category: "SEO / GEO", priority: "Low", dueDate: "15 Nov 2026" }
    ],
    in_progress: [
        { id: "TSK-201", title: "Optimize Delhivery AWB label barcode print sheet", category: "Shipping", priority: "High", dueDate: "06 Nov 2026" },
        { id: "TSK-202", title: "Add multi-variant INR pricing to Product Studio", category: "Catalog", priority: "Medium", dueDate: "09 Nov 2026" }
    ],
    done: [
        { id: "TSK-301", title: "Convert dashboard KPIs & catalogs to INR default", category: "Release", priority: "Medium", dueDate: "03 Nov 2026" },
        { id: "TSK-302", title: "Pin all cloudflare cdnjs assets & 48px favicons", category: "CWV", priority: "High", dueDate: "02 Nov 2026" }
    ]
};

const MockCampaignsData = [
    { id: "CMP-01", name: "Festive Diwali Hardware Promo", channel: "Email & WhatsApp", audience: "18,400 buyers", conversion: "4.8%", budget: "₹95,000", active: true, body: "<p>Check out our festive product line with DIWALI500 instant ₹500 discount.</p>" },
    { id: "CMP-02", name: "Enterprise GST Buyer Retargeting", channel: "Paid Search", audience: "5,200 visits", conversion: "2.3%", budget: "₹2,40,000", active: true, body: "<p>Re-engage B2B procurement leads with 18% GST input tax credit invoices.</p>" },
    { id: "CMP-03", name: "UPI Zero-Fee Checkout Nudge", channel: "In-App Prompt", audience: "12,100 users", conversion: "11.2%", budget: "₹35,000", active: false, body: "<p>Offer 10% instant UPI cashback via Code UPIINSTANT on Razorpay.</p>" },
    { id: "CMP-04", name: "Year-End Express Shipping Alert", channel: "Email Broadcast", audience: "24,000 users", conversion: "3.1%", budget: "₹18,000", active: true, body: "<p>Same-day Delhivery Air dispatch window notice.</p>" },
    { id: "CMP-05", name: "Annual SaaS Seat Upgrade", channel: "Lifecycle Drip", audience: "6,800 accounts", conversion: "6.4%", budget: "₹75,000", active: true, body: "<p>Save 20% when switching teams to annual INR Cloud Analytics seats.</p>" },
    { id: "CMP-06", name: "Mumbai & Bengaluru B2B Expo", channel: "Event Outreach", audience: "3,150 contacts", conversion: "8.1%", budget: "₹1,65,000", active: false, body: "<p>Exclusive invite to our enterprise commerce showcase.</p>" }
];

const MockAutomationsData = [
    { id: "AUT-01", name: "Welcome & GST Onboarding Mail", trigger: "Customer Registration", action: "Send welcome email + WELCOME20 coupon", active: true, lastRun: "12 mins ago" },
    { id: "AUT-02", name: "Auto Generate AWB on Paid Order", trigger: "Razorpay Payment Captured", action: "Book Shiprocket/Delhivery AWB & GST PDF", active: true, lastRun: "22 mins ago" },
    { id: "AUT-03", name: "COD Order WhatsApp OTP Verify", trigger: "Payment = Cash on Delivery", action: "Send WhatsApp confirm link via API", active: true, lastRun: "1 hour ago" },
    { id: "AUT-04", name: "410 Gone Spam Route Guard", trigger: "Retired URL Hit > 10/hr", action: "Log hit & serve HTTP 410 header", active: true, lastRun: "5 mins ago" },
    { id: "AUT-05", name: "Low Inventory Reorder Alert", trigger: "Stock Level <= Threshold", action: "Notify warehouse & supplier PO", active: true, lastRun: "45 mins ago" },
    { id: "AUT-06", name: "Abandoned Cart ₹250 Win-back", trigger: "Cart Idle > 4 Hours", action: "Dispatch SAVE250 promo reminder", active: false, lastRun: "2 days ago" }
];

const MockIntegrationsData = [
    { id: "INT-01", name: "Razorpay + UPI Relay", category: "Billing", icon: "indian-rupee", connected: true, endpoint: "https://api.razorpay.com/v1/webhooks", description: "Process UPI Intent, RuPay, Credit Cards, and automated GST settlement reconciliation." },
    { id: "INT-02", name: "Shiprocket Courier Mesh", category: "Logistics", icon: "truck", connected: true, endpoint: "https://apiv2.shiprocket.in/v1/external", description: "Auto-sync manifests, 4x6 thermal shipping labels, and live NDR tracking." },
    { id: "INT-03", name: "Cloudflare CDN & WAF", category: "Security", icon: "shield-check", connected: true, endpoint: "https://api.cloudflare.com/client/v4", description: "Enforce 301 HTTPS canonicals, favicon CORS *, and edge caching for LCP < 1.5s." },
    { id: "INT-04", name: "Google Search & GEO Monitor", category: "SEO", icon: "globe", connected: true, endpoint: "https://searchconsole.googleapis.com/v1", description: "Track Core Web Vitals, 410 Gone de-indexing, and /llms.txt AI crawler hits." },
    { id: "INT-05", name: "WhatsApp Business Cloud", category: "Communications", icon: "message-square", connected: false, endpoint: "https://graph.facebook.com/v19.0", description: "Broadcast order tracking AWBs, COD verification OTPs, and invoice PDFs." },
    { id: "INT-06", name: "Zoho Books / Tally Sync", category: "Accounting", icon: "file-spreadsheet", connected: true, endpoint: "https://books.zoho.in/api/v3", description: "Push CGST, SGST, IGST & HSN ledgers automatically at midnight." }
];

const MockReportsData = [
    { id: "RPT-01", category: "Enterprise Hardware", transactions: 420, grossRevenue: 4250000, netProfit: 1480000, date: "2026-10-31" },
    { id: "RPT-02", category: "SaaS Cloud Seats", transactions: 640, grossRevenue: 3193600, netProfit: 2440000, date: "2026-10-31" },
    { id: "RPT-03", category: "Security Appliances", transactions: 120, grossRevenue: 1840000, netProfit: 620000, date: "2026-10-31" },
    { id: "RPT-04", category: "API Overage Billing", transactions: 185, grossRevenue: 925000, netProfit: 780000, date: "2026-10-31" },
    { id: "RPT-05", category: "Enterprise Hardware", transactions: 395, grossRevenue: 3990000, netProfit: 1350000, date: "2026-09-30" },
    { id: "RPT-06", category: "SaaS Cloud Seats", transactions: 580, grossRevenue: 2894200, netProfit: 2180000, date: "2026-09-30" },
    { id: "RPT-07", category: "Security Appliances", transactions: 94, grossRevenue: 1420000, netProfit: 490000, date: "2026-09-30" },
    { id: "RPT-08", category: "API Overage Billing", transactions: 162, grossRevenue: 810000, netProfit: 695000, date: "2026-09-30" }
];

const MockNotificationsData = [
    { id: "NTF-01", title: "INR ₹3,45,000 UPI settlement cleared", category: "Payments", desc: "Razorpay payout UTR 630891042 settled to primary corporate bank.", time: "15m ago", unread: true, type: "success" },
    { id: "NTF-02", title: "Shiprocket pickup scheduled (AWB SHP-44109281)", category: "Logistics", desc: "2 parcels ready at Mumbai Central warehouse for Blue Dart Air.", time: "1h ago", unread: true, type: "info" },
    { id: "NTF-03", title: "Low stock warning: Smart IoT Sensor Node (12 left)", category: "Inventory", desc: "SIS-N10 fell below minimum reorder threshold of 15 units.", time: "3h ago", unread: true, type: "warning" },
    { id: "NTF-04", title: "Monthly GST GSTR-1 ledger exported", category: "Billing", desc: "All October CGST/SGST invoices reconciled cleanly.", time: "Yesterday", unread: false, type: "success" },
    { id: "NTF-05", title: "PerplexityBot & GPTBot indexed /llms.txt", category: "AI GEO", desc: "Dynamic llms.txt & Organization @graph schema fetched with HTTP 200.", time: "2 days ago", unread: false, type: "info" },
    { id: "NTF-06", title: "410 Gone purged retired promo URL hits", category: "Security", desc: "312 legacy hits on /spam-catalog-export served 410 Gone.", time: "3 days ago", unread: false, type: "warning" }
];

const MockTeamData = [
    { id: "TM-01", name: "Sarah Jenkins", email: "sarah.j@nexusdash.in", role: "Super Admin", avatar: "SJ", lastActive: "Just now", status: "Active" },
    { id: "TM-02", name: "Michael Chang", email: "m.chang@nexusdash.in", role: "Manager", avatar: "MC", lastActive: "12m ago", status: "Active" },
    { id: "TM-03", name: "Elena Rostova", email: "elena.r@nexusdash.in", role: "Editor", avatar: "ER", lastActive: "1h ago", status: "Active" },
    { id: "TM-04", name: "David Kim", email: "d.kim@nexusdash.in", role: "Developer", avatar: "DK", lastActive: "Yesterday", status: "Active" },
    { id: "TM-05", name: "Amara Diallo", email: "amara.d@nexusdash.in", role: "Analyst", avatar: "AD", lastActive: "3 days ago", status: "Active" }
];

const MockTemplatesData = [
    { id: "TPL-01", title: "Order Confirmation & GST Tax Invoice", category: "Billing", preview: "Transactional email attaching INR GST tax breakup & Razorpay receipt.", content: "<h2>Order Confirmed!</h2><p>Thank you for your purchase. Your GST Tax Invoice is attached below.</p>" },
    { id: "TPL-02", title: "AWB Courier Tracking Dispatch", category: "Orders", preview: "Automated SMS/Email containing Delhivery/Shiprocket tracking link.", content: "<h2>Package Dispatched!</h2><p>Your parcel has been picked up and is on the way via Express Air.</p>" },
    { id: "TPL-03", title: "Password Reset Security OTP", category: "Security", preview: "Time-limited 6-digit verification code and device IP warning.", content: "<h2>Password Reset Request</h2><p>Enter your 6-digit security verification code within 10 minutes.</p>" },
    { id: "TPL-04", title: "Executive Monthly INR Sales Digest", category: "Reports", preview: "Summary highlighting INR gross volume, net margin & conversion.", content: "<h2>Monthly Performance Summary</h2><p>Here is your store revenue, GST summary, and fulfillment SLA report.</p>" },
    { id: "TPL-05", title: "Abandoned Cart ₹250 Coupon", category: "Email", preview: "Friendly reminder with SAVE250 instant INR checkout discount.", content: "<h2>You left items in your cart!</h2><p>Use code <strong>SAVE250</strong> at checkout to save ₹250 today.</p>" },
    { id: "TPL-06", title: "COD Confirmation IVR Notice", category: "Operations", preview: "Instant confirmation notice sent before dispatching COD shipments.", content: "<h2>Confirm Your COD Order</h2><p>Reply YES or click below to confirm Cash on Delivery dispatch.</p>" }
];
