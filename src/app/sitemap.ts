import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BUSINESS_INFO.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
