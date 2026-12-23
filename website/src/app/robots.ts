import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Open to every crawler, AI assistants included.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
