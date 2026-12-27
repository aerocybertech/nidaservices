import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nidaservices.org.uk/sitemap.xml",
    host: "https://nidaservices.org.uk",
  };
}
