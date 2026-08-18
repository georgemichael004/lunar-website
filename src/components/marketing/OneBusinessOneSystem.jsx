"use client";

import {
  FileSpreadsheet,
  MessageSquare,
  BookOpen,
  Smartphone,
  Layers,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingBag,
  Package,
  WalletCards,
  Users,
  BarChart3,
  Minimize2,
  ArrowDown
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function OneBusinessOneSystem() {
  const disconnectedTools = [
    {
      name: "Spreadsheets",
      detail: "Stock counts & price formulas manually maintained",
      icon: FileSpreadsheet,
      badge: "Disconnected Files",
    },
    {
      name: "WhatsApp Messages",
      detail: "Customer orders, delivery notes & payment receipts",
      icon: MessageSquare,
      badge: "Scattered Chats",
    },
    {
      name: "Physical Notebooks",
      detail: "Daily counter sales tallies & customer credit books",
      icon: BookOpen,
      badge: "Manual Records",
    },
    {
      name: "Separate Money SMS & Books",
      detail: "Mobile money SMS confirmations & bank slips",
      icon: Smartphone,
      badge: "Unlinked Balances",
    },
  ];

  const connectedModules = [
    { name: "Sales & POS", icon: ShoppingBag, detail: "Checkout, invoices & receipts" },
    { name: "Inventory", icon: Package, detail: "Live quantities & low stock alerts" },
    { name: "Purchasing", icon: RefreshCw, detail: "Supplier orders & material costs" },
    { name: "Customers", icon: Users, detail: "Credit balances & transaction history" },
    { name: "Finances", icon: WalletCards, detail: "Cash, mobile money & expense ledger" },
    { name: "Reports", icon: BarChart3, detail: "Daily profit margins & closing clarity" },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F7F7] border-t border-[#E6E8EF]" id="one-system">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="ONE BUSINESS. ONE SYSTEM."
          heading="Stop running your business across disconnected tools."
          description="Spreadsheets, notebooks, WhatsApp messages and separate systems make it harder to know what is happening in your business. Lunar brings the important parts together so your team can work from the same information."
          className="mb-14 sm:mb-18"
        />

        {/* Visual Problem vs Solution Comparison */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 1. BEFORE: Disconnected Tools (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-7 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E6E8EF]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                      The Fragmented Reality
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                    Disconnected
                  </span>
                </div>

                <p className="text-xs text-[#667085] leading-relaxed mb-4">
                  When everyday business information is scattered across separate apps and paper books, nobody has the complete picture.
                </p>

                {/* List of Disconnected Tools */}
                <div className="space-y-2.5">
                  {disconnectedTools.map((tool, idx) => {
                    const ToolIcon = tool.icon;
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#F7F7F7] border border-[#E6E8EF] flex items-center justify-between text-xs opacity-85 hover:opacity-100 transition-opacity"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-white border border-[#E6E8EF] text-[#667085] flex items-center justify-center shrink-0">
                            <ToolIcon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-[#171A2B] truncate">{tool.name}</div>
                            <div className="text-[11px] text-[#667085] truncate">{tool.detail}</div>
                          </div>
                        </div>
                        <span className="text-[10px] text-[#667085] shrink-0 ml-2 hidden sm:inline">
                          {tool.badge}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E8EF] text-center text-xs text-[#667085]">
                <span className="font-medium text-[#171A2B]">Result:</span> Time wasted piecing together numbers at the end of each day.
              </div>
            </motion.div>

            {/* Middle Bridge (Visible on Desktop) */}
            <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#3EBA7C]/10 border border-[#3EBA7C]/30 text-[#3EBA7C] flex items-center justify-center font-bold text-sm shadow-xs mb-2">
                <ArrowRight className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#212761]">
                Unified In
              </span>
              <span className="text-xs font-bold text-[#3EBA7C]">Lunar</span>
            </div>

            {/* 2. AFTER: One Connected System (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border-2 border-[#3EBA7C]/40 p-6 sm:p-7 flex flex-col justify-between shadow-md shadow-[#3EBA7C]/5 relative overflow-hidden"
            >
              {/* Subtle green highlight badge */}
              <div className="absolute top-0 right-0 bg-[#3EBA7C] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                One System
              </div>

              <div>
                <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#E6E8EF]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#3EBA7C]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#212761]">
                    The Lunar Unified Workspace
                  </span>
                </div>

                <p className="text-xs text-[#667085] leading-relaxed mb-4">
                  Every action updates all parts of your business in real time. Your team works from one synchronized record.
                </p>

                {/* Connected System Grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {connectedModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#F7F7F7] border border-[#E6E8EF] hover:border-[#3EBA7C]/30 hover:bg-[#3EBA7C]/5 transition-colors"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-[#212761] mb-1">
                          <ModIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                          <span>{mod.name}</span>
                        </div>
                        <div className="text-[11px] text-[#667085] line-clamp-1 leading-tight">
                          {mod.detail}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E8EF] flex items-center justify-between text-xs">
                <span className="text-[#3EBA7C] font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Live Synchronization
                </span>
                <span className="text-[11px] text-[#667085]">Zero double-entry</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3. Supporting Outcomes Row (Three Key Pillars) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-8 border-t border-[#E6E8EF]">
          {/* Outcome 1 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E6E8EF] shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#212761]/5 text-[#212761] flex items-center justify-center mb-4">
              <Minimize2 className="w-4 h-4 text-[#3EBA7C]" />
            </div>
            <h4 className="text-base font-bold text-[#212761] mb-1.5">
              Less switching
            </h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Keep everyday business work in one place instead of juggling separate spreadsheets, physical books and chat messages.
            </p>
          </div>

          {/* Outcome 2 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E6E8EF] shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#212761]/5 text-[#212761] flex items-center justify-center mb-4">
              <ShieldCheck className="w-4 h-4 text-[#3EBA7C]" />
            </div>
            <h4 className="text-base font-bold text-[#212761] mb-1.5">
              One source of information
            </h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Give your sales staff, store managers and management a single consistent record of inventory, balances and payments.
            </p>
          </div>

          {/* Outcome 3 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E6E8EF] shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#212761]/5 text-[#212761] flex items-center justify-center mb-4">
              <TrendingUp className="w-4 h-4 text-[#3EBA7C]" />
            </div>
            <h4 className="text-base font-bold text-[#212761] mb-1.5">
              Clearer decisions
            </h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Turn everyday business activity into clear, exportable reports that help you know your true profit margins and cash flow.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
