"use client";

import {
  Sparkles,
  Smartphone,
  Layers,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Receipt,
  Package,
  WalletCards,
  Users,
  Truck,
  FileBarChart,
  RefreshCw,
  Zap,
  ArrowDownRight
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BuiltForBusiness() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F7F7] border-t border-[#E6E8EF]" id="built-for-business">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="BUILT FOR REAL BUSINESS"
          heading="Business software that understands how business actually works."
          description="Running a business is more than keeping accounts. You need to sell, buy, manage stock, collect payments, work with customers and understand what is happening — without jumping between disconnected tools. Lunar brings those everyday operations together in one workspace."
          className="mb-14 sm:mb-18"
        />

        {/* 1. Primary Central Ecosystem / Connected Flow Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 lg:p-10 shadow-xs mb-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E6E8EF]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#3EBA7C] bg-[#3EBA7C]/10 px-3 py-1 rounded-full">
                Unified Business Flow
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mt-2">
                One action updates your entire business automatically.
              </h3>
            </div>
            <div className="text-xs text-[#667085] bg-[#F7F7F7] px-3.5 py-1.5 rounded-xl border border-[#E6E8EF] font-medium">
              No manual double-entry
            </div>
          </div>

          {/* Interactive Flow Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {/* Step 1: Real Business Activity */}
            <div className="bg-[#F7F7F7] p-5 rounded-2xl border border-[#E6E8EF] relative flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#212761] text-white flex items-center justify-center font-bold text-xs mb-3">
                  01
                </div>
                <h4 className="text-sm font-bold text-[#212761] mb-1">Make a Sale</h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Record checkout on counter POS or issue an invoice.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6E8EF] flex items-center gap-1.5 text-[11px] font-semibold text-[#212761]">
                <Receipt className="w-3.5 h-3.5 text-[#3EBA7C]" />
                <span>UGX 450,000 Sale</span>
              </div>
            </div>

            {/* Step 2: Auto Stock Deduction */}
            <div className="bg-[#F7F7F7] p-5 rounded-2xl border border-[#E6E8EF] relative flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#3EBA7C] text-white flex items-center justify-center font-bold text-xs mb-3">
                  02
                </div>
                <h4 className="text-sm font-bold text-[#212761] mb-1">Stock Updates</h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Inventory quantities instantly drop across your stores.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6E8EF] flex items-center gap-1.5 text-[11px] font-semibold text-[#3EBA7C]">
                <Package className="w-3.5 h-3.5" />
                <span>-3 Bags Deducted</span>
              </div>
            </div>

            {/* Step 3: Financial Recognition */}
            <div className="bg-[#F7F7F7] p-5 rounded-2xl border border-[#E6E8EF] relative flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#212761] text-white flex items-center justify-center font-bold text-xs mb-3">
                  03
                </div>
                <h4 className="text-sm font-bold text-[#212761] mb-1">Money Recorded</h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Cash or Mobile Money balance updates in real-time.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6E8EF] flex items-center gap-1.5 text-[11px] font-semibold text-[#212761]">
                <WalletCards className="w-3.5 h-3.5 text-[#3EBA7C]" />
                <span>+ Cash Account Updated</span>
              </div>
            </div>

            {/* Step 4: Executive Clarity */}
            <div className="bg-[#F7F7F7] p-5 rounded-2xl border border-[#E6E8EF] relative flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#3EBA7C] text-white flex items-center justify-center font-bold text-xs mb-3">
                  04
                </div>
                <h4 className="text-sm font-bold text-[#212761] mb-1">Reports Ready</h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Profit margins and daily summaries calculate automatically.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6E8EF] flex items-center gap-1.5 text-[11px] font-semibold text-[#3EBA7C]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Instant P&amp;L Margin</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Four Differentiator Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Principle 01 — Simple by design */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
          >
            <div>
              <span className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2 block">
                Principle 01
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-3 tracking-tight">
                Simple enough for everyday work.
              </h3>
              <p className="text-sm text-[#667085] leading-relaxed mb-6">
                Lunar turns complicated business processes into clear actions your team can understand and use without needing to become accounting or ERP experts.
              </p>
            </div>

            {/* Translation Micro-Visual */}
            <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#667085] line-through opacity-70">
                <span>Traditional Accounting:</span>
                <span className="font-mono text-[11px]">Payment Entry / Journal GL</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#E6E8EF] text-[#212761] font-semibold">
                <span className="flex items-center gap-1.5 text-[#3EBA7C]">
                  <CheckCircle2 className="w-4 h-4" /> Lunar Action:
                </span>
                <span className="bg-[#3EBA7C] text-white px-2.5 py-1 rounded-md text-xs font-bold shadow-xs">
                  Receive Money
                </span>
              </div>
            </div>
          </motion.div>

          {/* Principle 02 — Built around local business realities */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
          >
            <div>
              <span className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2 block">
                Principle 02
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-3 tracking-tight">
                Made for the way businesses operate here.
              </h3>
              <p className="text-sm text-[#667085] leading-relaxed mb-6">
                Lunar is designed with practical realities such as mobile money, local currencies, connectivity challenges and everyday business workflows in mind.
              </p>
            </div>

            {/* Practical Realities Visual */}
            <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF] flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#3EBA7C]" />
                  <span className="font-semibold text-[#171A2B]">Mobile Money</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF] flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-[#212761]" />
                  <span className="font-semibold text-[#171A2B]">Local Currency</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600" />
                  <span className="font-semibold text-[#171A2B]">Offline Checkout</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF] flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#3EBA7C]" />
                  <span className="font-semibold text-[#171A2B]">Fast Sync</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Principle 03 — Everything connected */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
          >
            <div>
              <span className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2 block">
                Principle 03
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-3 tracking-tight">
                One business. One connected system.
              </h3>
              <p className="text-sm text-[#667085] leading-relaxed mb-6">
                Sales, purchasing, inventory, customers and finances work together instead of living in separate spreadsheets and disconnected applications.
              </p>
            </div>

            {/* Connected System Visual */}
            <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4 text-xs">
              <div className="flex items-center justify-between font-semibold text-[#212761] mb-2">
                <span>Unified Workspace Loop</span>
                <span className="text-[11px] text-[#3EBA7C] bg-[#3EBA7C]/10 px-2 py-0.5 rounded">
                  Live Connection
                </span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#E6E8EF] flex items-center justify-between text-xs text-[#171A2B]">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#212761]" />
                  <span className="font-medium">Customers</span>
                </div>
                <ArrowRight className="w-3 h-3 text-[#667085]" />
                <div className="flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#3EBA7C]" />
                  <span className="font-medium">Stock</span>
                </div>
                <ArrowRight className="w-3 h-3 text-[#667085]" />
                <div className="flex items-center gap-1.5">
                  <WalletCards className="w-3.5 h-3.5 text-[#212761]" />
                  <span className="font-medium">Finance</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Principle 04 — Understand your business */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[#212761]/30 transition-all duration-200"
          >
            <div>
              <span className="text-xs font-bold text-[#667085] uppercase tracking-wider mb-2 block">
                Principle 04
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-3 tracking-tight">
                Know what is happening.
              </h3>
              <p className="text-sm text-[#667085] leading-relaxed mb-6">
                Lunar turns everyday business activity into information that helps owners and teams understand performance and make better decisions.
              </p>
            </div>

            {/* Performance Overview Fragment */}
            <div className="bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] p-4 text-xs">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF]">
                  <div className="text-[10px] text-[#667085]">Daily Sales</div>
                  <div className="font-bold text-[#212761] mt-0.5 text-xs sm:text-sm">UGX 4.8M</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF]">
                  <div className="text-[10px] text-[#667085]">Expenses</div>
                  <div className="font-bold text-[#212761] mt-0.5 text-xs sm:text-sm">UGX 1.2M</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#E6E8EF]">
                  <div className="text-[10px] text-[#667085]">Net Margin</div>
                  <div className="font-bold text-[#3EBA7C] mt-0.5 text-xs sm:text-sm">+66.1%</div>
                </div>
              </div>
              <div className="mt-2 text-center text-[11px] text-[#667085]">
                Mockup operational data preview
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
