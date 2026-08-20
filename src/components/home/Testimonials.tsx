import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-off-white py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="Client Voices" title="What Homeowners Say" align="center" />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-warm-white p-6"
            >
              <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/80">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-medium text-ink">{testimonial.name}</p>
                <p className="text-xs text-charcoal/60">
                  {testimonial.propertyType} · {testimonial.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
