/**
 * Single source of truth for business details.
 * Every value here is a placeholder — replace with real business
 * information and the whole site updates.
 */
export const siteConfig = {
  name: "[Studio Name]",
  shortName: "[Studio]",
  tagline: "From Concept to Completion.",
  positioningStatement:
    "A personalized residential interior design studio with the craftsmanship and execution capability to build what we design.",

  phone: "[+91 00000 00000]",
  whatsappNumber: "910000000000", // digits only, country code first, no symbols
  whatsappDefaultMessage:
    "Hi, I found your website and would like to discuss interiors for my home.",
  email: "[hello@example.com]",

  address: {
    line1: "[Studio address line 1]",
    line2: "[Area, City]",
    city: "[City]",
    region: "[State]",
    postalCode: "[Postal Code]",
    country: "IN",
    mapEmbedUrl: "", // add a Google Maps embed src once the studio address is confirmed
  },

  serviceArea: "[City/Region]",
  serviceAreasList: ["[City]", "[Nearby Area]", "[Nearby Area]"],

  hours: [
    { day: "Monday – Saturday", time: "[10:00 AM – 7:00 PM]" },
    { day: "Sunday", time: "By appointment" },
  ],

  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
  },

  designer: {
    name: "[Designer Name]",
  },

  seo: {
    defaultTitle: "[Studio Name] — Residential Interior Design & Craftsmanship",
    defaultDescription:
      "Thoughtfully designed interiors, custom-crafted and executed for the way you live. Residential interior design and end-to-end craftsmanship in [City/Region].",
    siteUrl: "https://example.com", // replace with the live domain before launch
    // Placeholder OG image — replace with a real 1200x630 photo-based image before launch.
    // (Some platforms, e.g. Facebook, don't render SVG og:image — swap for a .jpg/.png then.)
    ogImage: "/og-image.svg",
  },
} as const;

export function buildWhatsAppLink(message?: string) {
  const text = encodeURIComponent(message ?? siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function buildTelLink() {
  return `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
}
