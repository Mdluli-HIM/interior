export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  summary: string;
  intro: string;
  image: string;
  heroImage: string;
  gallery: string[];
  body: string[];
};

export const projects: Project[] = [
  {
    slug: "providence-residence",
    title: "Providence Residence",
    category: "Private Residential",
    year: "2025",
    location: "Cape Town",
    summary:
      "A quiet residential interior shaped by natural light, warm oak, mineral plaster, and carefully reduced detailing.",
    intro:
      "A residence designed around calm transitions, softened daylight, and an edited palette of oak, plaster, and stone.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
    ],
    body: [
      "The project began with a desire to make the home feel quieter, clearer, and more breathable. Walls were simplified, thresholds widened, and the relationship between public and private rooms made more fluid.",
      "Materially, the house was reduced to a restrained palette of pale timber, mineral plaster, brushed metal, and tactile fabric. This gave the interiors depth without visual noise.",
      "Rather than dramatize every room, the design allows atmosphere to build gradually. The result is an interior that feels calm, lived-in, and quietly luxurious.",
    ],
  },
  {
    slug: "house-on-the-ridge",
    title: "House on the Ridge",
    category: "Interior Architecture",
    year: "2024",
    location: "Johannesburg",
    summary:
      "An elevated home where long sightlines, stone textures, and tailored joinery create a sense of calm precision.",
    intro:
      "An architectural interior shaped by line, proportion, integrated storage, and a more grounded material language.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=2400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
    ],
    body: [
      "This house was approached through interior architecture first: proportion, joinery, circulation, and the shaping of visual axes across the plan.",
      "Custom elements were designed to feel integrated rather than decorative. Storage dissolves into walls, seating emerges from the architecture, and textures carry the character of the rooms.",
      "The final experience is one of calm precision — a home with a strong spatial language that still feels warm and inhabitable.",
    ],
  },
  {
    slug: "gallery-apartment",
    title: "Gallery Apartment",
    category: "Hospitality",
    year: "2026",
    location: "Pretoria",
    summary:
      "A hospitality-led apartment concept with sculptural furniture, quiet contrast, and art-driven atmosphere.",
    intro:
      "A more curated, gallery-like interior built around contrast, sculptural pieces, and a slower visual rhythm.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
    ],
    body: [
      "The apartment was imagined as a place where hospitality and residential intimacy overlap. Furniture pieces were selected as though composing a visual spread.",
      "Contrast was used more deliberately here: softer walls against darker accents, sculptural forms against quiet surfaces, and art as punctuation rather than decoration.",
      "The result is a space that feels composed and memorable, with enough restraint to let each gesture remain meaningful.",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
