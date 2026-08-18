/**
 * Navigation configuration for Lunar ERP.
 */

export const solutionsData = {
  byIndustry: [
    { name: "Retail & Supermarkets", slug: "retail", href: "/solutions/retail", tag: "Supermarkets & Shops" },
    { name: "Pharmacies", slug: "pharmacy", href: "/solutions/pharmacy", tag: "Expiry & Batch Tracking" },
    { name: "Hotels & Restaurants", slug: "hospitality", href: "/solutions/hospitality", tag: "Restaurants, Hotels & Bars" },
    { name: "Schools", slug: "education", href: "/solutions/education", tag: "Schools & Colleges" },
    { name: "Healthcare", slug: "healthcare", href: "/solutions/healthcare", tag: "Clinics & Medical Labs" },
    { name: "Construction", slug: "construction", href: "/solutions/construction", tag: "Contractors & Projects" },
    { name: "Manufacturing", slug: "manufacturing", href: "/solutions/manufacturing", tag: "Factories & Processing" },
    { name: "NGOs", slug: "ngo", href: "/solutions/ngo", tag: "Non-Profits & Grants" },
    { name: "SACCOs", slug: "sacco", href: "/solutions/sacco", tag: "Cooperatives & Micro-credit" },
    { name: "Logistics & Distribution", slug: "logistics", href: "/solutions/logistics", tag: "Transport & Fleets" },
    { name: "Agriculture", slug: "agriculture", href: "/solutions/agriculture", tag: "Farms & Produce Buyers" },
  ],
  byNeed: [
    {
      name: "Point of Sale",
      slug: "point-of-sale",
      href: "/solutions/point-of-sale",
      description: "Fast touch counter sales, receipt printing, and offline checkout.",
    },
    {
      name: "Inventory",
      slug: "inventory",
      href: "/solutions/inventory",
      description: "Real-time stock counts, low-stock alerts, and branch transfers.",
    },
    {
      name: "Accounting",
      slug: "accounting",
      href: "/solutions/accounting",
      description: "Automated P&L, expense tracking, and plain-English financial clarity.",
    },
    {
      name: "Payroll",
      slug: "payroll",
      href: "/solutions/payroll",
      description: "Staff attendance, salary payouts, deductions, and compliant payslips.",
    },
    {
      name: "Customer Management",
      slug: "customer-management",
      href: "/solutions/customer-management",
      description: "Track debtor balances, credit limits, and customer purchase history.",
    },
    {
      name: "Business Reports",
      slug: "business-reports",
      href: "/solutions/business-reports",
      description: "Daily revenue summaries, margin analytics, and trend reports.",
    },
  ],
};

export const mainNavigation = [
  { name: "Features", href: "#features" },
  { name: "Solutions", href: "/solutions", hasDropdown: true },
  { name: "Pricing", href: "#pricing" },
  { name: "Documentation", href: "https://docs.lunarerp.com", isExternal: true },
  { name: "About", href: "/about" },
];

export const footerNavigation = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Get Started", href: "/pricing" },
  ],
  solutions: [
    { name: "Retail & Supermarkets", href: "/solutions/retail" },
    { name: "Pharmacies", href: "/solutions/pharmacy" },
    { name: "Hotels & Restaurants", href: "/solutions/hospitality" },
    { name: "Schools", href: "/solutions/education" },
    { name: "Construction", href: "/solutions/construction" },
    { name: "Healthcare", href: "/solutions/healthcare" },
    { name: "View All Solutions", href: "/solutions" },
  ],
  resources: [
    { name: "Documentation", href: "https://docs.lunarerp.com", isExternal: true },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  account: [
    { name: "Sign In", href: "/login" },
    { name: "Get Started", href: "/pricing" },
  ],
};
