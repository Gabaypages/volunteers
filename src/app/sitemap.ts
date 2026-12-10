import type { MetadataRoute } from "next";

const BASE_URL = "https://volunteers.betterpangasinan.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/volunteers", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/opportunities", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/projects", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/projects/lgus", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/open-roles", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/code-of-conduct", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
