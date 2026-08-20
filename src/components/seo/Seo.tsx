import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/site";

export function Seo({
  title,
  description,
  path = "",
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}) {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.seo.defaultTitle;
  const resolvedDescription = description ?? siteConfig.seo.defaultDescription;
  const canonical = `${siteConfig.seo.siteUrl}${path}`;
  const ogImage = `${siteConfig.seo.siteUrl}${image ?? siteConfig.seo.ogImage}`;

  return (
    <Helmet>
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteConfig.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
