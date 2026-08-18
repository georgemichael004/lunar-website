import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Testimonials section foundation (structure ready for real client feedback).
 */
export default function Testimonials() {
  return (
    <section className="py-20 bg-[#F7F7F7]" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Customer Stories"
          heading="What business leaders say about Lunar"
          description="Real outcomes from growing companies using Lunar ERP to simplify daily operations."
        />
        {/* Placeholder cards for real testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl bg-white border border-[#E6E8EF]">
            <p className="text-sm text-[#667085] italic mb-4">
              “Customer feedback and case study insights will be featured here.”
            </p>
            <div className="font-semibold text-sm text-[#212761]">Business Operator</div>
            <div className="text-xs text-[#667085]">Retail Chain</div>
          </div>
          <div className="p-8 rounded-2xl bg-white border border-[#E6E8EF]">
            <p className="text-sm text-[#667085] italic mb-4">
              “Customer feedback and case study insights will be featured here.”
            </p>
            <div className="font-semibold text-sm text-[#212761]">Operations Manager</div>
            <div className="text-xs text-[#667085]">Distribution Group</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
