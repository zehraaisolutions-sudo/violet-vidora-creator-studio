import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/StudioPages";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Vidoora AI — Creative Video Studio" },
    { name: "description", content: "Explore Vidoora AI's creative workspace for video concepts, templates, voiceovers, and subtitles." },
    { property: "og:title", content: "Vidoora AI — Creative Video Studio" },
    { property: "og:description", content: "Shape your next video idea in Vidoora AI's creator workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LandingPage,
});
