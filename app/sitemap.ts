import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const routes = [
    "",
    "/about",
    "/project",
    "/agawood-project",
    "/tjc-mango-project",
    "/sustainable-agriculture",
    "/invest-with-us",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...routes.map((route, index) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: index === 0 ? 1 : 0.8,
    })),
  ];
}
