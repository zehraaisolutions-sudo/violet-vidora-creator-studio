import { createFileRoute } from "@tanstack/react-router";
import { CreatePage } from "@/components/StudioPages";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create a Video — Vidoora AI" },
      { name: "description", content: "Prepare text-to-video and image-to-video concepts in Vidoora AI." },
      { property: "og:title", content: "Create a Video — Vidoora AI" },
      { property: "og:description", content: "Prepare text-to-video and image-to-video concepts in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreatePage,
});
