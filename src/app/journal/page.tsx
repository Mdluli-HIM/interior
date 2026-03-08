import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, architecture notes, safari seasons, dining narratives, and resort editorial.",
};

export default function JournalPage() {
  return (
    <SimplePageShell
      eyebrow="Journal"
      title="Stories that deepen the atmosphere beyond the stay."
      intro="This will become the SEO and storytelling layer: articles, seasonal guides, design notes, and destination narratives."
      items={[
        {
          title: "Seasonal Sightings",
          copy: "What changes across migration, grassland, and weather cycles.",
        },
        {
          title: "Inside the Architecture",
          copy: "How materials, shadow, and framing shape the retreat experience.",
        },
        {
          title: "The Art of Hosting",
          copy: "Service, ritual, timing, and what premium hospitality feels like here.",
        },
      ]}
    />
  );
}
