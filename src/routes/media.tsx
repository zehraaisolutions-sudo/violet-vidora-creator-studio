import { createFileRoute } from "@tanstack/react-router";
import { MediaPage } from "@/components/StudioPages";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Library — Vidoora AI" },
      { name: "description", content: "Browse example media and select local video and image files in Vidoora AI." },
      { property: "og:title", content: "Media Library — Vidoora AI" },
      { property: "og:description", content: "Browse example media and select local video and image files in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediaPage,
});
