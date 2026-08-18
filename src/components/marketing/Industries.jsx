"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Pill,
  UtensilsCrossed,
  GraduationCap,
  HardHat,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Receipt,
  FileText,
  Building,
  TrendingUp
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { industriesData } from "@/data/industries";

const industryIcons = {
  retail: ShoppingBag,
  pharmacy: Pill,
  hospitality: UtensilsCrossed,
  education: GraduationCap,
  construction: HardHat,
  healthcare: Stethoscope,
};

export default function Industries() {
  const retail = industriesData.find((i) => i.slug === "retail");
  const pharmacy = industriesData.find((i) => i.slug === "pharmacy");
  const hospitality = industriesData.find((i) => i.slug === "hospitality");
  const education = industriesData.find((i) => i.slug === "education");
  const construction = industriesData.find((i) => i.slug === "construction");
  const healthcare = industriesData.find((i) => i.slug === "healthcare");

  const RetailIcon = industryIcons.retail;
  const PharmacyIcon = industryIcons.pharmacy;
  const HospitalityIcon = industryIcons.hospitality;
  const EducationIcon = industryIcons.education;
  const ConstructionIcon = industryIcons.construction;
  const HealthcareIcon = industryIcons.healthcare;

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-[#E6E8EF]" id="solutions">
      <Container>
        {/* Section Heading */}
        <SectionHeading
          eyebrow="SOLUTIONS FOR YOUR BUSINESS"
          heading="Built around the way your business works."
          description="Whether you run a shop, school, pharmacy, hotel or growing enterprise, Lunar brings the tools you need into one connected workspace."
          className="mb-14 sm:mb-18"
        />

        {/* Asymmetric Product-Led Industry Composition */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* 1. Featured Large Card: RETAIL & SUPERMARKETS */}
          {retail && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={retail.href}
                className="group block bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 lg:p-10 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-4">
                      <RetailIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{retail.tag}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#212761] mb-3 tracking-tight group-hover:text-[#212761] flex items-center justify-between">
                      <span>{retail.name}</span>
                      <ArrowRight className="w-5 h-5 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-base text-[#667085] leading-relaxed mb-6">
                      {retail.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {retail.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E8EF] text-xs font-semibold text-[#171A2B]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Retail UI Preview Fragment */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E8EF] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E8EF] text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#212761]">
                        <Receipt className="w-4 h-4 text-[#3EBA7C]" />
                        <span>{retail.mockup.title}</span>
                      </div>
                      <span className="text-[#667085] font-medium">{retail.mockup.activeCart}</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      {retail.mockup.items.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-[#F7F7F7] text-xs"
                        >
                          <span className="font-semibold text-[#171A2B]">
                            {item.name} <span className="text-[#667085] font-normal">×{item.qty}</span>
                          </span>
                          <span className="font-bold text-[#212761]">{item.price}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E6E8EF] text-xs">
                      <span className="text-[#667085]">Payment Method: <span className="font-semibold text-[#171A2B]">{retail.mockup.paymentMode}</span></span>
                      <span className="text-base font-bold text-[#3EBA7C]">Total: {retail.mockup.total}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* 2. Middle Row 1: PHARMACIES & HOTELS (2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PHARMACY */}
            {pharmacy && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.05 }}
              >
                <Link
                  href={pharmacy.href}
                  className="group h-full flex flex-col justify-between bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                      <PharmacyIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{pharmacy.tag}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight flex items-center justify-between">
                      <span>{pharmacy.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-sm text-[#667085] leading-relaxed mb-5">
                      {pharmacy.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {pharmacy.capabilities.map((c) => (
                        <span key={c} className="px-2.5 py-0.5 rounded-md bg-white border border-[#E6E8EF] text-[11px] font-semibold text-[#171A2B]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pharmacy UI Fragment */}
                  <div className="bg-white rounded-xl border border-[#E6E8EF] p-4 shadow-xs">
                    <div className="text-[11px] font-bold text-[#212761] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{pharmacy.mockup.alertBadge}</span>
                    </div>
                    <div className="space-y-2">
                      {pharmacy.mockup.items.map((item, idx) => (
                        <div key={idx} className="p-2.5 bg-[#F7F7F7] rounded-lg text-xs space-y-1">
                          <div className="flex justify-between font-semibold text-[#171A2B]">
                            <span>{item.drug}</span>
                            <span className="text-[#3EBA7C] font-bold">{item.stock}</span>
                          </div>
                          <div className="flex justify-between text-[11px] text-[#667085]">
                            <span>{item.batch}</span>
                            <span>{item.expiry}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* HOTELS & RESTAURANTS */}
            {hospitality && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.1 }}
              >
                <Link
                  href={hospitality.href}
                  className="group h-full flex flex-col justify-between bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                      <HospitalityIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{hospitality.tag}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight flex items-center justify-between">
                      <span>{hospitality.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-sm text-[#667085] leading-relaxed mb-5">
                      {hospitality.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {hospitality.capabilities.map((c) => (
                        <span key={c} className="px-2.5 py-0.5 rounded-md bg-white border border-[#E6E8EF] text-[11px] font-semibold text-[#171A2B]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hospitality UI Fragment */}
                  <div className="bg-white rounded-xl border border-[#E6E8EF] p-4 shadow-xs">
                    <div className="text-[11px] font-bold text-[#212761] uppercase tracking-wider mb-2 flex items-center justify-between">
                      <span>Orders &amp; Guest Tabs</span>
                      <span className="text-[#3EBA7C] font-semibold">{hospitality.mockup.serviceStatus}</span>
                    </div>
                    <div className="space-y-2">
                      {hospitality.mockup.orders.map((ord, idx) => (
                        <div key={idx} className="p-2.5 bg-[#F7F7F7] rounded-lg text-xs space-y-1">
                          <div className="flex justify-between font-semibold text-[#171A2B]">
                            <span>{ord.table}</span>
                            <span className="font-bold text-[#212761]">{ord.total}</span>
                          </div>
                          <div className="flex justify-between text-[11px] text-[#667085]">
                            <span>{ord.items}</span>
                            <span className="text-[#3EBA7C] font-medium">{ord.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>

          {/* 3. Middle Row 2: SCHOOLS & CONSTRUCTION (2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* SCHOOLS */}
            {education && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.05 }}
              >
                <Link
                  href={education.href}
                  className="group h-full flex flex-col justify-between bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                      <EducationIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{education.tag}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight flex items-center justify-between">
                      <span>{education.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-sm text-[#667085] leading-relaxed mb-5">
                      {education.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {education.capabilities.map((c) => (
                        <span key={c} className="px-2.5 py-0.5 rounded-md bg-white border border-[#E6E8EF] text-[11px] font-semibold text-[#171A2B]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* School UI Fragment */}
                  <div className="bg-white rounded-xl border border-[#E6E8EF] p-4 shadow-xs">
                    <div className="flex justify-between items-center text-xs font-bold text-[#212761] mb-2">
                      <span>{education.mockup.term}</span>
                      <span className="text-[#3EBA7C] bg-[#3EBA7C]/10 px-2 py-0.5 rounded text-[11px]">
                        {education.mockup.collectionRate}
                      </span>
                    </div>
                    <div className="p-3 bg-[#F7F7F7] rounded-lg text-xs space-y-1">
                      <div className="flex justify-between text-[#667085]">
                        <span>Tuition Collected:</span>
                        <span className="font-bold text-[#3EBA7C]">{education.mockup.collectedAmount}</span>
                      </div>
                      <div className="flex justify-between text-[#667085] text-[11px]">
                        <span>Pending Invoices:</span>
                        <span className="font-semibold text-amber-700">{education.mockup.pendingAmount}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* CONSTRUCTION */}
            {construction && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: 0.1 }}
              >
                <Link
                  href={construction.href}
                  className="group h-full flex flex-col justify-between bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-3">
                      <ConstructionIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{construction.tag}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#212761] mb-2 tracking-tight flex items-center justify-between">
                      <span>{construction.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-sm text-[#667085] leading-relaxed mb-5">
                      {construction.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {construction.capabilities.map((c) => (
                        <span key={c} className="px-2.5 py-0.5 rounded-md bg-white border border-[#E6E8EF] text-[11px] font-semibold text-[#171A2B]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Construction UI Fragment */}
                  <div className="bg-white rounded-xl border border-[#E6E8EF] p-4 shadow-xs">
                    <div className="text-xs font-bold text-[#212761] mb-2">
                      {construction.mockup.siteName}
                    </div>
                    <div className="p-3 bg-[#F7F7F7] rounded-lg text-xs space-y-1.5">
                      <div className="text-[11px] text-[#667085]">
                        Materials Dispatched: <span className="font-semibold text-[#171A2B]">{construction.mockup.materialsDispatched}</span>
                      </div>
                      <div className="flex justify-between items-center pt-1 border-t border-[#E6E8EF]/60 text-[11px]">
                        <span className="text-[#667085]">Site Budget:</span>
                        <span className="font-bold text-[#212761]">{construction.mockup.siteBudgetUsed}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>

          {/* 4. Featured Bottom Wide Card: HEALTHCARE */}
          {healthcare && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={healthcare.href}
                className="group block bg-[#F7F7F7] rounded-2xl sm:rounded-3xl border border-[#E6E8EF] p-6 sm:p-8 lg:p-10 hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80 transition-all duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E8EF] text-[#212761] text-xs font-semibold uppercase tracking-wider w-fit mb-4">
                      <HealthcareIcon className="w-3.5 h-3.5 text-[#3EBA7C]" />
                      <span>{healthcare.tag}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#212761] mb-3 tracking-tight group-hover:text-[#212761] flex items-center justify-between">
                      <span>{healthcare.name}</span>
                      <ArrowRight className="w-5 h-5 text-[#3EBA7C] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>

                    <p className="text-base text-[#667085] leading-relaxed mb-6">
                      {healthcare.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {healthcare.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E8EF] text-xs font-semibold text-[#171A2B]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Healthcare UI Fragment */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E8EF] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E8EF] text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#212761]">
                        <FileText className="w-4 h-4 text-[#3EBA7C]" />
                        <span>{healthcare.mockup.patientFile}</span>
                      </div>
                      <span className="text-[#3EBA7C] font-semibold">Active File</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      {healthcare.mockup.services.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-[#F7F7F7] text-xs"
                        >
                          <span className="font-semibold text-[#171A2B]">{item.service}</span>
                          <span className="font-bold text-[#212761]">{item.fee}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E6E8EF] text-xs">
                      <span className="text-[#667085]">Dispensary &amp; Consultation Invoiced</span>
                      <span className="text-base font-bold text-[#3EBA7C]">Total: {healthcare.mockup.totalDue}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>

        {/* Explore All Industries Link */}
        <div className="mt-12 text-center">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#212761] hover:text-[#3EBA7C] transition-colors group px-4 py-2 rounded-xl hover:bg-[#F7F7F7]"
          >
            <span>Explore all industries</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#3EBA7C]" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
