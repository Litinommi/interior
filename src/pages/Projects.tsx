import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilterBar } from "@/components/projects/ProjectFilterBar";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";

type Filter = ProjectCategory | "All";

function isValidFilter(value: string | null): value is Filter {
  return value === "All" || projectCategories.includes(value as ProjectCategory);
}

export function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const active: Filter = isValidFilter(categoryParam) ? categoryParam : "All";

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.categories.includes(active))),
    [active],
  );

  function handleChange(filter: Filter) {
    if (filter === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: filter });
    }
  }

  return (
    <>
      <Seo
        title="Our Projects"
        description="Browse residential interior design and craftsmanship projects — apartments, individual houses, kitchens, bedrooms and complete home interiors."
        path="/projects"
      />

      <section className="pb-8 pt-16 md:pt-24">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Our Work</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl text-ink md:text-5xl">Projects</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">
            A look at how design intent carries through to the finished home, across apartments,
            individual houses and every room in between.
          </p>

          <div className="mt-8">
            <ProjectFilterBar active={active} onChange={handleChange} />
          </div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          {filtered.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-charcoal/60">No projects in this category yet.</p>
          )}
        </Container>
      </section>
    </>
  );
}
