import { Seo } from "@/components/seo/Seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="flex min-h-[60vh] items-center justify-center py-24">
        <Container className="text-center">
          <p className="font-display text-6xl text-accent">404</p>
          <h1 className="mt-4 font-display text-3xl text-ink">Page not found</h1>
          <p className="mt-3 text-charcoal/70">
            The page you're looking for doesn't exist or may have moved.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/">Back to Home</Button>
            <Button to="/projects" variant="outline">
              View Projects
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
