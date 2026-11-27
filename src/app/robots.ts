import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/account", "/orders"],
    },
    sitemap: `${BUSINESS_INFO.siteUrl}/sitemap.xml`,
  };
}
