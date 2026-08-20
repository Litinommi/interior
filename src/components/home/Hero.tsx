import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <PlaceholderImage
          image={{ label: "Signature Living Room — Hero Image" }}
          className="opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
      </div>

      <Container className="relative z-10 pb-16 pt-40 md:pb-24">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-beige">
            Residential Interior Design &amp; Craftsmanship
          </p>
          <h1 className="font-display text-4xl leading-[1.1] text-warm-white md:text-6xl">
            Your Home, Designed Around You.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-warm-white/80 md:text-lg">
            Thoughtfully designed interiors, custom-crafted and executed for the way you live.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/start" variant="secondary" size="lg">
              Start Your Project
            </Button>
            <Button to="/projects" variant="outline" size="lg" className="border-warm-white/60 text-warm-white hover:bg-warm-white hover:text-ink">
              Explore Our Work
            </Button>
          </div>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
            className="mt-6 inline-flex items-center gap-2 text-sm text-warm-white/70 hover:text-warm-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Or chat with us on WhatsApp
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
