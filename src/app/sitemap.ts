import type { MetadataRoute } from "next";
import { getAllNotes, getAllProjects } from "@/lib/content";
import { absolutePageUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const notes = getAllNotes();

  // Omit lastModified until reliable content modification dates are available.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absolutePageUrl("") },
    { url: absolutePageUrl("/projects") },
    { url: absolutePageUrl("/notes") },
    { url: absolutePageUrl("/about") },
  ];
  const projectRoutes = projects.map((post) => ({
    url: absolutePageUrl(`/projects/${post.slug}`),
  }));
  const noteRoutes = notes.map((post) => ({
    url: absolutePageUrl(`/notes/${post.slug}`),
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
