import type { MetadataRoute } from "next";
import { reinventTalk } from "@/content/reinvent-talk";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, { url: `${siteUrl}${reinventTalk.path}` }];
}
