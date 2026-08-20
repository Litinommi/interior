import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { siteConfig } from "@/config/site";

export function DesignerTeaser() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-2 md:items-center">
        <div className="aspect-4/5 max-w-md overflow-hidden rounded-2xl md:order-2">
          <PlaceholderImage image={{ label: `${siteConfig.designer.name} — Portrait` }} />
        </div>

        <div className="md:order-1">
          <SectionHeading eyebrow="The Designer" title="Designed Around The Way You Live." />
          <p className="mt-6 text-base leading-relaxed text-charcoal/70">
            Every home is different. Your design should reflect your lifestyle, your family, your
            space, your storage needs, your taste, your budget and how you actually use each room —
            not a template.
          </p>
          <p className="mt-4 font-display text-lg text-ink">— {siteConfig.designer.name}</p>
          <div className="mt-8">
            <Button to="/about" variant="outline">
              Meet the Designer
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
