import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Wellness",
  description: "Spa, movement, recovery, hydro, and restorative experiences.",
};

export default function WellnessPage() {
  return (
    <SimplePageShell
      eyebrow="Wellness"
      title="A softer chapter built around restoration, water, and silence."
      intro="This page will later mirror the refined amenity storytelling you liked, but in a more African resort language."
      items={[
        {
          title: "Spa Suites",
          copy: "Massage and body rituals grounded in calm and privacy.",
        },
        {
          title: "Movement Studio",
          copy: "Yoga, breathwork, and tailored recovery sessions.",
        },
        {
          title: "Hydro & Heat",
          copy: "Pools, steam, and temperature-led wellness journeys.",
        },
      ]}
    />
  );
}
