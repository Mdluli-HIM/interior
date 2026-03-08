import Link from "next/link";
import { experienceChapters } from "@/data/site";

export function ExperienceStrip() {
  return (
    <section className="content-section" data-reveal>
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">The experience</p>
          <h2>Quiet chapters. Strong atmosphere.</h2>
        </div>
        <p className="section-heading__copy">
          Each part of the resort should feel like its own world while still
          belonging to one refined system.
        </p>
      </div>

      <div className="chapter-grid">
        {experienceChapters.map((chapter) => (
          <article key={chapter.number} className="chapter-card">
            <span className="chapter-card__number">{chapter.number}</span>
            <h3>{chapter.title}</h3>
            <p>{chapter.copy}</p>
            <Link href={chapter.href}>Open chapter</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
