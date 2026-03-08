"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SiteHeader } from "@/components/site/site-header";
import { TransitionLink } from "@/components/site/transition-link";

const images = {
  hero: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=2400&q=80",
  closing:
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=2200&q=80",
};

export function ContactPageView() {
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
        ".contact-page-hero__media img",
        { scale: 1.08, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.4, ease: "power3.out" },
      );

      gsap.fromTo(
        ".contact-page-hero__grid > *",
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
        .toArray<HTMLElement>("[data-contact-reveal]")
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

      gsap.to(".contact-page-hero__media img", {
        yPercent: 8,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-page-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(".contact-closing__image img", {
        yPercent: 10,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-closing",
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

      <main className="contact-page">
        <section className="contact-page-hero">
          <div className="contact-page-hero__inner">
            <div className="contact-page-hero__media">
              <Image
                src={images.hero}
                alt="Contact page hero"
                fill
                priority
                sizes="100vw"
              />
            </div>

            <div className="contact-page-hero__grid">
              <div className="contact-page-hero__title">
                <p className="eyebrow">Contact</p>
                <h1>
                  Start a conversation about a residence, interior, or
                  commission.
                </h1>
              </div>

              <div className="contact-page-hero__caption">
                <p className="contact-page-hero__captionLabel">Enquiry Note</p>
                <p>
                  Whether it is a private home, a hospitality space, or a
                  quieter interior transformation, we prefer to begin with
                  context, intention, and conversation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-intro container" data-contact-reveal>
          <div className="contact-intro__rule" />
          <div className="contact-intro__grid">
            <p className="eyebrow">Approach</p>
            <h2>
              The best projects begin with a clear brief, a strong point of
              view, and enough room to shape something lasting.
            </h2>
          </div>
        </section>

        <section className="contact-enquiry container">
          <div className="contact-enquiry__lead" data-contact-reveal>
            <p className="eyebrow">Enquiries</p>
            <h2>
              Tell us about the project, the location, and the kind of
              atmosphere you want to create.
            </h2>
            <p>
              For now, this page uses a premium placeholder enquiry layout.
              Later we can connect it to a real email workflow, form backend, or
              Sanity-powered contact setup.
            </p>
          </div>

          <div className="contact-enquiry__panel" data-contact-reveal>
            <div className="contact-enquiry__fields">
              <div className="contact-enquiry__field">
                <span>Name</span>
                <p>Your name or company</p>
              </div>

              <div className="contact-enquiry__field">
                <span>Email</span>
                <p>hello@yourdomain.com</p>
              </div>

              <div className="contact-enquiry__field">
                <span>Project Type</span>
                <p>Residential / Hospitality / Interior Architecture</p>
              </div>

              <div className="contact-enquiry__field">
                <span>Location</span>
                <p>City, country, or region</p>
              </div>

              <div className="contact-enquiry__field contact-enquiry__field--message">
                <span>Project Brief</span>
                <p>
                  Share the nature of the project, timeline, and the experience
                  you want the space to hold.
                </p>
              </div>
            </div>

            <a
              href="mailto:hello@studioforme.com"
              className="contact-enquiry__cta"
            >
              Send enquiry
            </a>
          </div>
        </section>

        <section className="contact-details container">
          <div className="contact-details__header" data-contact-reveal>
            <p className="eyebrow">Studio Details</p>
            <h2>A quieter, more direct way to reach the practice.</h2>
          </div>

          <div className="contact-details__grid">
            <div className="contact-details__card" data-contact-reveal>
              <span>Email</span>
              <a href="mailto:hello@studioforme.com">hello@studioforme.com</a>
            </div>

            <div className="contact-details__card" data-contact-reveal>
              <span>Phone</span>
              <a href="tel:+27000000000">+27 00 000 0000</a>
            </div>

            <div className="contact-details__card" data-contact-reveal>
              <span>Studios</span>
              <p>Cape Town · Johannesburg · International</p>
            </div>

            <div className="contact-details__card" data-contact-reveal>
              <span>Focus</span>
              <p>
                Residential, hospitality, and interior architecture commissions.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-closing">
          <div className="contact-closing__imageWrap">
            <div className="contact-closing__image">
              <Image
                src={images.closing}
                alt="Closing contact atmosphere"
                fill
                sizes="100vw"
              />
            </div>
          </div>

          <div className="container contact-closing__inner">
            <div className="contact-closing__copy" data-contact-reveal>
              <p className="eyebrow">Continue Exploring</p>
              <h2>Prefer to look through the work first?</h2>
            </div>

            <div className="contact-closing__aside" data-contact-reveal>
              <p>
                Explore the project archive and studio philosophy before getting
                in touch, or move directly into a conversation when the time
                feels right.
              </p>

              <div className="contact-closing__links">
                <TransitionLink
                  href="/projects"
                  className="contact-closing__link"
                >
                  View projects
                </TransitionLink>
                <TransitionLink
                  href="/studio"
                  className="contact-closing__link"
                >
                  Visit studio
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
