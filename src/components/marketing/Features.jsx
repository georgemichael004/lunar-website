"use client";

import Link from "next/link";
import {
  ShoppingCart,
  Package,
  WalletCards,
  Users,
  Truck,
  ChartNoAxesCombined,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Receipt,
  Building2,
  Phone
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { coreCapabilities } from "@/data/features";

// Icon mapping helper
const iconMap = {
  ShoppingCart,
  Package,
  WalletCards,
  Users,
  Truck,
  ChartNoAxesCombined,
};

export default function Features() {
  const salesData = coreCapabilities.find((c) => c.id === "sales");
  const inventoryData = coreCapabilities.find((c) => c.id === "inventory");
  const financeData = coreCapabilities.find((c) => c.id === "finance");
  const customersData = coreCapabilities.find((c) => c.id === "customers");
  const purchasingData = coreCapabilities.find((c) => c.id === "purchasing");
  const reportsData = coreCapabilities.find((c) => c.id === "reports");

  const SalesIcon = iconMap[salesData?.iconName] || ShoppingCart;
  const InventoryIcon = iconMap[inventoryData?.iconName] || Package;
  const FinanceIcon = iconMap[financeData?.iconName] || WalletCards;
  const CustomersIcon = iconMap[customersData?.iconName] || Users;
  const PurchasingIcon = iconMap[purchasingData?.iconName] || Truck;
  const ReportsIcon = iconMap[reportsData?.iconName] || ChartNoAxesCombined;

  return (
    <section className="py-20 sm:py-28 bg-[#F7F7F7] border-t border-[#E6E8EF]" id="features">
      <Container>
        {/* Section Heading */}
        <SectionHeading
          eyebrow="BUSINESS MANAGEMENT"
          heading="Everything your business needs. In one place."
          description="Lunar brings the everyday parts of running a business together — from making sales and managing stock to tracking money, customers and performance."
          className="mb-14 sm:mb-18"
        />

        {/* Structured Asymmetric Capabilities Layout */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* 1. Featured Top Wide Card: SALES */}
          {salesData && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 lg:p-10 shadow-xs hover:border-[#212761]/30 transition-all duration-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Text Description */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3EBA7C]/10 text-[#3EBA7C] text-xs font-semibold uppercase tracking-wider w-fit mb-4">
                    <SalesIcon className="w-3.5 h-3.5" />
                    <span>{salesData.tag}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#212761] mb-3 tracking-tight">
                    {salesData.title}
                  </h3>

                  <p className="text-base text-[#667085] leading-relaxed mb-6">
                    {salesData.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#171A2B]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Instant checkout with thermal receipt printing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Accept Cash, Mobile Money &amp; Bank Transfers</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Continuous sales recording even when offline</span>
                    </li>
                  </ul>
                </div>

                {/* Sales Product UI Fragment */}
                <div className="lg:col-span-7 bg-[#F7F7F7] rounded-2xl border border-[#E6E8EF] p-5 sm:p-6">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6E8EF]">
                    <div>
                      <div className="text-xs font-medium text-[#667085] uppercase tracking-wider">
                        {salesData.mockup.heading}
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-[#212761] mt-0.5">
                        {salesData.mockup.amount}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#3EBA7C] bg-[#3EBA7C]/10 px-3 py-1 rounded-full">
                      {salesData.mockup.subtext}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {salesData.mockup.recent.map((rec, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#E6E8EF] text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#3EBA7C]" />
                          <span className="font-semibold text-[#171A2B]">{rec.label}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#212761]">{rec.value}</span>
                          <span className="text-[11px] font-semibold text-[#3EBA7C] bg-[#3EBA7C]/10 px-2 py-0.5 rounded-md">
                            {rec.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. Middle Row 1: INVENTORY & FINANCE (2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* INVENTORY */}
            {inventoryData && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212761]/5 text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                    <InventoryIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                    <span>{inventoryData.tag}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight">
                    {inventoryData.title}
                  </h3>

                  <p className="text-sm text-[#667085] leading-relaxed mb-6">
                    {inventoryData.description}
                  </p>
                </div>

                {/* Inventory UI Fragment */}
                <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#212761] uppercase tracking-wider mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>{inventoryData.mockup.alertLabel}</span>
                    </div>
                    <span className="text-[11px] text-[#667085] font-normal">Reorder Threshold</span>
                  </div>

                  <div className="space-y-1.5">
                    {inventoryData.mockup.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-[#E6E8EF] text-xs"
                      >
                        <span className="font-semibold text-[#171A2B]">{item.name}</span>
                        <span
                          className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                            item.warning
                              ? "bg-amber-500/10 text-amber-700 font-semibold"
                              : "text-[#667085] bg-[#F7F7F7]"
                          }`}
                        >
                          {item.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* FINANCE */}
            {financeData && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212761]/5 text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                    <FinanceIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                    <span>{financeData.tag}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight">
                    {financeData.title}
                  </h3>

                  <p className="text-sm text-[#667085] leading-relaxed mb-6">
                    {financeData.description}
                  </p>
                </div>

                {/* Finance UI Fragment */}
                <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4">
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="bg-white p-3 rounded-lg border border-[#E6E8EF]">
                      <div className="text-[11px] text-[#667085] font-medium">Total Income</div>
                      <div className="text-base sm:text-lg font-bold text-[#3EBA7C]">
                        {financeData.mockup.income}
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#E6E8EF]">
                      <div className="text-[11px] text-[#667085] font-medium">Expenses Logged</div>
                      <div className="text-base sm:text-lg font-bold text-[#212761]">
                        {financeData.mockup.expenses}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-[#212761] text-white rounded-lg text-xs">
                    <span className="text-white/80">Net Operating Profit</span>
                    <span className="font-bold text-[#3EBA7C]">
                      {financeData.mockup.netProfit}{" "}
                      <span className="text-white/60 font-normal text-[10px]">
                        ({financeData.mockup.margin})
                      </span>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* 3. Middle Row 2: CUSTOMERS & PURCHASING (2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CUSTOMERS */}
            {customersData && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212761]/5 text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                    <CustomersIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                    <span>{customersData.tag}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight">
                    {customersData.title}
                  </h3>

                  <p className="text-sm text-[#667085] leading-relaxed mb-6">
                    {customersData.description}
                  </p>
                </div>

                {/* Customers UI Fragment */}
                <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4">
                  <div className="bg-white p-3.5 rounded-lg border border-[#E6E8EF] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-bold text-[#171A2B]">
                        <Building2 className="w-3.5 h-3.5 text-[#3EBA7C]" />
                        <span>{customersData.mockup.customerName}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-[#3EBA7C] bg-[#3EBA7C]/10 px-2 py-0.5 rounded-md">
                        {customersData.mockup.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[#667085] pt-1 border-t border-[#E6E8EF]/60">
                      <span>Current Balance:</span>
                      <span className="font-bold text-[#212761]">
                        {customersData.mockup.currentBalance}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#667085]">
                      <span>Approved Credit Limit:</span>
                      <span className="font-medium text-[#171A2B]">
                        {customersData.mockup.creditLimit}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* PURCHASING */}
            {purchasingData && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212761]/5 text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                    <PurchasingIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                    <span>{purchasingData.tag}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight">
                    {purchasingData.title}
                  </h3>

                  <p className="text-sm text-[#667085] leading-relaxed mb-6">
                    {purchasingData.description}
                  </p>
                </div>

                {/* Purchasing UI Fragment */}
                <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4">
                  <div className="bg-white p-3.5 rounded-lg border border-[#E6E8EF] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#212761]">
                        {purchasingData.mockup.poNumber}
                      </span>
                      <span className="text-[10px] font-semibold text-[#3EBA7C] bg-[#3EBA7C]/10 px-2 py-0.5 rounded-md">
                        {purchasingData.mockup.status}
                      </span>
                    </div>

                    <div className="pt-1 border-t border-[#E6E8EF]/60">
                      <div className="text-[11px] text-[#667085]">Supplier:</div>
                      <div className="font-semibold text-[#171A2B]">
                        {purchasingData.mockup.supplier}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[#667085]">
                      <span>Items Received:</span>
                      <span className="font-medium text-[#171A2B]">
                        {purchasingData.mockup.itemsCount}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* 4. Featured Bottom Wide Card: REPORTS */}
          {reportsData && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 lg:p-10 shadow-xs hover:border-[#212761]/30 transition-all duration-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Text Description */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3EBA7C]/10 text-[#3EBA7C] text-xs font-semibold uppercase tracking-wider w-fit mb-4">
                    <ReportsIcon className="w-3.5 h-3.5" />
                    <span>{reportsData.tag}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#212761] mb-3 tracking-tight">
                    {reportsData.title}
                  </h3>

                  <p className="text-base text-[#667085] leading-relaxed mb-6">
                    {reportsData.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#171A2B]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Daily automated sales &amp; cash closing summaries</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Clear profit margins by product category</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                      <span>Export reports instantly to PDF or Excel</span>
                    </li>
                  </ul>
                </div>

                {/* Reports UI Fragment */}
                <div className="lg:col-span-7 bg-[#F7F7F7] rounded-2xl border border-[#E6E8EF] p-5 sm:p-6">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6E8EF]">
                    <div>
                      <div className="text-xs font-medium text-[#667085] uppercase tracking-wider">
                        {reportsData.mockup.period}
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-[#212761] mt-0.5">
                        {reportsData.mockup.totalRevenue}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3EBA7C] bg-[#3EBA7C]/10 px-3 py-1 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{reportsData.mockup.growth}</span>
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-bold text-[#212761] uppercase tracking-wider mb-1">
                      Revenue Contribution by Category
                    </div>
                    {reportsData.mockup.breakdown.map((cat, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-xl border border-[#E6E8EF]">
                        <div className="flex justify-between text-xs font-semibold text-[#171A2B] mb-1.5">
                          <span>{cat.name}</span>
                          <span className="text-[#212761]">{cat.amount} ({cat.share})</span>
                        </div>
                        <div className="w-full h-2 bg-[#F7F7F7] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#3EBA7C] rounded-full"
                            style={{ width: cat.share }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Section Footer Link to Future Features Page */}
        <div className="mt-12 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#212761] hover:text-[#3EBA7C] transition-colors group px-4 py-2 rounded-xl hover:bg-white"
          >
            <span>Explore all features</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#3EBA7C]" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
