"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/projects";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";

type ProjectDetailProps = {
  project: Project;
  nextProject: Project;
};

export function ProjectDetail({ project, nextProject }: ProjectDetailProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-hero__image img",
        { scale: 1.08, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1.5,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        ".project-meta__titleBlock > *",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      gsap.fromTo(
        ".project-meta__facts > div",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.35,
        },
      );

      gsap.utils
        .toArray<HTMLElement>("[data-detail-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
              },
            },
          );
        });

      gsap.to(".project-hero__image img", {
        yPercent: 8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.15,
        },
      });

      gsap.utils
        .toArray<HTMLElement>(".project-gallery__item")
        .forEach((item, index) => {
          const image = item.querySelector("img");

          gsap.fromTo(
            item,
            { autoAlpha: 0, y: 50 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              delay: index * 0.05,
              scrollTrigger: {
                trigger: item,
                start: "top 86%",
              },
            },
          );

          if (image) {
            gsap.to(image, {
              yPercent: index % 2 === 0 ? 8 : -8,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            });
          }
        });

      gsap.fromTo(
        ".project-next__link > *",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".project-next",
            start: "top 84%",
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="page-shell">
      <SiteHeader />

      <main className="project-page">
        <section className="project-hero">
          <div className="project-hero__inner">
            <div className="project-hero__image">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                priority
                sizes="100vw"
              />
            </div>
          </div>
        </section>

        <section className="project-meta container">
          <div className="project-meta__titleBlock">
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="project-meta__intro">{project.intro}</p>
          </div>

          <div className="project-meta__facts">
            <div>
              <span>Year</span>
              <p>{project.year}</p>
            </div>
            <div>
              <span>Location</span>
              <p>{project.location}</p>
            </div>
            <div>
              <span>Scope</span>
              <p>{project.category}</p>
            </div>
          </div>
        </section>

        <section className="project-body container">
          <div className="project-body__lead" data-detail-reveal>
            <p className="eyebrow">Project Narrative</p>
            <h2>
              Designed as a sequence of light, material, and proportion rather
              than a collection of isolated rooms.
            </h2>
          </div>

          <div className="project-body__text">
            {project.body.map((paragraph) => (
              <p key={paragraph} data-detail-reveal>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="project-gallery container">
          {project.gallery.map((image, index) => (
            <div
              key={image}
              className={`project-gallery__item ${
                index === 1 ? "project-gallery__item--offset" : ""
              }`}
            >
              <Image
                src={image}
                alt={`${project.title} gallery image ${index + 1}`}
                fill
                sizes="50vw"
              />
            </div>
          ))}
        </section>

        <section className="project-next">
          <div className="container project-next__inner">
            <p className="eyebrow">Continue Reading</p>
            <TransitionLink
              href={`/projects/${nextProject.slug}`}
              className="project-next__link"
            >
              <span className="project-next__label">
                {nextProject.category}
              </span>
              <h2>{nextProject.title}</h2>
            </TransitionLink>
          </div>
        </section>
      </main>
    </div>
  );
}
