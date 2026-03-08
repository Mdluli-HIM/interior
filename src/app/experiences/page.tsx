import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Game drives, bush walks, sunset rituals, and curated wilderness experiences.",
};

export default function ExperiencesPage() {
  return (
    <SimplePageShell
      eyebrow="Experiences"
      title="The reserve unfolds through guided rhythm and rare encounters."
      intro="Later this becomes a cinematic chapter page with pinned storytelling, seasonal modules, and map-driven exploration."
      items={[
        {
          title: "Sunrise Game Drives",
          copy: "The stillest hour, the sharpest light, the first movement on the plains.",
        },
        {
          title: "Tracking Walks",
          copy: "Closer, slower, and more grounded in the intelligence of the terrain.",
        },
        {
          title: "Private Sundowners",
          copy: "A golden-hour pause staged in selected viewpoints across the reserve.",
        },
      ]}
    />
  );
}
