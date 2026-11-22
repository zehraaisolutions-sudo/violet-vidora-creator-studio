import { createFileRoute } from "@tanstack/react-router";
import { TemplatesPage } from "@/components/StudioPages";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: "Video Templates — Vidoora AI" },
      { name: "description", content: "Browse Vidoora AI sample formats for travel, social, and marketing videos." },
      { property: "og:title", content: "Video Templates — Vidoora AI" },
      { property: "og:description", content: "Browse Vidoora AI sample formats for travel, social, and marketing videos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TemplatesPage,
});
