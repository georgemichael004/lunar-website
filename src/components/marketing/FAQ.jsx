"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqsData } from "@/data/faqs";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F7F7F7] border-t border-[#E6E8EF]" id="faq">
      <Container size="md">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Everything you need to know before getting started."
          description="Straightforward answers to the questions business owners ask most about Lunar."
          className="mb-12 sm:mb-16"
        />

        {/* Accessible Accordion Component */}
        <div className="space-y-3.5 max-w-3xl mx-auto">
          {faqsData.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#E6E8EF] overflow-hidden transition-all duration-200 shadow-2xs hover:border-[#212761]/30"
              >
                {/* Accordion Trigger Button */}
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                    className="w-full px-6 py-5 sm:py-6 text-left flex items-center justify-between gap-4 font-bold text-[#212761] hover:text-[#3EBA7C] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3EBA7C] focus-visible:ring-offset-2 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg tracking-tight leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                        isOpen
                          ? "bg-[#3EBA7C] text-white border-[#3EBA7C]"
                          : "bg-[#F7F7F7] text-[#212761] border-[#E6E8EF]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>

                {/* Collapsible Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-question-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#667085] leading-relaxed border-t border-[#E6E8EF]/60">
                        <p>{faq.answer}</p>

                        {/* Optional Inline Action Link */}
                        {faq.linkHref && (
                          <div className="mt-3.5">
                            {faq.isExternal ? (
                              <a
                                href={faq.linkHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#212761] hover:text-[#3EBA7C] transition-colors"
                              >
                                <span>{faq.linkText}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#3EBA7C]" />
                              </a>
                            ) : (
                              <Link
                                href={faq.linkHref}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#212761] hover:text-[#3EBA7C] transition-colors"
                              >
                                <span>{faq.linkText}</span>
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
