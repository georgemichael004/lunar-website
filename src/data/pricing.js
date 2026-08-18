/**
 * Pricing tier configurations for Lunar ERP.
 * Conceptual tiers designed to scale with business growth stages without fabricated monetary figures.
 */
export const pricingPlans = [
  {
    id: "start",
    name: "Start",
    badge: "Getting Started",
    tagline: "For businesses getting their operations organised.",
    description: "Essential tools to record sales, track store inventory and keep clear financial records from day one.",
    highlighted: false,
    ctaText: "Get Started",
    ctaVariant: "outline",
    features: [
      "Counter POS & thermal receipt printing",
      "Single-store inventory tracking",
      "Cash & mobile money transaction logging",
      "Customer contact directory",
      "Daily sales & closing summaries",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    badge: "Most Popular",
    tagline: "For businesses managing more customers, products and activity.",
    description: "Connected operations for growing teams that need deeper control over stock, credit and purchasing.",
    highlighted: true,
    ctaText: "Get Started",
    ctaVariant: "primary",
    features: [
      "Multi-store inventory management",
      "Customer credit ledgers & balance limits",
      "Supplier purchasing & purchase orders",
      "Batch & expiry date tracking",
      "Multi-user roles & staff permissions",
      "Real-time profit margin reporting",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    badge: "Expanding Operations",
    tagline: "For businesses with larger teams and more complex operations.",
    description: "Advanced management for multi-branch enterprises, logistics networks and larger operational teams.",
    highlighted: false,
    ctaText: "Get Started",
    ctaVariant: "secondary",
    features: [
      "Multi-branch consolidated reporting",
      "Advanced project & cost center tracking",
      "Departmental budget & approval flows",
      "Custom business workflow configuration",
      "Priority operational support & onboarding",
    ],
  },
];
