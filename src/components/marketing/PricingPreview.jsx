"use client";

import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { pricingPlans } from "@/data/pricing";

export default function PricingPreview() {
  return (
    <section className="py-20 sm:py-28 bg-white border-t border-[#E6E8EF]" id="pricing">
      <Container>
        {/* Section Heading */}
        <SectionHeading
          eyebrow="SIMPLE, FLEXIBLE PLANS"
          heading="A plan that fits the way your business grows."
          description="Start with what your business needs today and move up as your operations grow."
          className="mb-14 sm:mb-18"
        />

        {/* 3 Conceptual Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">
          {pricingPlans.map((plan, idx) => {
            const isHighlighted = plan.highlighted;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`rounded-2xl sm:rounded-3xl flex flex-col justify-between p-6 sm:p-8 transition-all duration-200 relative ${
                  isHighlighted
                    ? "bg-white border-2 border-[#3EBA7C] shadow-lg shadow-[#3EBA7C]/10 ring-1 ring-[#3EBA7C]/20"
                    : "bg-[#F7F7F7] border border-[#E6E8EF] hover:border-[#212761]/30 hover:bg-[#F7F7F7]/80"
                }`}
              >
                {/* Highlight Badge */}
                {isHighlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3EBA7C] text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Header */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-[#212761] tracking-tight">
                        {plan.name}
                      </h3>
                      {!isHighlighted && (
                        <span className="text-[11px] font-semibold text-[#667085] bg-white px-2.5 py-0.5 rounded-full border border-[#E6E8EF]">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#171A2B] mb-2">
                      {plan.tagline}
                    </p>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-[#E6E8EF] mb-6" />

                  {/* Feature Inclusions */}
                  <div className="mb-8">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085] block mb-3">
                      Key Inclusions:
                    </span>
                    <ul className="space-y-2.5 text-xs text-[#171A2B]">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? "text-[#3EBA7C]" : "text-[#212761]"
                            }`}
                          />
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA Button */}
                <div className="pt-2">
                  <Button
                    variant={plan.ctaVariant}
                    size="md"
                    className="w-full justify-center"
                    as="a"
                    href="/pricing"
                  >
                    {plan.ctaText}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Gateway to Full Pricing */}
        <div className="mt-12 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#212761] hover:text-[#3EBA7C] transition-colors group px-4 py-2 rounded-xl hover:bg-[#F7F7F7]"
          >
            <span>Compare all plans &amp; full feature details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#3EBA7C]" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
