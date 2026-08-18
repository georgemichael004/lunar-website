import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * African Business Focus section foundation.
 */
export default function AfricaSection() {
  return (
    <section className="py-20 bg-white" id="african-businesses">
      <Container>
        <SectionHeading
          eyebrow="Built for Africa"
          heading="Engineered for real-world African operating conditions"
          description="Designed to accommodate multi-currency, fluctuating connectivity, local tax rules, and mobile payment ecosystems."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl border border-[#E6E8EF] bg-[#F7F7F7]">
            <h3 className="font-bold text-[#212761] mb-2">Offline Resilience</h3>
            <p className="text-sm text-[#667085]">Keep recording sales and stock even during internet dropouts.</p>
          </div>
          <div className="p-6 rounded-2xl border border-[#E6E8EF] bg-[#F7F7F7]">
            <h3 className="font-bold text-[#212761] mb-2">Mobile Money & Multi-Currency</h3>
            <p className="text-sm text-[#667085]">Native integrations for popular regional settlement options.</p>
          </div>
          <div className="p-6 rounded-2xl border border-[#E6E8EF] bg-[#F7F7F7]">
            <h3 className="font-bold text-[#212761] mb-2">Fast Onboarding</h3>
            <p className="text-sm text-[#667085]">Get your store and staff up and operational in minutes.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
