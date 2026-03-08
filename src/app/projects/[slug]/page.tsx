import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { placeholderProjects, getProjectBySlug } from "@/data/projects";
import { hasSanity, sanityClient } from "@/lib/sanity.client";
import { projectBySlugQuery } from "@/lib/sanity.queries";
import { urlFor } from "@/lib/sanity.image";
import { SiteHeader } from "@/components/site/site-header";

type SanityProject = {
  title: string;
  slug: string;
  category: string;
  year?: string;
  location?: string;
  summary?: string;
  heroImage?: unknown;
  gallery?: unknown[];
  body?: unknown;
};

async function loadProject(slug: string) {
  if (hasSanity && sanityClient) {
    const project = await sanityClient.fetch<SanityProject | null>(
      projectBySlugQuery,
      { slug },
    );
    if (project) return project;
  }

  return getProjectBySlug(slug) ?? null;
}

export async function generateStaticParams() {
  return placeholderProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await loadProject(slug);

  if (!project) notFound();

  const isSanityProject = !(
    "gallery" in project &&
    Array.isArray(project.gallery) &&
    typeof project.gallery[0] === "string"
  );

  const title = project.title;
  const category = project.category;
  const year = "year" in project ? project.year : undefined;
  const location = "location" in project ? project.location : undefined;
  const summary = "summary" in project ? project.summary : undefined;

  const heroSrc =
    isSanityProject && "heroImage" in project && project.heroImage
      ? (urlFor(project.heroImage)?.width(1800).url() ??
        placeholderProjects[0].heroImage)
      : "heroImage" in project
        ? String(project.heroImage)
        : placeholderProjects[0].heroImage;

  const gallery =
    isSanityProject && "gallery" in project && Array.isArray(project.gallery)
      ? project.gallery
          .map((item) => urlFor(item)?.width(1600).url())
          .filter((item): item is string => Boolean(item))
      : "gallery" in project && Array.isArray(project.gallery)
        ? project.gallery
        : [];

  return (
    <div className="page-shell">
      <SiteHeader />

      <main className="project-detail">
        <section className="project-detail__hero">
          <div className="project-detail__heroImage">
            <Image src={heroSrc} alt={title} fill priority sizes="100vw" />
          </div>
        </section>

        <section className="project-detail__intro container">
          <div>
            <p className="eyebrow">{category}</p>
            <h1>{title}</h1>
          </div>

          <div className="project-detail__meta">
            {year ? (
              <p>
                <span>Year</span>
                {year}
              </p>
            ) : null}
            {location ? (
              <p>
                <span>Location</span>
                {location}
              </p>
            ) : null}
            {summary ? (
              <p>
                <span>Summary</span>
                {summary}
              </p>
            ) : null}
          </div>
        </section>

        <section className="project-detail__body container">
          {"body" in project && Array.isArray(project.body) ? (
            <div className="project-detail__richtext">
              {project.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="project-detail__richtext">
              <PortableText value={"body" in project ? project.body : []} />
            </div>
          )}
        </section>

        {gallery.length > 0 ? (
          <section className="project-detail__gallery container">
            {gallery.map((image, index) => (
              <div
                key={`${title}-${index}`}
                className={`project-detail__galleryItem ${
                  index % 2 === 1 ? "project-detail__galleryItem--offset" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={`${title} image ${index + 1}`}
                  fill
                  sizes="50vw"
                />
              </div>
            ))}
          </section>
        ) : null}

        <section className="project-detail__footer container">
          <Link href="/" className="project-detail__backLink">
            Back to projects
          </Link>
        </section>
      </main>
    </div>
  );
}
