export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Discover", description: "Understand the customer and their lifestyle." },
  { number: "02", title: "Measure", description: "Understand the actual space." },
  { number: "03", title: "Design", description: "Create layouts and concepts." },
  { number: "04", title: "Visualize", description: "Show the customer what the finished space can look like." },
  { number: "05", title: "Build", description: "Experienced craftsmen execute the design." },
  { number: "06", title: "Install", description: "Complete installation and finishing." },
  { number: "07", title: "Handover", description: "Deliver the completed space." },
];

export const designBuildStory = {
  headline: "We Don't Just Build Furniture. We Design the Space Around It.",
  intro:
    "We understand the space first. Every project starts with design — not a saw. That means you see your home before a single cut is made.",
  keyMessage: "The customer sees the design before execution begins.",
  steps: [
    "Understand the customer",
    "Plan the space",
    "Create the design",
    "Visualize the result",
    "Select materials",
    "Build",
    "Install",
    "Finish",
  ],
};
