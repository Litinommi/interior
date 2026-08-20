import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function Start() {
  return (
    <>
      <Seo
        title="Start Your Project"
        description="Tell us about your home and requirements, and we'll get back to you to discuss your interior design project."
        path="/start"
      />

      <section className="py-16 md:py-24">
        <Container className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Start Your Project</p>
          <h1 className="mt-3 font-display text-4xl text-ink md:text-5xl">
            Let's Design Your Home.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Share a few details about your space and requirement, and we'll reach out to discuss
            your project.
          </p>

          <div className="mt-10 rounded-2xl border border-line bg-off-white p-6 md:p-8">
            <EnquiryForm context="start_page" />
          </div>
        </Container>
      </section>
    </>
  );
}
