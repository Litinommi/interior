import { projectCategories, type ProjectCategory } from "@/data/projects";

type Filter = ProjectCategory | "All";
const filters: Filter[] = ["All", ...projectCategories];

export function ProjectFilterBar({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (filter: Filter) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      {filters.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "border-charcoal bg-charcoal text-warm-white"
                : "border-line bg-warm-white text-charcoal hover:border-charcoal"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
