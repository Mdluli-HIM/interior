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
        trigger: ".project-spotlight",
        start: "top top",
        end: "+=120%",
        pin: ".project-spotlight__sticky",
        scrub: 1,
      });
      
      gsap.to(".project-spotlight__media img", {
        scale: 1.08,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-spotlight",
          start: "top top",
          end: "bottom top",
          scrub: 1.15,
        },
      });
      
      gsap.to(".project-spotlight__meta", {
        yPercent: -18,
        autoAlpha: 0.18,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-spotlight",
          start: "top top",
          end: "bottom top",
          scrub: 1.05,
        },
      });

      gsap.to(".project-spotlight__type", {
        yPercent: -10,
        autoAlpha: 0.24,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-spotlight",
          start: "top top",
          end: "bottom top",
          scrub: 1.02,
        },
      });

      gsap.to(".project-spotlight__copy h2", {
        yPercent: -16,
        autoAlpha: 0.14,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-spotlight",
          start: "top top",
          end: "bottom top",
          scrub: 1.08,
        },
      });

      gsap.to(".project-spotlight__copy p", {
        yPercent: -22,
        autoAlpha: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".project-spotlight",
          start: "top top",
          end: "bottom top",
          scrub: 1.12,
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

      gsap.fromTo(
        ".project-spotlight-transition .chapter-banner__copy, .project-spotlight-transition .chapter-banner__aside",
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".project-spotlight-transition",
            start: "top 78%",
          },
        },
      );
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

          <div className="chapter-intro__statement">
            <p className="chapter-intro__label">Studio Philosophy</p>

            <h2>
              A portfolio that should feel less like browsing a website and more
              like reading through a beautifully paced design publication.
            </h2>

            <p className="chapter-intro__credit">
              Editorial structure · restrained pacing · interior storytelling
            </p>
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

          <div className="projects-grid__topRow">
            <TransitionLink
              href={`/projects/${projects[0].slug}`}
              className="project-card project-card--textOnly"
              data-reveal
            >
              <div className="project-card__content">
                <span className="project-card__type">
                  {projects[0].category}
                </span>
                <h3>{projects[0].title}</h3>
                <p>{projects[0].summary}</p>
              </div>
            </TransitionLink>

            <TransitionLink
              href={`/projects/${projects[2].slug}`}
              className="project-card project-card--textOnly project-card--alignRight"
              data-reveal
            >
              <div className="project-card__content">
                <span className="project-card__type">
                  {projects[2].category}
                </span>
                <h3>{projects[2].title}</h3>
                <p>{projects[2].summary}</p>
              </div>
            </TransitionLink>
          </div>
        </section>

        <section className="project-spotlight">
          <div className="project-spotlight__sticky">
            <TransitionLink
              href={`/projects/${projects[1].slug}`}
              className="project-spotlight__media"
            >
              <Image
                src={projects[1].heroImage}
                alt={projects[1].title}
                fill
                sizes="100vw"
              />
              <div className="project-spotlight__overlay" />
            </TransitionLink>

            <div className="project-spotlight__inner">
              <div className="project-spotlight__meta">
                <p className="eyebrow">Project Spotlight</p>
                <span className="project-spotlight__index">
                  02 / Featured Residence
                </span>
              </div>

              <div className="project-spotlight__copy">
                <span className="project-spotlight__type">
                  {projects[1].category}
                </span>
                <h2>{projects[1].title}</h2>
                <p>{projects[1].summary}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="project-spotlight-transition">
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
        </div>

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
