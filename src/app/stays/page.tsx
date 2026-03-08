import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Stays",
  description:
    "Suites, villas, decks, plunge pools, and private safari living.",
};

export default function StaysPage() {
  return (
    <SimplePageShell
      eyebrow="Suites & Villas"
      title="Private rooms shaped by light, texture, and horizon."
      intro="This page will later become the full dynamic stays experience with filters, room detail pages, immersive gallery transitions, and enquiry flow."
      items={[
        {
          title: "Bush Suites",
          copy: "Intimate, warm, and layered with natural textures.",
        },
        {
          title: "Canopy Villas",
          copy: "Elevated living with wider views and deeper privacy.",
        },
        {
          title: "Family Residences",
          copy: "Connected volumes for longer, quieter stays together.",
        },
      ]}
    />
  );
}
