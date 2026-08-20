import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { siteConfig, buildTelLink, buildWhatsAppLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";

const exploreLinks = [
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = [
  { label: "Complete Home Interiors", to: "/services#complete-home-interiors" },
  { label: "Modular Kitchens", to: "/services#modular-kitchens" },
  { label: "Wardrobes & Storage", to: "/services#wardrobes-storage" },
  { label: "Custom Carpentry", to: "/services#custom-carpentry" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-off-white">
      <Container className="grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        <div>
          <p className="font-display text-xl text-ink">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/70">
            {siteConfig.positioningStatement}
          </p>
          <div className="mt-5 flex gap-3">
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-charcoal hover:border-accent hover:text-accent"
              >
                Instagram
              </a>
            )}
            {siteConfig.social.facebook && (
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-charcoal hover:border-accent hover:text-accent"
              >
                Facebook
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Explore">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">Explore</p>
          <ul className="mt-4 space-y-3">
            {exploreLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-charcoal/80 hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">Services</p>
          <ul className="mt-4 space-y-3">
            {serviceLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-charcoal/80 hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
            <li>
              <a
                href={buildTelLink()}
                onClick={() => trackEvent("phone_click", { location: "footer" })}
                className="hover:text-ink"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                className="inline-flex items-center gap-2 hover:text-ink"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                {siteConfig.email}
              </a>
            </li>
            <li className="pt-1 text-charcoal/60">
              {siteConfig.address.line1}, {siteConfig.address.line2}
            </li>
            <li className="text-charcoal/60">Serving {siteConfig.serviceArea}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-charcoal/60 md:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Design + Craftsmanship + Execution</p>
        </Container>
      </div>
    </footer>
  );
}
