import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

/**
 * Pricing section foundation (no fabricated pricing - structure only).
 */
export default function Pricing() {
  return (
    <section className="py-20 bg-white" id="pricing">
      <Container>
        <SectionHeading
          eyebrow="Transparent Pricing"
          heading="Predictable plans tailored to your growth"
          description="Straightforward packages without hidden setup fees."
        />
        {/* Architectural placeholder structure */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl border border-[#E6E8EF] bg-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#212761] mb-2">Starter</h3>
              <p className="text-sm text-[#667085] mb-6">For single-shop retail and small ventures.</p>
            </div>
            <Button variant="outline" className="w-full">Choose Starter</Button>
          </div>
          <div className="p-8 rounded-2xl border-2 border-[#3EBA7C] bg-white flex flex-col justify-between relative shadow-lg">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-white bg-[#3EBA7C] px-3 py-1 rounded-full absolute -top-3 left-1/2 -translate-x-1/2">
                Popular
              </span>
              <h3 className="text-xl font-bold text-[#212761] mb-2">Growth</h3>
              <p className="text-sm text-[#667085] mb-6">For expanding businesses with multi-store needs.</p>
            </div>
            <Button variant="primary" className="w-full">Choose Growth</Button>
          </div>
          <div className="p-8 rounded-2xl border border-[#E6E8EF] bg-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#212761] mb-2">Enterprise</h3>
              <p className="text-sm text-[#667085] mb-6">Custom workflows, dedicated account support.</p>
            </div>
            <Button variant="secondary" className="w-full">Contact Sales</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
