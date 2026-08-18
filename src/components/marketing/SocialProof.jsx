import Container from "@/components/ui/Container";

/**
 * SocialProof / Trust section foundation.
 */
export default function SocialProof() {
  return (
    <section className="py-12 bg-[#F7F7F7] border-y border-[#E6E8EF]" id="social-proof">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#667085] mb-6">
          Trusted by growing businesses across the region
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          {/* Real partner logos will be placed here during landing page design */}
          <div className="text-sm font-semibold text-[#171A2B]">Retail Enterprises</div>
          <div className="text-sm font-semibold text-[#171A2B]">Logistics Hubs</div>
          <div className="text-sm font-semibold text-[#171A2B]">Commercial Distributors</div>
          <div className="text-sm font-semibold text-[#171A2B]">Healthcare Providers</div>
        </div>
      </Container>
    </section>
  );
}
