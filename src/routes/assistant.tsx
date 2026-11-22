import { createFileRoute } from "@tanstack/react-router";
import { CreativeToolPage } from "@/components/StudioPages";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "AI Assistant — Vidoora AI" },
      { name: "description", content: "Prepare creative briefs, hooks, and scene concepts in Vidoora AI." },
      { property: "og:title", content: "AI Assistant — Vidoora AI" },
      { property: "og:description", content: "Prepare creative briefs, hooks, and scene concepts in Vidoora AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CreativeToolPage tool="assistant" />,
});
