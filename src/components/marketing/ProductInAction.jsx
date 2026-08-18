"use client";

import { useState } from "react";
import {
  ShoppingCart,
  Package,
  WalletCards,
  Users,
  TrendingUp,
  CheckCircle2,
  Receipt,
  Smartphone,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Clock,
  ShieldCheck,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProductInAction() {
  const [activeStep, setActiveStep] = useState(0);

  const workflowSteps = [
    {
      id: "sale",
      title: "01. Create Sale",
      action: "New Sale Logged",
      desc: "Items scanned at counter or invoiced with customer details.",
      icon: ShoppingCart,
    },
    {
      id: "stock",
      title: "02. Stock Adjusts",
      action: "5 × Cement & 2 × Paint Deducted",
      desc: "Warehouse inventory levels update automatically across branches.",
      icon: Package,
    },
    {
      id: "payment",
      title: "03. Payment Recorded",
      action: "+ UGX 930,000 Received",
      desc: "Mobile Money balance recognized in accounts with digital receipt.",
      icon: WalletCards,
    },
    {
      id: "reports",
      title: "04. Reports Update",
      action: "Daily P&L & Margin Updated",
      desc: "Owner sees live revenue increase without waiting for end-of-day math.",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-[#E6E8EF]" id="how-it-works">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="SEE LUNAR IN ACTION"
          heading="From everyday transactions to a clear picture of your business."
          description="Every sale, purchase, payment and stock movement contributes to the bigger picture. Lunar connects those activities so you can spend less time piecing information together and more time running your business."
          className="mb-14 sm:mb-18"
        />

        {/* Primary Interactive Product Workflow Experience */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: The Focused POS / Sale Creation Interface (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-7 bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-5 sm:p-7 shadow-xs"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E6E8EF]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#212761] text-white flex items-center justify-center font-bold text-xs">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#212761]">Lunar Sales — Counter Checkout</h3>
                    <p className="text-[11px] text-[#667085]">Register #01 • Main Warehouse</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3EBA7C] bg-[#3EBA7C]/10 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3EBA7C] animate-pulse" />
                  Live Counter
                </span>
              </div>

              {/* Customer Selector */}
              <div className="bg-white p-3 rounded-xl border border-[#E6E8EF] mb-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#667085]" />
                  <span className="text-[#667085]">Customer:</span>
                  <span className="font-semibold text-[#171A2B]">Walk-in Customer (Retail)</span>
                </div>
                <span className="text-[10px] font-medium text-[#212761] bg-[#F7F7F7] px-2 py-0.5 rounded">
                  Direct Sale
                </span>
              </div>

              {/* Items Table */}
              <div className="bg-white rounded-xl border border-[#E6E8EF] overflow-hidden mb-4 shadow-2xs">
                <div className="bg-[#F7F7F7]/60 px-3.5 py-2 border-b border-[#E6E8EF] grid grid-cols-12 text-[11px] font-bold text-[#667085] uppercase tracking-wider">
                  <span className="col-span-6">Product</span>
                  <span className="col-span-2 text-center">Qty</span>
                  <span className="col-span-4 text-right">Total (UGX)</span>
                </div>

                <div className="divide-y divide-[#E6E8EF]/60 text-xs">
                  <div className="px-3.5 py-2.5 grid grid-cols-12 items-center">
                    <div className="col-span-6 font-semibold text-[#171A2B]">
                      Cement 50kg (Tororo)
                    </div>
                    <div className="col-span-2 text-center font-medium text-[#667085]">5</div>
                    <div className="col-span-4 text-right font-bold text-[#212761]">750,000</div>
                  </div>

                  <div className="px-3.5 py-2.5 grid grid-cols-12 items-center">
                    <div className="col-span-6 font-semibold text-[#171A2B]">
                      Paint 20L (Super White)
                    </div>
                    <div className="col-span-2 text-center font-medium text-[#667085]">2</div>
                    <div className="col-span-4 text-right font-bold text-[#212761]">180,000</div>
                  </div>
                </div>
              </div>

              {/* Payment Method & Total */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] mb-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#667085]">
                  <span className="flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[#3EBA7C]" />
                    <span>Payment Method</span>
                  </span>
                  <span className="font-semibold text-[#171A2B] bg-[#F7F7F7] px-2 py-0.5 rounded border border-[#E6E8EF]">
                    Mobile Money (MTN MoMo)
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E6E8EF]">
                  <div>
                    <span className="text-xs text-[#667085]">Total Amount Due</span>
                    <div className="text-xl sm:text-2xl font-bold text-[#212761] tracking-tight">
                      UGX 930,000
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3EBA7C] text-white text-xs font-bold shadow-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sale Completed</span>
                  </div>
                </div>
              </div>

              {/* Automated Result Notification */}
              <div className="p-3 bg-[#3EBA7C]/10 rounded-xl border border-[#3EBA7C]/20 flex items-center justify-between text-xs text-[#212761]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3EBA7C]" />
                  <span className="font-medium">Receipt #REC-4091 printed &amp; synced across stores</span>
                </div>
                <span className="text-[10px] text-[#667085]">Just now</span>
              </div>
            </motion.div>

            {/* Right: Connected System Ripple Impact (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col justify-between h-full space-y-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#212761] uppercase tracking-wider">
                  <Zap className="w-4 h-4 text-[#3EBA7C]" />
                  <span>Automatic Ripple Effects</span>
                </div>
                <h4 className="text-xl font-bold text-[#212761] mb-2 tracking-tight">
                  What happens the second you complete that sale:
                </h4>
                <p className="text-xs text-[#667085] leading-relaxed mb-4">
                  Instead of updating five different spreadsheets or physical books, Lunar cascades the change across your entire business automatically.
                </p>
              </div>

              {/* Impact Nodes Sequence */}
              <div className="space-y-3">
                {/* 1. Stock Impact */}
                <div className="p-3.5 bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-[#E6E8EF] text-[#3EBA7C] mt-0.5 shadow-2xs">
                    <Package className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171A2B] flex items-center justify-between">
                      <span>Inventory Updated</span>
                      <span className="text-[10px] font-semibold text-[#3EBA7C]">Instant</span>
                    </div>
                    <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">
                      5 bags of Cement &amp; 2 tins of Paint deducted from warehouse stock levels.
                    </p>
                  </div>
                </div>

                {/* 2. Finance Impact */}
                <div className="p-3.5 bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-[#E6E8EF] text-[#212761] mt-0.5 shadow-2xs">
                    <WalletCards className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171A2B] flex items-center justify-between">
                      <span>Money Logged</span>
                      <span className="text-[10px] font-semibold text-[#3EBA7C]">Instant</span>
                    </div>
                    <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">
                      + UGX 930,000 added to Mobile Money cash account without manual bookkeeping.
                    </p>
                  </div>
                </div>

                {/* 3. Customer & Receipt Impact */}
                <div className="p-3.5 bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-[#E6E8EF] text-[#212761] mt-0.5 shadow-2xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171A2B] flex items-center justify-between">
                      <span>Customer Record Logged</span>
                      <span className="text-[10px] font-semibold text-[#3EBA7C]">Instant</span>
                    </div>
                    <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">
                      Receipt #REC-4091 archived with date, itemized prices and payment mode.
                    </p>
                  </div>
                </div>

                {/* 4. Executive Reports Impact */}
                <div className="p-3.5 bg-[#F7F7F7] rounded-xl border border-[#E6E8EF] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-[#E6E8EF] text-[#3EBA7C] mt-0.5 shadow-2xs">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171A2B] flex items-center justify-between">
                      <span>Daily Revenue &amp; Profit Updated</span>
                      <span className="text-[10px] font-semibold text-[#3EBA7C]">Instant</span>
                    </div>
                    <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">
                      Gross margin recalculates on your phone dashboard in real time.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Supporting Three Core Outcomes Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-8 border-t border-[#E6E8EF]">
          <div className="bg-[#F7F7F7] p-6 rounded-2xl border border-[#E6E8EF]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3EBA7C] mb-1 block">
              Sell
            </span>
            <h4 className="text-lg font-bold text-[#212761] mb-2">Track every sale.</h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Record counter checkouts, print thermal receipts, accept mobile money and generate clean invoices in seconds.
            </p>
          </div>

          <div className="bg-[#F7F7F7] p-6 rounded-2xl border border-[#E6E8EF]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3EBA7C] mb-1 block">
              Control
            </span>
            <h4 className="text-lg font-bold text-[#212761] mb-2">Know what is happening.</h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Never wonder what is in stock, which invoices are unpaid, or how much money was collected across your branches.
            </p>
          </div>

          <div className="bg-[#F7F7F7] p-6 rounded-2xl border border-[#E6E8EF]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3EBA7C] mb-1 block">
              Understand
            </span>
            <h4 className="text-lg font-bold text-[#212761] mb-2">Turn activity into clarity.</h4>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              Get automated daily closing reports, real profit margins, and straightforward visibility without complex accounting math.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
