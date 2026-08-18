"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Building2, Layers, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Button from "@/components/ui/Button";
import { mainNavigation, solutionsData } from "@/data/navigation";

export default function MobileMenu({ isOpen, onClose }) {
  const [solutionsExpanded, setSolutionsExpanded] = useState(false);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setSolutionsExpanded(false);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex flex-col">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#212761]/20 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Menu Drawer */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative bg-white border-b border-[#E6E8EF] shadow-2xl overflow-y-auto max-h-[calc(100vh-80px)] mt-20 z-50 flex flex-col justify-between"
          >
            <div className="p-6 space-y-2">
              {mainNavigation.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.name} className="border-b border-[#E6E8EF]/60 pb-2">
                      <button
                        type="button"
                        onClick={() => setSolutionsExpanded(!solutionsExpanded)}
                        aria-expanded={solutionsExpanded}
                        className="w-full flex items-center justify-between py-3 text-base font-semibold text-[#171A2B] hover:text-[#212761] text-left"
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#667085] transition-transform duration-200 ${
                            solutionsExpanded ? "rotate-180 text-[#3EBA7C]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {solutionsExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-2 pr-1 pt-1 pb-3 space-y-4"
                          >
                            {/* By Business Need in Mobile */}
                            <div>
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#212761] mb-2">
                                <Layers className="w-3.5 h-3.5 text-[#3EBA7C]" />
                                <span>By Business Need</span>
                              </div>
                              <div className="grid grid-cols-1 gap-1">
                                {solutionsData.byNeed.map((need) => (
                                  <Link
                                    key={need.slug}
                                    href={need.href}
                                    onClick={onClose}
                                    className="py-1.5 px-2.5 rounded-lg text-sm text-[#171A2B] hover:text-[#212761] hover:bg-[#F7F7F7] flex items-center justify-between"
                                  >
                                    <span>{need.name}</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#667085]" />
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {/* By Industry in Mobile */}
                            <div>
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#212761] mb-2">
                                <Building2 className="w-3.5 h-3.5 text-[#3EBA7C]" />
                                <span>By Industry</span>
                              </div>
                              <div className="grid grid-cols-2 gap-1">
                                {solutionsData.byIndustry.map((ind) => (
                                  <Link
                                    key={ind.slug}
                                    href={ind.href}
                                    onClick={onClose}
                                    className="py-1.5 px-2 rounded-lg text-xs font-medium text-[#171A2B] hover:text-[#212761] hover:bg-[#F7F7F7] truncate"
                                  >
                                    {ind.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="block py-3 text-base font-semibold text-[#171A2B] hover:text-[#212761] border-b border-[#E6E8EF]/60 transition-colors"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="p-6 bg-[#F7F7F7] border-t border-[#E6E8EF] flex flex-col gap-3">
              <Link
                href="/login"
                onClick={onClose}
                className="w-full py-3 text-center text-sm font-semibold text-[#212761] hover:bg-white rounded-xl border border-[#E6E8EF] transition-colors bg-white shadow-xs"
              >
                Log in
              </Link>
              <Button
                variant="primary"
                size="lg"
                as="a"
                href="#get-started"
                onClick={onClose}
                className="w-full shadow-sm"
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
