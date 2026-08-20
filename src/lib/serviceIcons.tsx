import { Home, ChefHat, DoorClosed, Sofa, BedDouble, Hammer, Ruler, type LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";

export const serviceIconMap: Record<Service["icon"], LucideIcon> = {
  home: Home,
  "chef-hat": ChefHat,
  "door-closed": DoorClosed,
  sofa: Sofa,
  "bed-double": BedDouble,
  hammer: Hammer,
  ruler: Ruler,
};
