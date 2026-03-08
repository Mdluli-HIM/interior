"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { primaryNav, secondaryNav, mobileNav } from "@/data/navigation";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<HTMLAnchorElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const setLinkRef = (element: HTMLAnchorElement | null) => {
    if (!element) return;
    if (!linkRefs.current.includes(element)) {
      linkRefs.current.push(element);
    }
  };

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", menuOpen);

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    gsap.set(overlayRef.current, { autoAlpha: 0, pointerEvents: "none" });
    gsap.set(panelRef.current, { y: -16, autoAlpha: 0 });
    gsap.set(linkRefs.current, { y: 20, autoAlpha: 0 });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "power3.out" },
      onStart: () => {
        gsap.set(overlayRef.current, { pointerEvents: "auto" });
      },
      onReverseComplete: () => {
        gsap.set(overlayRef.current, { pointerEvents: "none" });
      },
    });

    tl.to(overlayRef.current, { autoAlpha: 1, duration: 0.28 }, 0)
      .to(panelRef.current, { y: 0, autoAlpha: 1, duration: 0.42 }, 0.05)
      .to(
        linkRefs.current,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.48,
          stagger: 0.05,
        },
        0.12,
      );

    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (menuOpen) {
      tlRef.current.play();
    } else {
      tlRef.current.reverse();
    }
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <nav
            className="site-header__side site-header__side--left"
            aria-label="Primary"
          >
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-header__navLink ${active ? "is-active" : ""}`}
                >
                  <span className="site-header__navLabel">{item.label}</span>
                  <span className="site-header__navLine" />
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="site-header__brand"
            aria-label="Studio Forme home"
          >
            <span className="site-header__brandSmall">
              interior design studio
            </span>
            <span className="site-header__brandMain">Studio Forme</span>
          </Link>

          <div className="site-header__side site-header__side--right">
            <nav
              aria-label="Secondary"
              className="site-header__desktopSecondary"
            >
              {secondaryNav.map((item) => {
                const active = isActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`site-header__navLink ${active ? "is-active" : ""}`}
                  >
                    <span className="site-header__navLabel">{item.label}</span>
                    <span className="site-header__navLine" />
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              className={`site-header__menuButton ${menuOpen ? "is-open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="site-header__menuButtonLine" />
              <span className="site-header__menuButtonLine" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        id="mobile-nav-overlay"
        className="mobile-nav"
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="mobile-nav__backdrop"
          aria-label="Close mobile navigation"
          onClick={() => setMenuOpen(false)}
        />

        <div ref={panelRef} className="mobile-nav__panel">
          <div className="mobile-nav__inner">
            <div className="mobile-nav__top">
              <p className="mobile-nav__eyebrow">Navigation</p>
              <span className="mobile-nav__brand">Studio Forme</span>
            </div>

            <nav className="mobile-nav__links" aria-label="Mobile navigation">
              {mobileNav.map((item, index) => {
                const active = isActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={setLinkRef}
                    className={`mobile-nav__link ${active ? "is-active" : ""}`}
                  >
                    <span className="mobile-nav__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mobile-nav__text">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mobile-nav__footer">
              <p>hello@studioforme.com</p>
              <p>Cape Town · Johannesburg · International</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
