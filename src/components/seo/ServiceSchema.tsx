import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/site";
import type { Service } from "@/data/services";

export function ServiceSchema({ service }: { service: Service }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.description,
    areaServed: siteConfig.serviceArea,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.name,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
