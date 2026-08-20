import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { serviceIconMap } from "@/lib/serviceIcons";

export function ServicesTeaser() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Services"
          description="Design and execution across every room of your home."
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/services#${service.slug}`}
                className="group rounded-2xl border border-line bg-warm-white p-6 transition-colors hover:border-accent"
              >
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 flex items-center gap-1.5 font-display text-lg text-ink">
                  {service.title}
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {service.shortDescription}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button to="/services" variant="outline">
            Discuss Your Requirement
          </Button>
        </div>
      </Container>
    </section>
  );
}
