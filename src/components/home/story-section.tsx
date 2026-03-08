import Link from "next/link";
import { storyMoments } from "@/data/site";

export function StorySection() {
  return (
    <section className="story-section" data-reveal>
      <div className="story-section__intro">
        <p className="section-eyebrow">A slower rhythm</p>
        <h2>
          Designed for people who want the wild without giving up refinement.
        </h2>
      </div>

      <div className="story-section__grid">
        <div className="story-section__panel">
          <p className="story-section__quote">
            “Not a loud safari website. A restrained digital experience with
            cinematic tension, editorial spacing, and luxurious clarity.”
          </p>
        </div>

        <div className="story-section__panel story-section__panel--list">
          {storyMoments.map((moment) => (
            <div key={moment} className="story-section__moment">
              {moment}
            </div>
          ))}

          <Link href="/contact" className="button button--light">
            Make an enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
