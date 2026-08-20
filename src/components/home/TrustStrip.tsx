import { Home, Hammer, Users, ClipboardCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: Home, label: "Residential Interiors" },
  { icon: Hammer, label: "Custom Craftsmanship" },
  { icon: Users, label: "Personalized Design" },
  { icon: ClipboardCheck, label: "End-to-End Execution" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-warm-white py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
              <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-sm font-medium text-charcoal">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
