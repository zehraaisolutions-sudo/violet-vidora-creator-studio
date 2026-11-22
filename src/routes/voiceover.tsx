import { createFileRoute } from "@tanstack/react-router";
import { CreativeToolPage } from "@/components/StudioPages";

export const Route = createFileRoute("/voiceover")({
  head: () => ({
    meta: [
      { title: "Voiceover Studio — Vidoora AI" },
      { name: "description", content: "Prepare narration scripts and voice direction in Vidoora AI." },
      { property: "og:title", content: "Voiceover Studio — Vidoora AI" },
      { property: "og:description", content: "Prepare narration scripts and voice direction in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CreativeToolPage tool="voiceover" />,
});
