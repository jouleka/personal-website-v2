import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/resume", ...projects.map(projectPath)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
