import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { siteConfig } from "@/config/site";
import { designBuildStory, processSteps } from "@/data/process";

export function About() {
  return (
    <>
      <Seo
        title="About"
        description="Our design philosophy, our design-then-build approach, and the process we follow from first conversation to handover."
        path="/about"
      />

      <section className="pb-8 pt-16 md:pt-24">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">About Us</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl text-ink md:text-5xl">
            Designed Around The Way You Live.
          </h1>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="aspect-4/5 max-w-md overflow-hidden rounded-2xl">
            <PlaceholderImage image={{ label: `${siteConfig.designer.name} — Portrait` }} />
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">{siteConfig.designer.name}</h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/70">
              Every home is different. The design should reflect lifestyle, family, space, storage
              needs, taste, budget and functionality — not a fixed template applied to every
              project.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/70">
              [Designer bio — background, design approach and philosophy will appear here.]
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-off-white py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl text-ink">{designBuildStory.headline}</h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/70">{designBuildStory.intro}</p>
            <p className="mt-6 font-display text-xl text-accent-dark">{designBuildStory.keyMessage}</p>
          </div>
          <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-2">
            {designBuildStory.steps.map((step, index) => (
              <li key={step} className="rounded-xl border border-line bg-warm-white p-4">
                <span className="text-xs font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-sm font-medium text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="process" className="scroll-mt-24 border-t border-line py-16 md:py-20">
        <Container>
          <h2 className="font-display text-3xl text-ink">Our Process</h2>
          <p className="mt-3 max-w-xl text-base text-charcoal/70">
            From first conversation to handover, every project follows the same clear structure.
          </p>

          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number}>
                <p className="font-display text-3xl text-accent">{step.number}</p>
                <p className="mt-2 font-medium text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-charcoal/60">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-charcoal py-20 text-center">
        <Container>
          <h2 className="font-display text-3xl text-warm-white md:text-4xl">
            Ready to start designing your home?
          </h2>
          <div className="mt-8">
            <Button to="/start" variant="secondary" size="lg">
              Start Your Project
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
