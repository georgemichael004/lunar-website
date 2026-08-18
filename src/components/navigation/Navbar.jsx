"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight, Building2, Layers, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MobileMenu from "@/components/navigation/MobileMenu";
import { mainNavigation, solutionsData } from "@/data/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const megaMenuRef = useRef(null);
  const solutionsBtnRef = useRef(null);

  // Handle scroll detection for subtle shadow elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mega menu on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(event.target) &&
        solutionsBtnRef.current &&
        !solutionsBtnRef.current.contains(event.target)
      ) {
        setSolutionsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 bg-white/95 backdrop-blur-md border-b ${
          isScrolled ? "border-[#E6E8EF] shadow-[0_2px_12px_-4px_rgba(33,39,97,0.06)]" : "border-[#E6E8EF]"
        }`}
      >
        <Container className="flex items-center justify-between h-20">
          {/* Lunar Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3EBA7C] rounded-lg p-1 -ml-1 transition-opacity hover:opacity-90"
            aria-label="Lunar ERP Homepage"
          >
            <Image
              src="/brand/lunar-logo-no-bg.png"
              alt="Lunar ERP"
              width={132}
              height={34}
              priority
              style={{ width: "auto" }}
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Main Navigation"
          >
            {mainNavigation.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.name} className="relative">
                    <button
                      ref={solutionsBtnRef}
                      type="button"
                      onClick={() => setSolutionsOpen(!solutionsOpen)}
                      onMouseEnter={() => setSolutionsOpen(true)}
                      aria-expanded={solutionsOpen}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        solutionsOpen
                          ? "text-[#212761] bg-[#F7F7F7]"
                          : "text-[#667085] hover:text-[#212761] hover:bg-[#F7F7F7]/60"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          solutionsOpen ? "rotate-180 text-[#3EBA7C]" : "text-[#667085]"
                        }`}
                      />
                    </button>

                    {/* Solutions Mega Menu Dropdown */}
                    <AnimatePresence>
                      {solutionsOpen && (
                        <motion.div
                          ref={megaMenuRef}
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          onMouseLeave={() => setSolutionsOpen(false)}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[720px] max-w-[92vw] z-50"
                        >
                          <div className="bg-white rounded-2xl border border-[#E6E8EF] shadow-[0_20px_40px_-15px_rgba(33,39,97,0.12)] p-6 overflow-hidden">
                            <div className="grid grid-cols-12 gap-6">
                              {/* By Business Need */}
                              <div className="col-span-5 border-r border-[#E6E8EF] pr-5">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#212761] mb-4">
                                  <Layers className="w-4 h-4 text-[#3EBA7C]" />
                                  <span>By Business Need</span>
                                </div>
                                <div className="space-y-2">
                                  {solutionsData.byNeed.map((need) => (
                                    <Link
                                      key={need.slug}
                                      href={need.href}
                                      onClick={() => setSolutionsOpen(false)}
                                      className="group block p-2.5 rounded-xl transition-colors hover:bg-[#F7F7F7]"
                                    >
                                      <div className="text-sm font-semibold text-[#171A2B] group-hover:text-[#212761] flex items-center justify-between">
                                        <span>{need.name}</span>
                                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#3EBA7C]" />
                                      </div>
                                      <p className="text-xs text-[#667085] leading-relaxed mt-0.5 line-clamp-1">
                                        {need.description}
                                      </p>
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              {/* By Industry */}
                              <div className="col-span-7 pl-1">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#212761] mb-4">
                                  <Building2 className="w-4 h-4 text-[#3EBA7C]" />
                                  <span>By Industry</span>
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  {solutionsData.byIndustry.map((ind) => (
                                    <Link
                                      key={ind.slug}
                                      href={ind.href}
                                      onClick={() => setSolutionsOpen(false)}
                                      className="group p-2 rounded-xl transition-colors hover:bg-[#F7F7F7] flex flex-col"
                                    >
                                      <span className="text-xs font-semibold text-[#171A2B] group-hover:text-[#212761]">
                                        {ind.name}
                                      </span>
                                      <span className="text-[11px] text-[#667085] truncate">
                                        {ind.tag}
                                      </span>
                                    </Link>
                                  ))}
                                </div>

                                <div className="mt-4 pt-3 border-t border-[#E6E8EF] flex items-center justify-between text-xs text-[#667085]">
                                  <span className="inline-flex items-center gap-1 text-[#3EBA7C] font-medium">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Built for African commerce
                                  </span>
                                  <span className="text-[11px] text-[#667085]">
                                    Multi-branch & offline POS
                                  </span>
                                </div>
                              </div>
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
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#667085] hover:text-[#212761] hover:bg-[#F7F7F7]/60 transition-colors"
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Action / Auth Area */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-[#212761] hover:text-[#3EBA7C] transition-colors px-3 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3EBA7C]"
            >
              Log in
            </Link>
            <Button
              variant="primary"
              size="md"
              as="a"
              href="#get-started"
              className="shadow-sm font-medium tracking-tight hover:shadow transition-all"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#212761] hover:bg-[#F7F7F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3EBA7C] transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between items-center">
                <span
                  className={`w-6 h-0.5 bg-[#212761] rounded-full transition-all duration-200 ${
                    mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-[#212761] rounded-full transition-all duration-200 ${
                    mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-[#212761] rounded-full transition-all duration-200 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
