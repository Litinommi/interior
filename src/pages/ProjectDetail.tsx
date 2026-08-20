import { useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { BeforeAfterSlider } from "@/components/projects/BeforeAfterSlider";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getProjectBySlug } from "@/data/projects";
import { buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    if (project) trackEvent("project_viewed", { slug: project.slug, title: project.title });
  }, [project]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const hasTransformation = project.beforeImages[0] && project.finalImages[0];

  return (
    <>
      <Seo
        title={project.title}
        description={project.summary}
        path={`/projects/${project.slug}`}
      />

      <section className="pb-10 pt-16 md:pt-24">
        <Container>
          <Link to="/projects" className="text-sm text-charcoal/60 hover:text-ink">
            ← All Projects
          </Link>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.categories.map((category) => (
              <Tag key={category}>{category}</Tag>
            ))}
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-4xl text-ink md:text-5xl">
            {project.title}
          </h1>

          <dl className="mt-6 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-charcoal/50">Location</dt>
              <dd className="mt-1 font-medium text-ink">{project.location}</dd>
            </div>
            <div>
              <dt className="text-charcoal/50">Property</dt>
              <dd className="mt-1 font-medium text-ink">{project.propertyType}</dd>
            </div>
            <div>
              <dt className="text-charcoal/50">Configuration</dt>
              <dd className="mt-1 font-medium text-ink">{project.configuration}</dd>
            </div>
            <div>
              <dt className="text-charcoal/50">Style</dt>
              <dd className="mt-1 font-medium text-ink">{project.style}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.map((image) => (
              <div key={image.label} className="aspect-4/3 overflow-hidden rounded-2xl">
                <PlaceholderImage image={image} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-off-white py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-ink">The Requirement</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{project.requirement}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">The Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{project.challenge}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">Our Approach</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{project.approach}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">Execution</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{project.execution}</p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-display text-2xl text-ink">Scope of Work</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.scope.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </Container>
      </section>

      {hasTransformation && (
        <section className="py-16 md:py-20">
          <Container>
            <h2 className="font-display text-2xl text-ink">Before → After</h2>
            <p className="mt-2 max-w-xl text-sm text-charcoal/60">
              Drag the slider to compare the space before the project and after completion.
            </p>
            <div className="mt-6">
              <BeforeAfterSlider before={project.beforeImages[0]} after={project.finalImages[0]} />
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-line bg-charcoal py-20 text-center">
        <Container>
          <h2 className="font-display text-3xl text-warm-white md:text-4xl">
            Love this project? Let's design yours.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/start" variant="secondary" size="lg">
              Start Your Project
            </Button>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => trackEvent("whatsapp_click", { location: "project_detail_cta" })}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-white/60 px-8 py-4 text-base font-medium text-warm-white transition-colors hover:bg-warm-white hover:text-ink"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
