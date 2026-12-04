/**
 * Nexus Dash - Enterprise Site, Brand & SEO/GEO Configuration
 * Purpose: Declares application branding, INR default currency, entity disambiguation metadata, and user details.
 */

const SiteConfig = {
    appName: "Nexus Dash",
    appSubtitle: "Enterprise Commerce & Ops",
    brandDomain: "nexusdash.in",
    canonicalOrigin: "https://nexusdash.in",
    legalEntityName: "Online Growth Hub Pvt. Ltd.",
    gstin: "27AABCU9603R1ZM",
    supportEmail: "support@nexusdash.in",
    supportPhone: "+91 9032666855",
    headquarters: "Mumbai, Maharashtra, India",
    statusText: "System healthy",
    currency: "INR",
    currencySymbol: "₹",
    locale: "en-IN",
    seoDefaults: {
        titleSeparator: " - ",
        domainSuffix: " | nexusdash.in",
        robotsAllowAI: true,
        canonicalMode: "non-www"
    },
    currentUser: {
        name: "Admin User",
        initials: "AU",
        role: "Super Admin",
        email: "admin@nexusdash.in"
    }
};
