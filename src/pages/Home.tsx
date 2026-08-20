import { Seo } from "@/components/seo/Seo";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { DesignBuildStory } from "@/components/home/DesignBuildStory";
import { ServicesTeaser } from "@/components/home/ServicesTeaser";
import { ProcessTeaser } from "@/components/home/ProcessTeaser";
import { DesignerTeaser } from "@/components/home/DesignerTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { LeadCta } from "@/components/home/LeadCta";

export function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <TrustStrip />
      <FeaturedProjects />
      <DesignBuildStory />
      <ServicesTeaser />
      <ProcessTeaser />
      <DesignerTeaser />
      <Testimonials />
      <LeadCta />
    </>
  );
}
