"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 bg-[#212761] text-white relative overflow-hidden" id="get-started">
      {/* Subtle background ambient highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3EBA7C]/10 blur-[120px] rounded-full pointer-events-none" />

      <Container size="md" className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35 }}
        >
          {/* Eyebrow */}
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3EBA7C] bg-[#3EBA7C]/15 border border-[#3EBA7C]/30 px-3.5 py-1.5 rounded-full mb-6">
            READY TO GET STARTED?
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 max-w-2xl mx-auto leading-tight">
            Bring your business into one connected system.
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#E6E8EF]/80 max-w-xl mx-auto mb-10 leading-relaxed">
            See how Lunar can fit the way your business works.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-lg shadow-[#3EBA7C]/20 text-base"
              as="a"
              href="/pricing"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 hover:border-white/40 text-base"
              as="a"
              href="/pricing"
            >
              Explore Pricing
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
