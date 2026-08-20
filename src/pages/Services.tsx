import { Check } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { services } from "@/data/services";
import { serviceIconMap } from "@/lib/serviceIcons";
import { ServiceSchema } from "@/components/seo/ServiceSchema";

export function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Complete home interiors, modular kitchens, wardrobes, living rooms, bedrooms, custom carpentry and interior design guidance."
        path="/services"
      />
      {services.map((service) => (
        <ServiceSchema key={service.id} service={service} />
      ))}

      <section className="pb-8 pt-16 md:pt-24">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">What We Do</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl text-ink md:text-5xl">Services</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">
            Design and execution across every room of your home — chosen individually or as one
            complete project.
          </p>
        </Container>
      </section>

      {services.map((service, index) => {
        const Icon = serviceIconMap[service.icon];
        const imageFirst = index % 2 === 1;
        return (
          <section
            key={service.id}
            id={service.slug}
            className="scroll-mt-24 border-t border-line py-16 md:py-20"
          >
            <Container className="grid gap-10 md:grid-cols-2 md:items-center">
              <div className={imageFirst ? "md:order-2" : ""}>
                <Icon className="h-7 w-7 text-accent" aria-hidden="true" />
                <h2 className="mt-4 font-display text-3xl text-ink">{service.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-charcoal/70">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-charcoal/80">
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`aspect-4/3 overflow-hidden rounded-2xl ${imageFirst ? "md:order-1" : ""}`}
              >
                <PlaceholderImage image={{ label: service.title }} />
              </div>
            </Container>
          </section>
        );
      })}

      <section className="border-t border-line bg-charcoal py-20 text-center">
        <Container>
          <h2 className="font-display text-3xl text-warm-white md:text-4xl">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-warm-white/70">
            Tell us about your home and we'll help you figure out the right scope.
          </p>
          <div className="mt-8">
            <Button to="/start" variant="secondary" size="lg">
              Discuss Your Requirement
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
