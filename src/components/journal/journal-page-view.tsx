"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";
import { journalEntries } from "@/data/journal";

const images = {
  hero: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2400&q=80",
};

export function JournalPageView() {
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
        ".journal-page-hero__media img",
        { scale: 1.08, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.4, ease: "power3.out" },
      );

      gsap.fromTo(
        ".journal-page-hero__grid > *",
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
        .toArray<HTMLElement>("[data-journal-reveal]")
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

      gsap.to(".journal-page-hero__media img", {
        yPercent: 8,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".journal-page-hero",
          start: "top top",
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

  const [featured, ...rest] = journalEntries;

  return (
    <div ref={rootRef} className="page-shell">
      <SiteHeader />

      <main className="journal-page">
        <section className="journal-page-hero">
          <div className="journal-page-hero__inner">
            <div className="journal-page-hero__media">
              <Image
                src={images.hero}
                alt="Journal hero"
                fill
                priority
                sizes="100vw"
              />
            </div>

            <div className="journal-page-hero__grid">
              <div className="journal-page-hero__title">
                <p className="eyebrow">Journal</p>
                <h1>
                  Notes on interiors, atmosphere, materiality, and the pace of
                  design.
                </h1>
              </div>

              <div className="journal-page-hero__caption">
                <p className="journal-page-hero__captionLabel">
                  Editorial Note
                </p>
                <p>
                  A slower archive of essays, studio reflections, and
                  observations around space, light, and interior composition.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="journal-intro container" data-journal-reveal>
          <div className="journal-intro__rule" />
          <div className="journal-intro__grid">
            <p className="eyebrow">Notebook</p>
            <h2>
              The journal adds context to the work — a place for language,
              process, and quieter observations behind the projects.
            </h2>
          </div>
        </section>

        <section className="journal-featured container">
          <div className="journal-featured__header" data-journal-reveal>
            <p className="eyebrow">Featured Entry</p>
          </div>

          <TransitionLink
            href="/journal"
            className="journal-featured__card"
            data-journal-reveal
          >
            <div className="journal-featured__image">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="50vw"
              />
            </div>

            <div className="journal-featured__content">
              <div className="journal-featured__meta">
                <span>{featured.category}</span>
                <span>{featured.date}</span>
              </div>

              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className="journal-featured__footer">
                <span>{featured.readTime}</span>
                <span>Read entry</span>
              </div>
            </div>
          </TransitionLink>
        </section>

        <section className="journal-grid container">
          <div className="journal-grid__header" data-journal-reveal>
            <p className="eyebrow">Recent Writing</p>
            <h2>
              A smaller editorial collection of essays and studio reflections.
            </h2>
          </div>

          <div className="journal-grid__list">
            {rest.map((entry, index) => (
              <TransitionLink
                key={entry.slug}
                href="/journal"
                className={`journal-card ${index === 1 ? "journal-card--offset" : ""}`}
                data-journal-reveal
              >
                <div className="journal-card__image">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="33vw"
                  />
                </div>

                <div className="journal-card__content">
                  <div className="journal-card__meta">
                    <span>{entry.category}</span>
                    <span>{entry.date}</span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.excerpt}</p>
                  <span className="journal-card__read">{entry.readTime}</span>
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>

        <section className="journal-list container">
          <div className="journal-list__header" data-journal-reveal>
            <p className="eyebrow">Archive</p>
            <h2>A complete index of the current writing collection.</h2>
          </div>

          <div className="journal-list-table">
            {journalEntries.map((entry, index) => (
              <TransitionLink
                key={entry.slug}
                href="/journal"
                className="journal-list-row"
                data-journal-reveal
              >
                <span className="journal-list-row__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="journal-list-row__title">{entry.title}</span>
                <span className="journal-list-row__category">
                  {entry.category}
                </span>
                <span className="journal-list-row__date">{entry.date}</span>
                <span className="journal-list-row__read">{entry.readTime}</span>
              </TransitionLink>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
