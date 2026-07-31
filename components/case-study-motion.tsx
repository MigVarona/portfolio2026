"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type CaseStudyMotionProps = {
  children: ReactNode;
};

export function CaseStudyMotion({ children }: CaseStudyMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      // The server-rendered page stays hidden until GSAP has applied every
      // intro start state. This prevents the hero from flashing once before
      // hydration and then appearing a second time through the animation.
      gsap.set(root, { visibility: "visible" });

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({
          duration: 1,
          anchors: { offset: -68 },
        });

        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(tick);

        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        intro
          .from("[data-case-nav]", {
            y: -12,
            autoAlpha: 0,
            duration: 0.55,
          })
          .from(
            "[data-case-kicker]",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.48,
            },
            "-=0.18",
          )
          .from(
            "[data-case-line] > span",
            {
              yPercent: 112,
              duration: 0.86,
              stagger: 0.1,
              ease: "power4.out",
            },
            "-=0.22",
          )
          .from(
            "[data-case-intro]",
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.6,
            },
            "-=0.4",
          )
          .from(
            "[data-case-meta] > *",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.48,
              stagger: 0.065,
            },
            "-=0.32",
          )
          .from(
            "[data-case-hero-visual]",
            {
              y: 54,
              autoAlpha: 0,
              clipPath: "inset(8% 7% 8% 7% round 16px)",
              duration: 1.05,
              ease: "power4.out",
            },
            "-=0.22",
          );

        gsap.utils
          .toArray<HTMLElement>(
            root.querySelectorAll("[data-case-section]"),
          )
          .forEach((section) => {
            const items = section.querySelectorAll<HTMLElement>(
              "[data-case-item]",
            );
            if (!items.length) return;

            gsap.from(items, {
              y: 40,
              autoAlpha: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 82%",
                once: true,
              },
            });
          });

        gsap.utils
          .toArray<HTMLElement>(
            root.querySelectorAll("[data-case-parallax]"),
          )
          .forEach((image) => {
            gsap.fromTo(
              image,
              { yPercent: -1.8, scale: 1.035 },
              {
                yPercent: 1.8,
                scale: 1.01,
                ease: "none",
                scrollTrigger: {
                  trigger: image.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.7,
                },
              },
            );
          });

        const progress =
          root.querySelector<HTMLElement>("[data-case-progress]");

        if (progress) {
          gsap.set(progress, {
            scaleX: 0,
            transformOrigin: "left",
          });
          gsap.to(progress, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          });
        }

        const refreshFrame = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          window.cancelAnimationFrame(refreshFrame);
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="case-study-motion"
      style={{ visibility: "hidden" }}
    >
      {children}
    </div>
  );
}
