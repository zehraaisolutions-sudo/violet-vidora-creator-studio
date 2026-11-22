import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/StudioPages";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "My Projects — Vidoora AI" },
      { name: "description", content: "Browse and search example video projects in Vidoora AI." },
      { property: "og:title", content: "My Projects — Vidoora AI" },
      { property: "og:description", content: "Browse and search example video projects in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});
