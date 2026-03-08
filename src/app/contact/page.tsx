import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reservations, private enquiries, travel planning, and hosted experiences.",
};

export default function ContactPage() {
  return (
    <SimplePageShell
      eyebrow="Contact"
      title="Begin the journey with a private enquiry."
      intro="For now this is a premium placeholder. Next we can build the actual enquiry form, WhatsApp CTA, and reservation conversion flow."
      items={[
        {
          title: "Reservations",
          copy: "Room, villa, and seasonal stay planning for individuals and couples.",
        },
        {
          title: "Private Travel",
          copy: "Tailored transfers, hosted itineraries, and curated multi-night journeys.",
        },
        {
          title: "Events & Retreats",
          copy: "Small-scale luxury gatherings, wellness retreats, and private celebrations.",
        },
      ]}
      ctaLabel="Email reservations"
      ctaHref="mailto:reservations@amahlereserve.com"
    />
  );
}
