export type JournalEntry = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "designing-with-restraint",
    category: "Essay",
    title: "Designing with restraint",
    excerpt:
      "Why the most memorable interiors are often the ones that remove more than they add.",
    date: "March 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "light-as-material",
    category: "Journal",
    title: "Light as material",
    excerpt:
      "Thinking about daylight not as background, but as one of the primary materials in a room.",
    date: "February 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "the-pace-of-a-home",
    category: "Essay",
    title: "The pace of a home",
    excerpt:
      "A room is not only seen, it is entered, crossed, and remembered through rhythm.",
    date: "January 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "materials-that-age-well",
    category: "Notebook",
    title: "Materials that age well",
    excerpt:
      "Oak, limewash, mineral plaster, stone, and why quieter finishes often hold attention longer.",
    date: "December 2025",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
  },
];
