"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";
import { projects } from "@/data/projects";

const images = {
  hero: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2600&q=80",
  pairLeft:
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
  pairRight:
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
  essay:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
  banner:
    "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=2200&q=80",
};

export function EditorialHome() {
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
      ScrollTrigger.create({
        trigger: ".hero-canvas",
        start: "top top",
        end: "bottom top",
        onEnter: () => document.body.classList.add("header-on-hero"),
        onEnterBack: () => document.body.classList.add("header-on-hero"),
        onLeave: () => document.body.classList.remove("header-on-hero"),
        onLeaveBack: () => document.body.classList.remove("header-on-hero"),
      });

      gsap.fromTo(
        ".hero-canvas__image img",
        { scale: 1.12 },
        { scale: 1, duration: 1.8, ease: "power3.out" },
      );

      gsap.fromTo(
        ".hero-canvas__indexRow, .hero-canvas__titleBlock h1, .hero-canvas__noteBox",
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.25,
        },
      );

      ScrollTrigger.create({
        trigger: ".hero-canvas",
        start: "top top",
        end: "+=120%",
        pin: ".hero-canvas__sticky",
        scrub: 1,
      });

      gsap.to(".hero-canvas__image", {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-canvas",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".hero-canvas__image img", {
        yPercent: 10,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-canvas",
          start: "top top",
          end: "bottom top",
          scrub: 1.15,
        },
      });

      gsap.to(".hero-canvas__titleBlock", {
        yPercent: -10,
        autoAlpha: 0.28,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-canvas",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".hero-canvas__captionBlock", {
        yPercent: -16,
        autoAlpha: 0.24,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-canvas",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
          },
        );
      });

      gsap.to(".chapter-pair__image--left img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter-pair",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".chapter-pair__image--right img", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter-pair",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".chapter-strip__track", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter-strip",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.15,
        },
      });

      gsap.to(".chapter-essay__sticky", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter-essay",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".chapter-banner__image img", {
        yPercent: 10,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter-banner",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.15,
        },
      });
    }, rootRef);

    return () => {
      document.body.classList.remove("header-on-hero");
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="page-shell">
      <SiteHeader />

      <main>
        <section className="hero-canvas">
          <div className="hero-canvas__sticky">
            <div className="hero-canvas__image">
              <Image
                src={images.hero}
                alt="Interior design hero"
                fill
                priority
                sizes="100vw"
              />
            </div>

            <div className="hero-canvas__overlay" />

            <div className="hero-canvas__inner">
              <div className="hero-canvas__grid">
                <div className="hero-canvas__titleBlock">
                  <div className="hero-canvas__indexRow">
                    <span className="hero-canvas__index">01</span>
                    <span className="hero-canvas__indexDivider" />
                    <span className="hero-canvas__indexLabel">
                      Current Feature
                    </span>
                  </div>

                  <h1>
                    Interiors shaped with calm precision and editorial clarity.
                  </h1>
                </div>

                <div className="hero-canvas__captionBlock">
                  <div className="hero-canvas__noteBox">
                    <p className="hero-canvas__captionLabel">Portfolio Note</p>
                    <p className="hero-canvas__summary">
                      A collection of residences and spatial stories presented
                      like a house magazine — image-led, deliberate, tactile,
                      and quietly luxurious.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter-intro container" data-reveal>
          <div className="chapter-intro__rule" />
          <div className="chapter-intro__grid">
            <p className="eyebrow">Studio Philosophy</p>
            <h2>
              A portfolio that should feel less like browsing a website and more
              like reading through a beautifully paced design publication.
            </h2>
          </div>
        </section>

        <section className="chapter-pair container">
          <div
            className="chapter-pair__image chapter-pair__image--left"
            data-reveal
          >
            <Image
              src={images.pairLeft}
              alt="Interior living room"
              fill
              sizes="50vw"
            />
          </div>

          <div className="chapter-pair__aside" data-reveal>
            <div className="chapter-pair__card">
              <p className="eyebrow">Selected Residence</p>
              <h3>Providence Residence</h3>
              <p>
                An interior shaped around softened daylight, open thresholds,
                oak joinery, and an edited material palette.
              </p>
            </div>

            <div className="chapter-pair__image chapter-pair__image--right">
              <Image
                src={images.pairRight}
                alt="Interior dining room"
                fill
                sizes="50vw"
              />
            </div>
          </div>
        </section>

        <section className="chapter-quote container">
          <blockquote className="chapter-quote__text" data-reveal>
            &ldquo;We prefer interiors that feel quietly resolved — edited back,
            tactile, and unforgettable in atmosphere.&rdquo;
          </blockquote>
          <p className="chapter-quote__credit" data-reveal>
            Studio Forme · Interior Design Practice
          </p>
        </section>

        <section className="chapter-essay container">
          <div className="chapter-essay__sticky" data-reveal>
            <p className="eyebrow">Approach</p>
            <h2>Interior design as composition, pause, and sequence.</h2>
          </div>

          <div className="chapter-essay__content" data-reveal>
            <p>
              The most memorable spaces are not always the loudest. They are the
              ones that understand proportion, rhythm, light, and restraint.
            </p>

            <p>
              This website should reflect the same thinking. Less noise. Better
              pacing. More image-led storytelling. More room for silence.
            </p>

            <div className="chapter-essay__image">
              <Image
                src={images.essay}
                alt="Interior design detail"
                fill
                sizes="50vw"
              />
            </div>
          </div>
        </section>

        <section className="chapter-strip">
          <div className="chapter-strip__intro container" data-reveal>
            <p className="eyebrow">Featured Work</p>
            <div className="chapter-strip__introGrid">
              <h2>
                A drifting sequence of residential and hospitality interiors.
              </h2>
              <p>
                The strip should feel like a moving editorial shelf — spacious,
                collectible, and slightly unexpected as it glides past the page.
              </p>
            </div>
          </div>

          <div className="chapter-strip__track">
            {projects.map((project, index) => (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="chapter-strip__card"
              >
                <div className="chapter-strip__cardImage">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="33vw"
                  />
                </div>
                <div className="chapter-strip__cardMeta">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>
                    {
                      [
                        "Soft daylight, restrained materials, and a residential rhythm.",
                        "A stronger architectural language shaped by stone, timber, and line.",
                        "A hospitality interior with gallery-like calm and sculptural warmth.",
                      ][index]
                    }
                  </p>
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>

        <section className="projects-grid container">
          <div className="projects-grid__header" data-reveal>
            <div className="projects-grid__intro">
              <p className="eyebrow">Selected Projects</p>
              <h2>
                Three spaces, three moods, one restrained design language.
              </h2>
            </div>

            <div className="projects-grid__note">
              <p>
                Each project should feel individually art directed, but clearly
                part of the same studio voice.
              </p>
            </div>
          </div>

          <div className="projects-grid__list">
            {projects.map((project, index) => (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`project-card ${index === 1 ? "project-card--offset" : ""}`}
              >
                <div className="project-card__image">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="33vw"
                  />
                </div>

                <div className="project-card__content">
                  <span className="project-card__type">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>

        <section className="chapter-banner" data-reveal>
          <div className="chapter-banner__imageWrap">
            <div className="chapter-banner__image">
              <Image
                src={images.banner}
                alt="Studio atmosphere"
                fill
                sizes="100vw"
              />
            </div>
          </div>

          <div className="container chapter-banner__inner">
            <div className="chapter-banner__copy">
              <p className="eyebrow">Studio</p>
              <h2>A collective of interior designers shaping quiet luxury.</h2>
            </div>

            <div className="chapter-banner__aside">
              <p>
                Based in editorial clarity, material depth, and the slow
                confidence of spaces that do not need to shout.
              </p>
              <TransitionLink href="/" className="chapter-banner__link">
                View the studio
              </TransitionLink>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="container site-footer__inner">
            <div className="site-footer__left">
              <p className="eyebrow">Studio Forme</p>
              <h2>Forme</h2>
              <p className="site-footer__statement">
                Interior design practice shaping homes, hospitality, and quietly
                unforgettable environments.
              </p>
            </div>

            <div className="site-footer__center">
              <p className="site-footer__label">Contact</p>
              <a href="mailto:hello@studioforme.com">hello@studioforme.com</a>
              <a href="tel:+27000000000">+27 00 000 0000</a>
            </div>

            <div className="site-footer__right">
              <p className="site-footer__label">Studios</p>
              <p>Cape Town</p>
              <p>Johannesburg</p>
              <p>International</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
