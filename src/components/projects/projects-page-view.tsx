"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";
import { projects } from "@/data/projects";

const pageImages = {
  hero: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2400&q=80",
};

export function ProjectsPageView() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-page-hero__media img",
        { scale: 1.08, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.4, ease: "power3.out" },
      );

      gsap.fromTo(
        ".projects-page-hero__grid > *",
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        },
      );

      gsap.utils
        .toArray<HTMLElement>("[data-projects-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 85%",
              },
            },
          );
        });

      gsap.to(".projects-page-hero__media img", {
        yPercent: 8,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".projects-page-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.utils
        .toArray<HTMLElement>(".project-archive-card")
        .forEach((card) => {
          const image = card.querySelector(".project-archive-card__image img");

          card.addEventListener("mouseenter", () => {
            gsap.to(card, { y: -5, duration: 0.25, ease: "power2.out" });
            if (image) {
              gsap.to(image, {
                scale: 1.04,
                duration: 0.45,
                ease: "power2.out",
              });
            }
          });

          card.addEventListener("mouseleave", () => {
            gsap.to(card, { y: 0, duration: 0.28, ease: "power2.out" });
            if (image) {
              gsap.to(image, { scale: 1, duration: 0.45, ease: "power2.out" });
            }
          });
        });
    }, rootRef);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="page-shell">
      <SiteHeader />

      <main className="projects-page">
        <section className="projects-page-hero">
          <div className="projects-page-hero__inner">
            <div className="projects-page-hero__media">
              <Image
                src={pageImages.hero}
                alt="Projects archive hero"
                fill
                priority
                sizes="100vw"
              />
            </div>

            <div className="projects-page-hero__grid">
              <div className="projects-page-hero__title">
                <p className="eyebrow">Projects</p>
                <h1>
                  A curated archive of interiors, residences, and spatial
                  studies.
                </h1>
              </div>

              <div className="projects-page-hero__caption">
                <p className="projects-page-hero__captionLabel">Archive Note</p>
                <p>
                  A slower way to explore the studio’s work — by atmosphere,
                  proportion, materiality, and project story.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="projects-page-intro container" data-projects-reveal>
          <div className="projects-page-intro__rule" />
          <div className="projects-page-intro__grid">
            <p className="eyebrow">Archive</p>
            <h2>
              Each project is presented as a distinct editorial chapter, while
              still belonging to one quiet and recognizable studio language.
            </h2>
          </div>
        </section>

        <section className="projects-page-featured container">
          <div className="projects-page-featured__header" data-projects-reveal>
            <p className="eyebrow">Featured Selection</p>
            <p className="projects-page-featured__note">
              A smaller set of projects with stronger visual contrast and
              broader spatial character.
            </p>
          </div>

          <div className="projects-page-featured__list">
            {projects.map((project, index) => (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`project-archive-card ${
                  index === 1 ? "project-archive-card--offset" : ""
                }`}
                data-projects-reveal
              >
                <div className="project-archive-card__image">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="33vw"
                  />
                </div>

                <div className="project-archive-card__meta">
                  <div className="project-archive-card__row">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-archive-card__row project-archive-card__row--muted">
                    <span>{project.location}</span>
                    <span>View Project</span>
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>

        <section className="projects-page-list container">
          <div className="projects-page-list__header" data-projects-reveal>
            <p className="eyebrow">All Projects</p>
            <h2>A complete index of the current collection.</h2>
          </div>

          <div className="projects-list-table">
            {projects.map((project, index) => (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="projects-list-row"
                data-projects-reveal
              >
                <span className="projects-list-row__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="projects-list-row__title">
                  {project.title}
                </span>
                <span className="projects-list-row__type">
                  {project.category}
                </span>
                <span className="projects-list-row__location">
                  {project.location}
                </span>
                <span className="projects-list-row__year">{project.year}</span>
              </TransitionLink>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
