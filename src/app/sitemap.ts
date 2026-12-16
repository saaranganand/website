import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      // Generated at build time, so this is the date of the latest deploy
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
