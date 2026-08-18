import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * HowItWorks section foundation.
 */
export default function HowItWorks() {
  const steps = [
    { step: "01", title: "Set up your workspace", desc: "Add your branches, products, and user accounts." },
    { step: "02", title: "Record daily activities", desc: "Run sales, log incoming stock, and manage payments effortlessly." },
    { step: "03", title: "Gain actionable clarity", desc: "View real-time reports, profit margins, and automated stock alerts." },
  ];

  return (
    <section className="py-20 bg-[#F7F7F7]" id="how-it-works">
      <Container>
        <SectionHeading
          eyebrow="Simple Workflow"
          heading="Get up and running in 3 simple steps"
          description="A frictionless setup process with no complicated IT overhead."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="bg-white p-8 rounded-2xl border border-[#E6E8EF]">
              <span className="text-2xl font-bold text-[#3EBA7C]">{s.step}</span>
              <h3 className="text-lg font-bold text-[#212761] mt-3 mb-2">{s.title}</h3>
              <p className="text-sm text-[#667085]">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
