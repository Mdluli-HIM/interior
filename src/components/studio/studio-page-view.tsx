"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";

const images = {
  hero: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2400&q=80",
  chapterA:
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
  chapterB:
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
};

const practiceItems = [
  {
    title: "Private Residential",
    copy: "Homes shaped through atmosphere, proportion, light, and a reduced material language.",
  },
  {
    title: "Interior Architecture",
    copy: "Spatial editing, joinery systems, circulation refinement, and architectural detailing.",
  },
  {
    title: "Hospitality",
    copy: "Guest environments with a quieter luxury language and stronger emotional pacing.",
  },
  {
    title: "Creative Direction",
    copy: "Editorial art direction, visual sequencing, and project presentation with narrative clarity.",
  },
];

export function StudioPageView() {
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
        ".studio-page-hero__media img",
        { scale: 1.08, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.4, ease: "power3.out" },
      );

      gsap.fromTo(
        ".studio-page-hero__grid > *",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        },
      );

      gsap.utils
        .toArray<HTMLElement>("[data-studio-reveal]")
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
                start: "top 84%",
              },
            },
          );
        });

      gsap.to(".studio-page-hero__media img", {
        yPercent: 8,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-page-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".studio-manifesto__image img", {
        yPercent: 8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-manifesto",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".studio-closing__image img", {
        yPercent: 10,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-closing",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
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

      <main className="studio-page">
        <section className="studio-page-hero">
          <div className="studio-page-hero__inner">
            <div className="studio-page-hero__media">
              <Image
                src={images.hero}
                alt="Studio interior atmosphere"
                fill
                priority
                sizes="100vw"
              />
            </div>

            <div className="studio-page-hero__grid">
              <div className="studio-page-hero__title">
                <p className="eyebrow">Studio</p>
                <h1>
                  A design practice shaped by restraint, atmosphere, and
                  editorial calm.
                </h1>
              </div>

              <div className="studio-page-hero__caption">
                <p className="studio-page-hero__captionLabel">Practice Note</p>
                <p>
                  The studio approaches interiors as a sequence of mood,
                  material, proportion, and memory rather than a collection of
                  decorative decisions.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="studio-intro container" data-studio-reveal>
          <div className="studio-intro__rule" />
          <div className="studio-intro__grid">
            <p className="eyebrow">Philosophy</p>
            <h2>
              We design spaces that feel resolved without feeling overworked —
              warm, spatial, tactile, and quietly distinctive.
            </h2>
          </div>
        </section>

        <section className="studio-manifesto container">
          <div className="studio-manifesto__image" data-studio-reveal>
            <Image
              src={images.chapterA}
              alt="Interior design materiality"
              fill
              sizes="50vw"
            />
          </div>

          <div className="studio-manifesto__content" data-studio-reveal>
            <p className="eyebrow">Manifesto</p>
            <h2>Interior design should hold attention slowly.</h2>
            <p>
              The studio’s work begins with editing. Removing noise. Clarifying
              line. Letting light do more. Allowing texture, shadow, and
              proportion to carry the emotional weight of a room.
            </p>
            <p>
              We are interested in homes and spaces that reveal themselves in
              layers: not through excess, but through coherence. Through rhythm.
              Through material restraint and a stronger sense of atmosphere.
            </p>
          </div>
        </section>

        <section className="studio-practice container">
          <div className="studio-practice__header" data-studio-reveal>
            <p className="eyebrow">Practice</p>
            <h2>
              The studio works across residential, architectural, and
              hospitality interiors.
            </h2>
          </div>

          <div className="studio-practice__grid">
            {practiceItems.map((item) => (
              <article
                key={item.title}
                className="studio-practice__card"
                data-studio-reveal
              >
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-essay container">
          <div className="studio-essay__lead" data-studio-reveal>
            <p className="eyebrow">Approach</p>
            <h2>Every project is treated as both a space and a narrative.</h2>
          </div>

          <div className="studio-essay__text" data-studio-reveal>
            <p>
              We think about how a person enters a room, where their eye lands
              first, how materials soften the experience, and where stillness is
              created.
            </p>
            <p>
              This is why the studio’s process is as much about sequencing and
              editing as it is about finishes. A project should feel composed
              from far away, and deeply considered up close.
            </p>
          </div>
        </section>

        <section className="studio-closing">
          <div className="studio-closing__imageWrap">
            <div className="studio-closing__image">
              <Image
                src={images.chapterB}
                alt="Studio closing atmosphere"
                fill
                sizes="100vw"
              />
            </div>
          </div>

          <div className="container studio-closing__inner">
            <div className="studio-closing__copy" data-studio-reveal>
              <p className="eyebrow">Work With Us</p>
              <h2>Looking for a studio with a quieter point of view?</h2>
            </div>

            <div className="studio-closing__aside" data-studio-reveal>
              <p>
                Explore the current collection of projects or get in touch to
                discuss a residential, hospitality, or interior architecture
                commission.
              </p>

              <div className="studio-closing__links">
                <TransitionLink
                  href="/projects"
                  className="studio-closing__link"
                >
                  View projects
                </TransitionLink>
                <TransitionLink href="/" className="studio-closing__link">
                  Contact studio
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
