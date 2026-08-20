import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { processSteps } from "@/data/process";

export function ProcessTeaser() {
  return (
    <section className="bg-off-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A Clear Process, From Start to Handover"
          align="center"
        />

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-7">
          {processSteps.map((step) => (
            <div key={step.number} className="text-center">
              <p className="font-display text-2xl text-accent">{step.number}</p>
              <p className="mt-2 text-sm font-medium text-ink">{step.title}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/start" variant="primary">
            Book a Consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
