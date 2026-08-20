import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const [first, ...rest] = featured;

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Recent Projects"
            description="A look at how design intent carries through to the finished home."
          />
          <Button to="/projects" variant="outline">
            View All Projects
          </Button>
        </div>

        {featured.length > 0 && (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {first && <ProjectCard project={first} size="large" className="md:col-span-2" />}
            {rest.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
