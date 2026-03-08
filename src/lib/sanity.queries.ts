export const projectsQuery = `
  *[_type == "project"] | order(orderRank asc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    year,
    location,
    summary,
    heroImage,
    gallery,
    body
  }
`;

export const projectBySlugQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    year,
    location,
    summary,
    heroImage,
    gallery,
    body
  }
`;
