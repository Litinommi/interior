import { z } from "zod";

export const propertyTypeOptions = ["Apartment", "Individual House", "Villa", "Renovation"] as const;
export const configurationOptions = ["1BHK", "2BHK", "3BHK", "4BHK+", "Other"] as const;
export const interestOptions = [
  "Complete Interior",
  "Kitchen",
  "Wardrobes",
  "Bedroom",
  "Living Room",
  "Custom Furniture",
] as const;
export const budgetOptions = [
  "Below ₹5L",
  "₹5–10L",
  "₹10–20L",
  "₹20–30L",
  "₹30L+",
  "Prefer to discuss",
] as const;
export const startOptions = ["Immediately", "1–3 months", "3–6 months", "Just exploring"] as const;

const phoneRegex = /^[+]?[\d\s-]{7,15}$/;

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name."),
    phone: z.string().trim().regex(phoneRegex, "Please enter a valid phone number."),
    whatsappSameAsPhone: z.boolean(),
    whatsapp: z.string().trim().optional(),
    propertyType: z.enum(propertyTypeOptions, { message: "Please select a property type." }),
    configuration: z.enum(configurationOptions, { message: "Please select a configuration." }),
    location: z.string().trim().min(2, "Please tell us your location."),
    interestedIn: z.array(z.enum(interestOptions)).min(1, "Please select at least one option."),
    budget: z.enum(budgetOptions, { message: "Please select a budget range." }),
    expectedStart: z.enum(startOptions, { message: "Please select an expected start." }),
    message: z.string().trim().max(600, "Please keep the message under 600 characters.").optional(),
    // Honeypot field — real users never fill this in; bots that autofill every field do.
    company: z.string().max(0, "").optional(),
  })
  .refine((data) => data.whatsappSameAsPhone || (data.whatsapp && phoneRegex.test(data.whatsapp)), {
    message: "Please enter a valid WhatsApp number.",
    path: ["whatsapp"],
  });

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const enquiryDefaultValues: EnquiryFormValues = {
  name: "",
  phone: "",
  whatsappSameAsPhone: true,
  whatsapp: "",
  propertyType: "Apartment",
  configuration: "2BHK",
  location: "",
  interestedIn: [],
  budget: "Prefer to discuss",
  expectedStart: "Just exploring",
  message: "",
  company: "",
};
