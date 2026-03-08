import Link from "next/link";
import { PageHero } from "./page-hero";

type Item = {
  title: string;
  copy: string;
};

type SimplePageShellProps = {
  eyebrow: string;
  title: string;
  intro: string;
  items: Item[];
  ctaHref?: string;
  ctaLabel?: string;
};

export function SimplePageShell({
  eyebrow,
  title,
  intro,
  items,
  ctaHref = "/contact",
  ctaLabel = "Plan your stay",
}: SimplePageShellProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />

      <section className="content-section">
        <div className="content-grid">
          {items.map((item) => (
            <article key={item.title} className="content-card">
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="page-cta">
          <Link href={ctaHref} className="button button--light">
            {ctaLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
