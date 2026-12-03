import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = projects.map((project) => ({
    url: `https://lezhava.dev/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://lezhava.dev",
      lastModified: new Date(),
    },
    ...projectUrls,
  ];
}