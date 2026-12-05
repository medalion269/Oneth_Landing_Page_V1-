import type { MetadataRoute } from "next";
import { FIRMS_PATH, SITE_URL } from "@/lib/site";

// Add a line here for each new page (docs/DECISIONS.md, L29). A new page must also set its own `alternates.canonical`
// and `openGraph.url`: the root layout's "/" would otherwise name the home page as its canonical.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date() },
    { url: `${SITE_URL}${FIRMS_PATH}`, lastModified: new Date() },
  ];
}
