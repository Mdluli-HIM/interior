import type { Metadata } from "next";
import { SimplePageShell } from "@/components/site/simple-page-shell";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Boma dinners, terrace breakfasts, chef-led menus, and destination dining.",
};

export default function DiningPage() {
  return (
    <SimplePageShell
      eyebrow="Dining"
      title="Fire, seasonality, and hospitality with a strong sense of place."
      intro="This will become the dining story page with custom iconography, chef sections, menus, and editorial food presentation."
      items={[
        {
          title: "Boma Evenings",
          copy: "Live-fire cooking and intimate gathering under open sky.",
        },
        {
          title: "Terrace Breakfasts",
          copy: "Quiet mornings, wide views, and a slower start to the day.",
        },
        {
          title: "Cellar & Pairings",
          copy: "Carefully selected wines and regional pairings for private service.",
        },
      ]}
    />
  );
}
