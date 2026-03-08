"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function IntroLoader() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setHidden(true),
      });

      tl.fromTo(
        ".intro-loader__line",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.1 },
      )
        .fromTo(
          ".intro-loader__title span",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.05 },
          "-=0.5",
        )
        .to(rootRef.current, {
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.35,
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (hidden) return null;

  return (
    <div ref={rootRef} className="intro-loader" aria-hidden="true">
      <div className="intro-loader__inner">
        <div className="intro-loader__line" />
        <div className="intro-loader__title">
          {"Amahle Reserve".split("").map((char, index) => (
            <span key={`${char}-${index}`}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
        <p className="intro-loader__subtitle">Wilderness refined into ritual</p>
      </div>
    </div>
  );
}
