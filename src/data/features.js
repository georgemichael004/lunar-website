/**
 * Core product capabilities for Lunar ERP homepage.
 * Communicates the 6 fundamental pillars of day-to-day business operations.
 */
export const coreCapabilities = [
  {
    id: "sales",
    title: "Sales",
    description: "Create sales, invoices and receipts while keeping track of payments.",
    iconName: "ShoppingCart",
    tag: "Point of Sale & Invoicing",
    isWide: true,
    mockup: {
      heading: "Today's Sales",
      amount: "UGX 4,850,000",
      subtext: "124 Transactions completed today",
      recent: [
        { label: "Cash Counter 01", value: "UGX 1,420,000", status: "Paid" },
        { label: "Mobile Money (MTN / Airtel)", value: "UGX 2,180,000", status: "Received" },
        { label: "Credit Invoice #1092", value: "UGX 1,250,000", status: "Settled" },
      ],
    },
  },
  {
    id: "inventory",
    title: "Inventory",
    description: "Know what you have in stock, what is moving and what needs attention.",
    iconName: "Package",
    tag: "Stock Control & Alerts",
    mockup: {
      alertLabel: "Low Stock Attention",
      items: [
        { name: "Cement 50kg", qty: "12 left", warning: true },
        { name: "Paint 20L", qty: "7 left", warning: true },
        { name: "Timber 4x2", qty: "84 left", warning: false },
      ],
    },
  },
  {
    id: "finance",
    title: "Finance",
    description: "Keep track of income, expenses, payments and the financial health of your business.",
    iconName: "WalletCards",
    tag: "Cash Flow & Expenses",
    mockup: {
      income: "UGX 12.4M",
      expenses: "UGX 4.2M",
      netProfit: "UGX 8.2M",
      margin: "+66.1% Net Margin",
    },
  },
  {
    id: "customers",
    title: "Customers",
    description: "Keep customer information, transactions and relationships organised in one place.",
    iconName: "Users",
    tag: "Balances & Statements",
    mockup: {
      customerName: "Mukasa General Hardware",
      contact: "+256 701 ••• •••",
      creditLimit: "UGX 2,000,000",
      currentBalance: "UGX 650,000",
      status: "In Good Standing",
    },
  },
  {
    id: "purchasing",
    title: "Purchasing",
    description: "Manage suppliers, purchases and the costs of keeping your business running.",
    iconName: "Truck",
    tag: "Suppliers & Purchase Orders",
    mockup: {
      poNumber: "PO #1042",
      supplier: "Tororo Cement Supplies Ltd",
      itemsCount: "120 Bags (50kg)",
      status: "Delivered & Received",
    },
  },
  {
    id: "reports",
    title: "Reports",
    description: "Turn your business activity into clear information you can use to make decisions.",
    iconName: "ChartNoAxesCombined",
    tag: "Executive Insights",
    isWide: true,
    mockup: {
      period: "This Month's Summary",
      totalRevenue: "UGX 42.8M",
      growth: "+18.4% vs last month",
      breakdown: [
        { name: "Building Supplies", share: "54%", amount: "UGX 23.1M" },
        { name: "Paints & Finishes", share: "28%", amount: "UGX 12.0M" },
        { name: "Tools & Hardware", share: "18%", amount: "UGX 7.7M" },
      ],
    },
  },
];
