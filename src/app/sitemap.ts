import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${profile.siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.siteUrl}${profile.resumeUrl}`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projects.map((project) => ({
      url: `${profile.siteUrl}/projects/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
