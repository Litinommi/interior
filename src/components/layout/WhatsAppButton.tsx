import { buildWhatsAppLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";

/**
 * Floating WhatsApp entry point. Hidden on small screens where the
 * MobileStickyCta bar already surfaces a WhatsApp action, so the two
 * don't compete for the same thumb-reachable space.
 */
export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noreferrer noopener"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 md:flex"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
