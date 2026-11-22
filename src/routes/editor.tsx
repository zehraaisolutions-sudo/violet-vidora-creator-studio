import { createFileRoute } from "@tanstack/react-router";
import { CreativeToolPage } from "@/components/StudioPages";

export const Route = createFileRoute("/editor")({
  head: () => ({
    meta: [
      { title: "Video Editor — Vidoora AI" },
      { name: "description", content: "Explore sample scene editing and creative notes in Vidoora AI." },
      { property: "og:title", content: "Video Editor — Vidoora AI" },
      { property: "og:description", content: "Explore sample scene editing and creative notes in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CreativeToolPage tool="editor" />,
});
