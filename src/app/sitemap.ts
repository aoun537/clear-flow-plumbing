import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
import { allNavLinks } from "@/config/navigation";

const { seo } = businessConfig;

/** Higher priority for the pages that drive enquiries. */
const PRIORITY: Record<string, number> = {
  "/": 1,
  "/services": 0.9,
  "/contact": 0.9,
  "/locations": 0.8,
  "/projects": 0.7,
  "/reviews": 0.7,
  "/about": 0.7,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Every route in the nav config is listed automatically — add a page there
  // and it appears here without a second edit.
  const pages: MetadataRoute.Sitemap = allNavLinks.map((link) => ({
    url: `${seo.url}${link.href === "/" ? "" : link.href}`,
    lastModified: now,
    changeFrequency: link.href === "/" ? "weekly" : "monthly",
    priority: PRIORITY[link.href] ?? 0.6,
  }));

  const legal: MetadataRoute.Sitemap = ["/privacy", "/terms"].map((path) => ({
    url: `${seo.url}${path}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...pages, ...legal];
}
