export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  includes: string[];
  icon: "home" | "chef-hat" | "door-closed" | "sofa" | "bed-double" | "hammer" | "ruler";
}

export const services: Service[] = [
  {
    id: "complete-home-interiors",
    slug: "complete-home-interiors",
    title: "Complete Home Interiors",
    shortDescription:
      "Complete interior planning and execution for residential homes.",
    description:
      "End-to-end interior design and execution for your entire home — from initial space planning through to final handover, so every room works together as one considered design.",
    includes: ["Space planning", "Room-by-room design", "Material selection", "Execution & installation"],
    icon: "home",
  },
  {
    id: "modular-kitchens",
    slug: "modular-kitchens",
    title: "Modular Kitchens",
    shortDescription:
      "Custom kitchen layouts designed around functionality and lifestyle.",
    description:
      "Kitchens designed around how you actually cook and live — layout, storage, and finishes chosen for daily functionality as much as appearance.",
    includes: ["Layout planning", "Storage design", "Countertop & finish selection", "Appliance integration"],
    icon: "chef-hat",
  },
  {
    id: "wardrobes-storage",
    slug: "wardrobes-storage",
    title: "Wardrobes & Storage",
    shortDescription: "Space-efficient storage designed for the actual room.",
    description:
      "Wardrobes and storage solutions built to fit the real dimensions and needs of your room, not a generic template — maximizing space without crowding it.",
    includes: ["Custom wardrobe design", "Loft & storage optimization", "Finish & hardware selection"],
    icon: "door-closed",
  },
  {
    id: "living-rooms",
    slug: "living-rooms",
    title: "Living Rooms",
    shortDescription:
      "TV units, storage, furniture and complete living-room concepts.",
    description:
      "Living spaces designed as a complete concept — seating, storage, TV units and furniture that work together and reflect how your family actually uses the room.",
    includes: ["TV unit design", "Storage & display units", "Furniture layout", "Lighting guidance"],
    icon: "sofa",
  },
  {
    id: "bedrooms",
    slug: "bedrooms",
    title: "Bedrooms",
    shortDescription:
      "Wardrobes, beds, side units and personalized bedroom interiors.",
    description:
      "Bedroom interiors designed around rest and routine — wardrobes, beds and side units chosen to fit your space, storage needs and personal taste.",
    includes: ["Wardrobe & bed design", "Side units", "Storage planning", "Finish selection"],
    icon: "bed-double",
  },
  {
    id: "custom-carpentry",
    slug: "custom-carpentry",
    title: "Custom Carpentry",
    shortDescription:
      "Furniture and woodwork designed specifically for the customer's space.",
    description:
      "One-off furniture and woodwork built specifically for your space and requirement, when off-the-shelf simply won't fit or won't last.",
    includes: ["Custom furniture design", "Material selection", "In-house manufacturing", "Installation"],
    icon: "hammer",
  },
  {
    id: "interior-design",
    slug: "interior-design",
    title: "Interior Design",
    shortDescription:
      "Space planning, layouts, visual concepts, materials and design guidance.",
    description:
      "Design-only guidance for homeowners who want a clear plan — space planning, layouts, visual concepts and material direction before any work begins.",
    includes: ["Space planning", "Concept & layout design", "Material & finish guidance"],
    icon: "ruler",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
