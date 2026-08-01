import type { MetadataRoute } from "next";
import { seo } from "@/config/business";

/** Served at /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The form endpoint has nothing to index.
      disallow: "/api/",
    },
    sitemap: `${seo.url}/sitemap.xml`,
  };
}
