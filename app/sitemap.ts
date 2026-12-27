import type { MetadataRoute } from "next";
import { appeals } from "@/lib/content";

const siteUrl = "https://nidaservices.org.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/our-work", "/appeals", "/zakat", "/donate", "/contact"];

  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path || "/"}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...appeals.map((appeal) => ({
      url: `${siteUrl}/appeals/${appeal.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
