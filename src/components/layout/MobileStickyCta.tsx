import { Phone } from "lucide-react";
import { buildTelLink, buildWhatsAppLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";

export function MobileStickyCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-warm-white/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={buildTelLink()}
        onClick={() => trackEvent("phone_click", { location: "mobile_sticky_bar" })}
        className="flex flex-1 items-center justify-center gap-2 border-r border-line py-4 text-sm font-medium text-charcoal"
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noreferrer noopener"
        onClick={() => trackEvent("whatsapp_click", { location: "mobile_sticky_bar" })}
        className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] py-4 text-sm font-medium text-white"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
