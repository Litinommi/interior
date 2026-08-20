import { Link } from "react-router-dom";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  size = "default",
  className = "",
}: {
  project: Project;
  size?: "default" | "large";
  className?: string;
}) {
  return (
    <Link to={`/projects/${project.slug}`} className={`group block ${className}`}>
      <div
        className={`relative overflow-hidden rounded-2xl bg-beige ${
          size === "large" ? "aspect-4/3 md:aspect-16/10" : "aspect-4/3"
        }`}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
          <PlaceholderImage image={project.images[0] ?? { label: project.title }} />
        </div>
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {project.categories.slice(0, 2).map((category) => (
            <Tag key={category} className="bg-warm-white/90">
              {category}
            </Tag>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-display text-xl text-ink group-hover:text-accent">{project.title}</h3>
        <p className="mt-1 text-sm text-charcoal/60">
          {project.propertyType} · {project.location}
        </p>
      </div>
    </Link>
  );
}
