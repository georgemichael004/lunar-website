/**
 * Industry solutions configuration for Lunar ERP.
 * Defines how Lunar adapts its core capabilities to specific commercial sectors.
 */
export const industriesData = [
  {
    name: "Retail & Supermarkets",
    slug: "retail",
    href: "/solutions/retail",
    featured: true,
    description: "Run sales, manage stock and keep track of your business finances from one place.",
    capabilities: ["Fast POS", "Stock Levels", "Purchasing", "Daily P&L"],
    tag: "Multi-Store & POS",
    mockup: {
      title: "Supermarket Counter 02",
      activeCart: "4 Items in Current Basket",
      total: "UGX 68,500",
      items: [
        { name: "Cooking Oil 2L", qty: "1", price: "UGX 22,000" },
        { name: "Sugar 2kg", qty: "2", price: "UGX 19,000" },
        { name: "Washing Soap (Box)", qty: "1", price: "UGX 27,500" },
      ],
      paymentMode: "Mobile Money / Cash",
    },
  },
  {
    name: "Pharmacies",
    slug: "pharmacy",
    href: "/solutions/pharmacy",
    featured: true,
    description: "Manage sales, inventory and day-to-day pharmacy operations with greater control.",
    capabilities: ["Batch & Expiry", "Dispensary POS", "Reorders", "Margin Reports"],
    tag: "Batch & Expiry Control",
    mockup: {
      alertBadge: "Active Batch Monitoring",
      items: [
        { drug: "Amoxicillin 500mg", batch: "Batch #AX-402", expiry: "Exp: Nov 2027", stock: "64 Boxes" },
        { drug: "Paracetamol 500mg", batch: "Batch #PR-118", expiry: "Exp: Mar 2028", stock: "120 Packs" },
      ],
    },
  },
  {
    name: "Hotels & Restaurants",
    slug: "hospitality",
    href: "/solutions/hospitality",
    featured: true,
    description: "Connect bookings, sales, inventory and financial operations in one workspace.",
    capabilities: ["Table POS", "Room Bookings", "Kitchen Orders", "Daily Revenue"],
    tag: "Hospitality Operations",
    mockup: {
      serviceStatus: "Active Service",
      orders: [
        { table: "Table 06 (Terrace)", items: "3 Mains • 2 Drinks", total: "UGX 94,000", status: "In Kitchen" },
        { table: "Room 104 Tab", items: "Dinner & Laundry", total: "UGX 145,000", status: "Billed to Room" },
      ],
    },
  },
  {
    name: "Schools",
    slug: "education",
    href: "/solutions/education",
    featured: true,
    description: "Manage fees, students, staff and school operations from one platform.",
    capabilities: ["Term Fees", "Student Records", "Payroll", "Expense Tracking"],
    tag: "Education Management",
    mockup: {
      term: "Term 2 Fee Collection",
      collectionRate: "88.4% Collected",
      collectedAmount: "UGX 46,200,000",
      pendingAmount: "UGX 6,050,000 (14 Students)",
    },
  },
  {
    name: "Construction",
    slug: "construction",
    href: "/solutions/construction",
    featured: true,
    description: "Keep projects, purchasing, stock, payroll and financial activity organised.",
    capabilities: ["Project Costing", "Material Orders", "Site Payroll", "Supplier Ledger"],
    tag: "Project & Site Logistics",
    mockup: {
      siteName: "Project: Ntinda Commercial Complex",
      materialsDispatched: "400 Bags Cement • 2.5T TMT Steel",
      siteBudgetUsed: "UGX 38.4M / UGX 60.0M (64%)",
    },
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    href: "/solutions/healthcare",
    featured: true,
    description: "Bring patients, billing, inventory and financial operations together.",
    capabilities: ["Patient Billing", "Clinic Stock", "Lab Invoicing", "Cash Reconciliation"],
    tag: "Clinic & Patient Billing",
    mockup: {
      patientFile: "Patient #0492 — Outpatient Clinic",
      services: [
        { service: "Doctor Consultation", fee: "UGX 40,000" },
        { service: "Full Blood Count (Lab)", fee: "UGX 35,000" },
        { service: "Prescription Dispensary", fee: "UGX 48,000" },
      ],
      totalDue: "UGX 123,000 (Insurance / Direct)",
    },
  },
  {
    name: "Manufacturing",
    slug: "manufacturing",
    href: "/solutions/manufacturing",
    featured: false,
    description: "Plan production, track raw materials and monitor unit costs.",
    capabilities: ["Bill of Materials", "Production Runs", "Raw Stock", "Yield Reports"],
  },
  {
    name: "NGOs",
    slug: "ngo",
    href: "/solutions/ngo",
    featured: false,
    description: "Manage donor grants, track field project expenses and generate audit-ready reports.",
    capabilities: ["Grant Tracking", "Budget Lines", "Field Reconciliations", "Audit Reports"],
  },
  {
    name: "SACCOs",
    slug: "sacco",
    href: "/solutions/sacco",
    featured: false,
    description: "Track member savings, loan disbursement schedules and group financial health.",
    capabilities: ["Member Deposits", "Loan Schedules", "Interest Accrual", "General Ledger"],
  },
  {
    name: "Agriculture",
    slug: "agriculture",
    href: "/solutions/agriculture",
    featured: false,
    description: "Monitor harvest yields, manage input purchases and track produce buyer accounts.",
    capabilities: ["Farm Inputs", "Harvest Batches", "Outgrower Accounts", "Sales Ledgers"],
  },
  {
    name: "Logistics & Distribution",
    slug: "logistics",
    href: "/solutions/logistics",
    featured: false,
    description: "Manage warehouse stock, waybills, route dispatch and driver expense logs.",
    capabilities: ["Warehouse Hubs", "Waybill Dispatch", "Trip Expenses", "Fleet Fuel Logs"],
  },
];

export const homepageFeaturedIndustries = industriesData.filter((i) => i.featured);
