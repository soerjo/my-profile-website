import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

// Single-page site: only "/" is a real route (sections are anchors,
// not sitemap entries).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
