"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TrendingUp,
  CreditCard,
  Package,
  AlertCircle,
  CheckCircle2,
  Receipt,
  ArrowDownLeft,
  ArrowUpRight,
  Sparkles,
  Smartphone,
  Building2,
  Clock
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-28 lg:pb-32 overflow-hidden bg-white">
      {/* Subtle background ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(62, 186, 124, 0.12), transparent 70%)",
        }}
      />

      <Container>
        {/* Hero Header & Copy */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3EBA7C]/10 border border-[#3EBA7C]/25 text-xs font-semibold text-[#212761] mb-6 shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3EBA7C] animate-pulse" />
            <span>Business management, made simple.</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#212761] leading-[1.08] sm:leading-[1.06] mb-6"
          >
            Run your business. <br className="hidden sm:inline" />
            <span className="text-[#212761]">Not your paperwork.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-lg sm:text-xl text-[#667085] leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 font-normal"
          >
            Lunar brings sales, stock, money, customers and everyday business operations into one simple platform built for modern African businesses.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-12 sm:mb-16"
          >
            <Button
              variant="primary"
              size="lg"
              as="a"
              href="#get-started"
              className="w-full sm:w-auto text-base px-8 py-3.5 shadow-md shadow-[#3EBA7C]/20 hover:shadow-lg hover:shadow-[#3EBA7C]/30 transition-all group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              as="a"
              href="#how-it-works"
              className="w-full sm:w-auto text-base px-7 py-3.5 text-[#212761] border-[#E6E8EF] hover:bg-[#F7F7F7]"
            >
              See How It Works
            </Button>
          </motion.div>

          {/* Simplicity Translation Moment */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="w-full max-w-3xl mb-8 p-3 sm:p-4 rounded-2xl bg-[#F7F7F7] border border-[#E6E8EF] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#171A2B] shadow-xs"
          >
            <div className="flex items-center gap-2 text-[#667085] line-through text-xs sm:text-sm truncate">
              <span className="px-2 py-0.5 rounded bg-white border border-[#E6E8EF] text-[11px] font-mono">
                Payment Entry #0492
              </span>
              <span className="hidden md:inline text-xs">General Ledger • Party Type</span>
            </div>

            <div className="flex items-center gap-2 font-medium">
              <span className="text-xs text-[#667085] uppercase tracking-wider font-semibold">Lunar Translation:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3EBA7C] text-white font-semibold text-xs shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5" /> Receive Money
              </span>
            </div>
          </motion.div>
        </div>

        {/* Product Visual — Lunar Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-[#E6E8EF] bg-white shadow-[0_24px_64px_-16px_rgba(33,39,97,0.12)] overflow-hidden"
        >
          {/* Mockup Top Window Bar */}
          <div className="bg-[#212761] text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-[#212761]/80">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-wide text-white">
                  Lunar ERP
                </span>
                <span className="hidden sm:inline-block text-[11px] text-[#3EBA7C] bg-[#3EBA7C]/15 px-2 py-0.5 rounded-full font-medium">
                  Main Branch: Kampala Central
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="hidden md:inline-flex items-center gap-1.5 text-white/70 text-[11px]">
                <Clock className="w-3 h-3 text-[#3EBA7C]" /> Real-time Sync Active
              </span>
              <span className="w-2 h-2 rounded-full bg-[#3EBA7C]" />
            </div>
          </div>

          {/* Mockup Dashboard Content Area */}
          <div className="p-4 sm:p-6 lg:p-8 bg-[#F7F7F7]">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
              {/* Today's Sales */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#667085]">Today&apos;s Sales</span>
                  <span className="p-1.5 rounded-lg bg-[#3EBA7C]/10 text-[#3EBA7C]">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#212761] tracking-tight">
                  UGX 4,850,000
                </div>
                <div className="mt-1 flex items-center gap-1 text-[11px] text-[#3EBA7C] font-semibold">
                  <span>+14.2%</span>
                  <span className="text-[#667085] font-normal">vs yesterday (38 sales)</span>
                </div>
              </div>

              {/* Expenses */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#667085]">Expenses</span>
                  <span className="p-1.5 rounded-lg bg-[#212761]/5 text-[#212761]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#212761] tracking-tight">
                  UGX 1,240,000
                </div>
                <div className="mt-1 text-[11px] text-[#667085]">
                  4 receipts logged today
                </div>
              </div>

              {/* Stock Value */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#667085]">Stock Value</span>
                  <span className="p-1.5 rounded-lg bg-[#3EBA7C]/10 text-[#3EBA7C]">
                    <Package className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#212761] tracking-tight">
                  UGX 18,420,000
                </div>
                <div className="mt-1 text-[11px] text-[#667085]">
                  412 items across 2 stores
                </div>
              </div>

              {/* Receivables */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#667085]">Receivables</span>
                  <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600">
                    <CreditCard className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#212761] tracking-tight">
                  UGX 3,200,000
                </div>
                <div className="mt-1 text-[11px] text-[#667085]">
                  3 customer invoices due
                </div>
              </div>
            </div>

            {/* Two Column Operational Panes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left Pane: Recent Sales & Transactions Stream (7 cols) */}
              <div className="lg:col-span-7 bg-white p-4 sm:p-5 rounded-2xl border border-[#E6E8EF] shadow-xs">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E8EF]">
                  <div className="flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-[#3EBA7C]" />
                    <h3 className="text-sm font-bold text-[#212761]">Recent Sales & Receipts</h3>
                  </div>
                  <span className="text-[11px] text-[#667085]">Live POS Feed</span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#E6E8EF]/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#3EBA7C]/15 text-[#3EBA7C] flex items-center justify-center font-bold text-xs">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-[#171A2B]">
                          Kikuubo Wholesale Store
                        </div>
                        <div className="text-[11px] text-[#667085]">Mobile Money • 3 min ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs sm:text-sm font-bold text-[#212761]">
                        + UGX 1,450,000
                      </div>
                      <span className="inline-block text-[10px] text-[#3EBA7C] font-semibold">
                        Completed
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#E6E8EF]/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#212761]/10 text-[#212761] flex items-center justify-center font-bold text-xs">
                        POS
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-[#171A2B]">
                          Nakasero Pharmacy &amp; Cosmetics
                        </div>
                        <div className="text-[11px] text-[#667085]">Cash Sale • Counter 1 • 12 min ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs sm:text-sm font-bold text-[#212761]">
                        + UGX 320,000
                      </div>
                      <span className="inline-block text-[10px] text-[#3EBA7C] font-semibold">
                        Completed
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#E6E8EF]/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#3EBA7C]/15 text-[#3EBA7C] flex items-center justify-center font-bold text-xs">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-[#171A2B]">
                          Mukono Distribution Hub
                        </div>
                        <div className="text-[11px] text-[#667085]">Bank Transfer • Invoice #1084</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs sm:text-sm font-bold text-[#212761]">
                        + UGX 890,000
                      </div>
                      <span className="inline-block text-[10px] text-[#3EBA7C] font-semibold">
                        Completed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Pane: Stock Alerts & Quick Business Actions (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                {/* Stock Alert Card */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E6E8EF] shadow-xs">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#212761] uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    <span>Stock Attention</span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <div className="text-xs font-semibold text-[#171A2B]">
                      Premium Long Grain Rice (25kg)
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Only <span className="font-bold text-amber-700">4 bags</span> left (Reorder point: 10)
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E6E8EF] shadow-xs">
                  <div className="text-xs font-bold text-[#212761] uppercase tracking-wider mb-3">
                    Fast Actions
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      className="p-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#3EBA7C]/10 hover:text-[#212761] text-xs font-semibold text-[#171A2B] border border-[#E6E8EF] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ArrowDownLeft className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>Receive Money</span>
                    </button>
                    <button
                      type="button"
                      className="p-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#212761]/10 text-xs font-semibold text-[#171A2B] border border-[#E6E8EF] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#212761]" />
                      <span>Pay Supplier</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Prototype disclaimer label */}
          <div className="bg-white px-4 py-2 border-t border-[#E6E8EF] text-center">
            <span className="text-[11px] text-[#667085]">
              Interactive product interface preview • Built for multi-branch African operations
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
