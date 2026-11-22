import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/StudioPages";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Overview — Vidoora AI" },
      { name: "description", content: "Explore your Vidoora AI video workspace and recent sample projects." },
      { property: "og:title", content: "Overview — Vidoora AI" },
      { property: "og:description", content: "Explore your Vidoora AI video workspace and recent sample projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});
