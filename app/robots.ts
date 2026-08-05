import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://www.unicrore.com/sitemap.xml",
    host: "https://www.unicrore.com",
  };
}
