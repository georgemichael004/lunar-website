import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

/**
 * Bottom Call to Action section foundation.
 */
export default function CTA() {
  return (
    <section className="py-20 bg-[#212761] text-white" id="cta">
      <Container size="md" className="text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
          Ready to simplify your business operations?
        </h2>
        <p className="text-base sm:text-lg text-[#E6E8EF]/80 mb-8 max-w-xl mx-auto">
          Start your free trial today or speak to our team to see Lunar ERP in action.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-4">
          <Button variant="primary" size="lg">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" className="bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white">
            Schedule a Demo
          </Button>
        </div>
      </Container>
    </section>
  );
}
