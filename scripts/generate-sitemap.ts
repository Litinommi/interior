import { writeFileSync } from "node:fs";
import { projects } from "../src/data/projects.ts";

// Replace with the live domain before launch (kept independent from src/config/site.ts
// so this script has no dependency on the app's alias/build setup).
const SITE_URL = "https://example.com";

const staticRoutes = ["/", "/projects", "/services", "/about", "/contact", "/start"];
const projectRoutes = projects.map((p) => `/projects/${p.slug}`);
const routes = [...staticRoutes, ...projectRoutes];

const urlEntries = routes
  .map(
    (route) => `  <url>
    <loc>${SITE_URL}${route}</loc>
  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml written with ${routes.length} routes`);
