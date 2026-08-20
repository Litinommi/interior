import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { designBuildStory } from "@/data/process";

export function DesignBuildStory() {
  return (
    <section className="bg-off-white py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <SectionHeading eyebrow="Our Advantage" title={designBuildStory.headline} />
          <p className="mt-6 text-base leading-relaxed text-charcoal/70">{designBuildStory.intro}</p>
          <p className="mt-6 font-display text-xl text-accent-dark">{designBuildStory.keyMessage}</p>
        </div>

        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-2">
          {designBuildStory.steps.map((step, index) => (
            <li
              key={step}
              className="rounded-xl border border-line bg-warm-white p-4"
            >
              <span className="text-xs font-medium text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm font-medium text-ink">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
