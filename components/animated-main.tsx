"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { SiteMotionLayer } from "@/components/site-motion-layer";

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

        const hero = rootRef.current?.querySelector<HTMLElement>(".hero");
        const heroLines = hero
          ? Array.from(hero.querySelectorAll<HTMLElement>(".hero-line"))
          : [];
        let removeHeroPointerListeners: (() => void) | undefined;

        if (hero && window.matchMedia("(pointer: fine)").matches) {
          const lineXSetters = heroLines.map((line) =>
            gsap.quickTo(line, "x", {
              duration: 0.9,
              ease: "power3.out",
            }),
          );
          const onHeroPointerMove = (event: PointerEvent) => {
            const rect = hero.getBoundingClientRect();
            const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;

            lineXSetters.forEach((setLineX, index) => {
              setLineX(normalizedX * (index + 1) * 1.4);
            });
          };
          const onHeroPointerLeave = () => {
            lineXSetters.forEach((setLineX) => setLineX(0));
          };

          hero.addEventListener("pointermove", onHeroPointerMove, {
            passive: true,
          });
          hero.addEventListener("pointerleave", onHeroPointerLeave);
          removeHeroPointerListeners = () => {
            hero.removeEventListener("pointermove", onHeroPointerMove);
            hero.removeEventListener("pointerleave", onHeroPointerLeave);
          };
        }

        gsap.from(".nav", {
          y: -12,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power2.out",
        });

        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .from(
            ".hero-meta",
            { y: 14, autoAlpha: 0, duration: 0.45 },
            0,
          )
          .from(
            ".hero-copy .eyebrow",
            { y: 16, autoAlpha: 0, duration: 0.45 },
            "-=0.2",
          )
          .from(
            ".hero-line > span",
            {
              yPercent: 140,
              duration: 0.82,
              stagger: 0.09,
              ease: "power3.out",
            },
            "-=0.25",
          )
          .from(
            ".hero-intro",
            { y: 22, autoAlpha: 0, duration: 0.56 },
            "-=0.38",
          )
          .from(
            ".hero-principles > div",
            { y: 22, autoAlpha: 0, duration: 0.5, stagger: 0.09 },
            "-=0.35",
          );

        const counters = gsap.utils.toArray<HTMLElement>(
          rootRef.current?.querySelectorAll("[data-count]") ?? [],
        );
        const counterValues: Array<{ current: number }> = [];
        const originalCounterText = new Map(
          counters.map((counter) => [counter, counter.textContent ?? ""]),
        );

        counters.forEach((counter) => {
          const target = Number(counter.dataset.count ?? "0");
          const pad = Number(counter.dataset.countPad ?? "0");
          const value = { current: 0 };
          counterValues.push(value);

          counter.textContent = String(0).padStart(pad, "0");

          ScrollTrigger.create({
            trigger: counter,
            start: "top 94%",
            once: true,
            onEnter: () => {
              gsap.to(value, {
                current: target,
                duration: 0.9,
                ease: "power2.out",
                snap: { current: 1 },
                onUpdate: () => {
                  counter.textContent = String(Math.round(value.current)).padStart(
                    pad,
                    "0",
                  );
                },
              });
            },
          });
        });

        return () => {
          gsap.ticker.remove(tick);
          removeHeroPointerListeners?.();
          gsap.killTweensOf(heroLines);
          gsap.killTweensOf(counterValues);
          originalCounterText.forEach((text, counter) => {
            counter.textContent = text;
          });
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
      <SiteMotionLayer />
    </div>
  );
}
