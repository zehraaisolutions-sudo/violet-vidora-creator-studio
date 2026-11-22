import { createFileRoute } from "@tanstack/react-router";
import { CreativeToolPage } from "@/components/StudioPages";

export const Route = createFileRoute("/subtitles")({
  head: () => ({
    meta: [
      { title: "Subtitles — Vidoora AI" },
      { name: "description", content: "Prepare caption text and subtitle styling in Vidoora AI." },
      { property: "og:title", content: "Subtitles — Vidoora AI" },
      { property: "og:description", content: "Prepare caption text and subtitle styling in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CreativeToolPage tool="subtitles" />,
});
