import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/StudioPages";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Plans — Vidoora AI" },
      { name: "description", content: "Explore upcoming Vidoora AI creator plans and billing options." },
      { property: "og:title", content: "Plans — Vidoora AI" },
      { property: "og:description", content: "Explore upcoming Vidoora AI creator plans and billing options." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});
