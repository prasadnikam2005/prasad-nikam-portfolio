import type { MetadataRoute } from "next";
import { SITE_URL, projects } from "@/data/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [SITE_URL, ...projects.map((p) => `${SITE_URL}/projects/${p.slug}`)].map((url) => ({ url, lastModified: new Date() }));
}
