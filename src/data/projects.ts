export type ProjectCategory =
  | "Apartments"
  | "Individual Houses"
  | "Kitchens"
  | "Bedrooms"
  | "Living Rooms"
  | "Complete Interiors";

export const projectCategories: ProjectCategory[] = [
  "Apartments",
  "Individual Houses",
  "Kitchens",
  "Bedrooms",
  "Living Rooms",
  "Complete Interiors",
];

export interface ProjectImage {
  /** Room/stage label — shown on the placeholder frame and used as alt text. */
  label: string;
  /** Optional real image path once photography is available (e.g. /projects/slug/living-room.jpg). */
  src?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  propertyType: string;
  configuration: string;
  style: string;
  categories: ProjectCategory[];
  summary: string;
  requirement: string;
  challenge: string;
  approach: string;
  execution: string;
  services: string[];
  scope: string[];
  images: ProjectImage[];
  beforeImages: ProjectImage[];
  conceptImages: ProjectImage[];
  finalImages: ProjectImage[];
  featured: boolean;
}

/**
 * SAMPLE / TEMPLATE PROJECTS
 * These illustrate the project data structure and page layouts only.
 * Every concrete detail is bracketed as a placeholder — replace with
 * real project photography and details before launch. Do not present
 * these as completed work.
 */
export const projects: Project[] = [
  {
    id: "1",
    slug: "sample-3bhk-apartment",
    title: "[Project Title] — 3BHK Apartment",
    location: "[Locality, City]",
    propertyType: "Apartment",
    configuration: "3BHK",
    style: "[Design Style, e.g. Modern Minimal]",
    categories: ["Apartments", "Complete Interiors", "Kitchens"],
    summary:
      "[One or two sentences summarizing this project once real details are added.]",
    requirement:
      "[Describe what the homeowner asked for — family size, lifestyle, must-haves, constraints of the space.]",
    challenge:
      "[Describe the specific space-planning or design challenge this project presented.]",
    approach:
      "[Describe how the layout, materials, and design concept were developed to solve it.]",
    execution:
      "[Describe how the design was carried through manufacturing, installation and finishing.]",
    services: ["Complete Interior", "Modular Kitchen", "Wardrobes"],
    scope: ["Living Room", "Kitchen", "Wardrobes", "Bedrooms", "TV Unit"],
    images: [{ label: "Living Room" }, { label: "Kitchen" }, { label: "Master Bedroom" }],
    beforeImages: [{ label: "Before — Living Room" }],
    conceptImages: [{ label: "Concept — Living Room Layout" }],
    finalImages: [{ label: "Final — Living Room" }, { label: "Final — Kitchen" }],
    featured: true,
  },
  {
    id: "2",
    slug: "sample-individual-house",
    title: "[Project Title] — Individual House",
    location: "[Locality, City]",
    propertyType: "Individual House",
    configuration: "4BHK+",
    style: "[Design Style, e.g. Contemporary Warm]",
    categories: ["Individual Houses", "Complete Interiors", "Living Rooms"],
    summary:
      "[One or two sentences summarizing this project once real details are added.]",
    requirement:
      "[Describe what the homeowners asked for when moving into a newly constructed house.]",
    challenge:
      "[Describe the specific design challenge — multiple living areas, family needs, storage, etc.]",
    approach:
      "[Describe the room-by-room design approach and material palette chosen.]",
    execution:
      "[Describe the build and installation process across the house.]",
    services: ["Complete Interior", "Living Room", "Custom Carpentry"],
    scope: ["Living Room", "Dining", "Bedrooms", "Study", "TV Unit"],
    images: [{ label: "Living Room" }, { label: "Dining Area" }],
    beforeImages: [{ label: "Before — Living Room" }],
    conceptImages: [{ label: "Concept — Living Room" }],
    finalImages: [{ label: "Final — Living Room" }, { label: "Final — Dining" }],
    featured: true,
  },
  {
    id: "3",
    slug: "sample-modular-kitchen",
    title: "[Project Title] — Modular Kitchen",
    location: "[Locality, City]",
    propertyType: "Apartment",
    configuration: "2BHK",
    style: "[Design Style, e.g. Handleless Modern]",
    categories: ["Kitchens", "Apartments"],
    summary:
      "[One or two sentences summarizing this kitchen project once real details are added.]",
    requirement:
      "[Describe the homeowner's kitchen requirement — layout constraints, storage needs, cooking habits.]",
    challenge: "[Describe the specific layout or space challenge.]",
    approach: "[Describe the kitchen layout, storage and material decisions.]",
    execution: "[Describe manufacturing, installation and finishing.]",
    services: ["Modular Kitchen"],
    scope: ["Kitchen", "Utility"],
    images: [{ label: "Kitchen" }],
    beforeImages: [{ label: "Before — Kitchen" }],
    conceptImages: [{ label: "Concept — Kitchen Layout" }],
    finalImages: [{ label: "Final — Kitchen" }],
    featured: true,
  },
  {
    id: "4",
    slug: "sample-master-bedroom",
    title: "[Project Title] — Master Bedroom & Wardrobes",
    location: "[Locality, City]",
    propertyType: "Apartment",
    configuration: "3BHK",
    style: "[Design Style, e.g. Warm Contemporary]",
    categories: ["Bedrooms", "Apartments"],
    summary: "[One or two sentences summarizing this bedroom project.]",
    requirement: "[Describe storage needs, layout constraints and personal taste.]",
    challenge: "[Describe the specific challenge — space, storage, light.]",
    approach: "[Describe the wardrobe layout and material palette chosen.]",
    execution: "[Describe manufacturing and installation.]",
    services: ["Bedroom", "Wardrobes"],
    scope: ["Bedroom", "Wardrobes", "Side Units"],
    images: [{ label: "Master Bedroom" }],
    beforeImages: [{ label: "Before — Bedroom" }],
    conceptImages: [{ label: "Concept — Wardrobe Layout" }],
    finalImages: [{ label: "Final — Bedroom" }],
    featured: false,
  },
  {
    id: "5",
    slug: "sample-living-room",
    title: "[Project Title] — Living Room & TV Unit",
    location: "[Locality, City]",
    propertyType: "Apartment",
    configuration: "2BHK",
    style: "[Design Style, e.g. Minimal Warm]",
    categories: ["Living Rooms", "Apartments"],
    summary: "[One or two sentences summarizing this living room project.]",
    requirement: "[Describe the homeowner's requirement for the living space.]",
    challenge: "[Describe the specific layout or storage challenge.]",
    approach: "[Describe the TV unit, storage and seating design approach.]",
    execution: "[Describe manufacturing and installation.]",
    services: ["Living Room", "Custom Carpentry"],
    scope: ["Living Room", "TV Unit", "Storage"],
    images: [{ label: "Living Room" }],
    beforeImages: [{ label: "Before — Living Room" }],
    conceptImages: [{ label: "Concept — TV Unit" }],
    finalImages: [{ label: "Final — Living Room" }],
    featured: false,
  },
  {
    id: "6",
    slug: "sample-complete-renovation",
    title: "[Project Title] — Complete Home Renovation",
    location: "[Locality, City]",
    propertyType: "Renovation",
    configuration: "3BHK",
    style: "[Design Style, e.g. Contemporary Warm]",
    categories: ["Complete Interiors", "Apartments"],
    summary: "[One or two sentences summarizing this renovation project.]",
    requirement: "[Describe why the homeowner wanted to renovate and what mattered to them.]",
    challenge: "[Describe constraints of working within an existing structure.]",
    approach: "[Describe the room-by-room design approach.]",
    execution: "[Describe the renovation build and installation process.]",
    services: ["Complete Interior", "Modular Kitchen", "Wardrobes", "Living Room"],
    scope: ["Living Room", "Kitchen", "Bedrooms", "Wardrobes"],
    images: [{ label: "Living Room" }, { label: "Kitchen" }],
    beforeImages: [{ label: "Before — Living Room" }, { label: "Before — Kitchen" }],
    conceptImages: [{ label: "Concept — Living Room" }],
    finalImages: [{ label: "Final — Living Room" }, { label: "Final — Kitchen" }],
    featured: false,
  },
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory | "All") {
  if (category === "All") return projects;
  return projects.filter((p) => p.categories.includes(category));
}
