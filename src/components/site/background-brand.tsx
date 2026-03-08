"use client";

import { useEffect } from "react";
import gsap from "gsap";

export function BackgroundBrand() {
  useEffect(() => {
    gsap.to(".background-brand__word--top", {
      y: 30,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".background-brand__word--bottom", {
      y: -24,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div className="background-brand" aria-hidden="true">
      <div className="background-brand__inner">
        <span className="background-brand__word background-brand__word--top">
          Studio
        </span>
        <span className="background-brand__word background-brand__word--bottom">
          Forme
        </span>
      </div>
    </div>
  );
}
