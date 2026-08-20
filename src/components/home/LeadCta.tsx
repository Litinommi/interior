import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function LeadCta() {
  return (
    <section id="start" className="py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Let's Talk"
            title="Planning Your New Home?"
            description="Tell us what you're looking for and let's explore what we can create together."
          />
        </div>

        <div className="rounded-2xl border border-line bg-off-white p-6 md:p-8">
          <EnquiryForm context="home_lead_cta" />
        </div>
      </Container>
    </section>
  );
}
