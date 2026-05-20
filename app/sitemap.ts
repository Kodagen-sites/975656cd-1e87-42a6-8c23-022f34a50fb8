import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl;
  const now = new Date();
  const staticPages = ["/", "/about", "/lookbook", "/services", "/contact", "/privacy", "/terms"];
  const servicePages = siteConfig.services.map((s) => `/services/${s.slug}`);

  return [...staticPages, ...servicePages].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1.0 : path.startsWith("/services") ? 0.7 : 0.5,
  }));
}
