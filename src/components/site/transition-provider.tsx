"use client";

import { createContext, useContext, useMemo, useRef } from "react";
import gsap from "gsap";

type TransitionContextValue = {
  animateToPage: (onMidpoint?: () => void) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const animatingRef = useRef(false);

  const value = useMemo<TransitionContextValue>(
    () => ({
      animateToPage: (onMidpoint) => {
        if (!overlayRef.current || animatingRef.current) return;
        animatingRef.current = true;

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            animatingRef.current = false;
          },
        });

        tl.set(overlayRef.current, { pointerEvents: "auto" })
          .set(contentRef.current, { autoAlpha: 1 })
          .fromTo(
            ".page-transition__panel--top",
            { yPercent: -100 },
            { yPercent: 0, duration: 0.7 },
            0,
          )
          .fromTo(
            ".page-transition__panel--bottom",
            { yPercent: 100 },
            { yPercent: 0, duration: 0.7 },
            0,
          )
          .fromTo(
            contentRef.current,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.35 },
            0.24,
          )
          .add(() => {
            onMidpoint?.();
          }, 0.42);
      },
    }),
    [],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}

      <div ref={overlayRef} className="page-transition" aria-hidden="true">
        <div className="page-transition__panel page-transition__panel--top" />
        <div className="page-transition__panel page-transition__panel--bottom" />
        <div ref={contentRef} className="page-transition__content">
          <span className="page-transition__label">Studio Forme</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error("usePageTransition must be used inside TransitionProvider");
  }

  return context;
}
