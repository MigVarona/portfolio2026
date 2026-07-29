"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type AnimatedMainProps = {
  children: ReactNode;
};

export function AnimatedMain({ children }: AnimatedMainProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => undefined);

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
        gsap.ticker.lagSmoothing(0);

        gsap.from(".nav", {
          y: -12,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power2.out",
        });

        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .from(".hero-meta", { y: 14, autoAlpha: 0, duration: 0.45 })
          .from(".hero-copy .eyebrow", { y: 16, autoAlpha: 0, duration: 0.45 }, "-=0.2")
          .from(".hero-copy h1", { y: 26, autoAlpha: 0, duration: 0.72 }, "-=0.28")
          .from(".hero-intro", { y: 18, autoAlpha: 0, duration: 0.52 }, "-=0.34")
          .from(
            ".hero-principles > div",
            { y: 16, autoAlpha: 0, duration: 0.46, stagger: 0.07 },
            "-=0.35",
          );

        const revealTargets =
          ".section-heading, .service-row, .stack-list > div";

        gsap.set(revealTargets, { y: 24, autoAlpha: 0 });

        ScrollTrigger.batch(revealTargets, {
          start: "top 90%",
          once: true,
          onEnter: (elements) => {
            gsap.to(elements, {
              y: 0,
              autoAlpha: 1,
              duration: 0.58,
              stagger: 0.06,
              ease: "power2.out",
              overwrite: true,
            });
          },
        });

        document.querySelectorAll<HTMLElement>(".project").forEach((project) => {
          const parts = project.querySelectorAll(
            ".project-header, .project-copy, .project-visual",
          );

          gsap.set(parts, { y: 24, autoAlpha: 0 });

          ScrollTrigger.create({
            trigger: project,
            start: "top 86%",
            once: true,
            onEnter: () => {
              gsap.to(parts, {
                y: 0,
                autoAlpha: 1,
                duration: 0.64,
                stagger: 0.08,
                ease: "power2.out",
                overwrite: true,
              });
            },
          });
        });

        const contactParts = document.querySelectorAll(
          ".contact-section .footer-copy, .contact-section .contact-form",
        );

        gsap.set(contactParts, { y: 24, autoAlpha: 0 });

        ScrollTrigger.create({
          trigger: ".contact-section",
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(contactParts, {
              y: 0,
              autoAlpha: 1,
              duration: 0.62,
              stagger: 0.08,
              ease: "power2.out",
            });
          },
        });

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      }, rootRef);

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="animated-main">
      {children}
    </div>
  );
}
