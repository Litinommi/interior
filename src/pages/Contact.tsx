import { useEffect } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { siteConfig, buildTelLink, buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function Contact() {
  useEffect(() => {
    trackEvent("contact_page_viewed");
  }, []);

  return (
    <>
      <Seo
        title="Contact"
        description={`Get in touch with ${siteConfig.name} for residential interior design and craftsmanship in ${siteConfig.serviceArea}.`}
        path="/contact"
      />

      <section className="pb-8 pt-16 md:pt-24">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Get In Touch</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl text-ink md:text-5xl">Contact</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">
            Tell us about your home and we'll get back to you to discuss your project.
          </p>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm text-charcoal/50">Phone</p>
                  <a
                    href={buildTelLink()}
                    onClick={() => trackEvent("phone_click", { location: "contact_page" })}
                    className="font-medium text-ink hover:text-accent"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm text-charcoal/50">WhatsApp</p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => trackEvent("whatsapp_click", { location: "contact_page" })}
                    className="font-medium text-ink hover:text-accent"
                  >
                    Chat with us
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm text-charcoal/50">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="font-medium text-ink hover:text-accent">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm text-charcoal/50">Studio</p>
                  <p className="font-medium text-ink">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </p>
                  <p className="mt-1 text-sm text-charcoal/60">
                    Serving {siteConfig.serviceAreasList.join(", ")}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm text-charcoal/50">Hours</p>
                  {siteConfig.hours.map((h) => (
                    <p key={h.day} className="font-medium text-ink">
                      {h.day}: {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            <div className="mt-8 aspect-4/3 overflow-hidden rounded-2xl border border-line bg-off-white">
              {siteConfig.address.mapEmbedUrl ? (
                <iframe
                  title="Studio location"
                  src={siteConfig.address.mapEmbedUrl}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center text-wood-dark">
                  <MapPin className="h-6 w-6 opacity-40" aria-hidden="true" />
                  <span className="px-4 text-xs font-medium uppercase tracking-wide opacity-70">
                    Map — Studio address to be added
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-off-white p-6 lg:col-span-3 md:p-8">
            <EnquiryForm context="contact_page" />
          </div>
        </Container>
      </section>
    </>
  );
}
