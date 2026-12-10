import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/login", "/sign-up"],
    },
    sitemap: "https://volunteers.betterpangasinan.org/sitemap.xml",
  };
}
