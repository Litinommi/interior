export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  propertyType: string;
  photo?: string;
}

/**
 * No real testimonials have been provided yet.
 * Replace these placeholders with real customer quotes — never invent reviews.
 */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "[Customer testimonial will appear here]",
    name: "[Customer Name]",
    location: "[Location]",
    propertyType: "[Property Type]",
  },
  {
    id: "2",
    quote: "[Customer testimonial will appear here]",
    name: "[Customer Name]",
    location: "[Location]",
    propertyType: "[Property Type]",
  },
  {
    id: "3",
    quote: "[Customer testimonial will appear here]",
    name: "[Customer Name]",
    location: "[Location]",
    propertyType: "[Property Type]",
  },
];
