import type { MetadataRoute } from "next";
import { allProjects } from "@/data/projects";
import { SHOW_PROJECTS } from "@/lib/site";

const SITE = "https://www.aneesh-pissay.in";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SHOW_PROJECTS) return [{ url: SITE, changeFrequency: "monthly", priority: 1 }];
  return [
    { url: SITE, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...allProjects.map((project) => ({
      url: `${SITE}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.8 : 0.7,
    })),
  ];
}
