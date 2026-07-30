"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sectionChapters = [
  { selector: "#work", number: "01", label: "PROYECTOS" },
  { selector: "#services", number: "02", label: "CAPACIDADES" },
  { selector: ".stack-section", number: "03", label: "TECNOLOGÍA" },
  { selector: "#contacto", number: "04", label: "CONTACTO" },
] as const;

export function SiteMotionLayer() {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const layer = layerRef.current;
      const scope = layer?.parentElement;

      if (!scope || !layer || !contextSafe) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cleanupCallbacks: Array<() => void> = [];

        scope
          .querySelectorAll<HTMLElement>(".section-seam")
          .forEach((seam) => {
            const section = seam.parentElement;
            const line = seam.querySelector<HTMLElement>(
              ".section-seam__line",
            );
            const node = seam.querySelector<HTMLElement>(
              ".section-seam__node",
            );

            if (!section || !line || !node) return;

            gsap.set(line, {
              scaleX: 0,
              autoAlpha: 1,
              transformOrigin: "left",
            });
            gsap.set(node, { x: 0, autoAlpha: 0 });

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: section,
                  start: "top 94%",
                  end: "top 58%",
                  scrub: 0.55,
                },
              })
              .to(line, { scaleX: 1, duration: 0.72, ease: "none" }, 0)
              .to(
                node,
                {
                  x: () => Math.max(0, seam.clientWidth - 7),
                  autoAlpha: 1,
                  duration: 0.9,
                  ease: "none",
                },
                0,
              )
              .to(line, { autoAlpha: 0.22, duration: 0.28 }, 0.72)
              .to(node, { autoAlpha: 0, duration: 0.18 }, 0.82);
          });

        scope
          .querySelectorAll<HTMLElement>(".section-heading")
          .forEach((heading) => {
            const meta = heading.children.item(0);
            const title = heading.querySelector<HTMLElement>("h2");
            const copy = heading.querySelector<HTMLElement>(":scope > p");

            if (!meta || !title || !copy) return;

            gsap.set(meta, { y: 24, autoAlpha: 0 });
            gsap.set(title, {
              y: 64,
              autoAlpha: 0,
              clipPath: "inset(0% 0% 100% 0%)",
            });
            gsap.set(copy, { y: 30, autoAlpha: 0 });

            ScrollTrigger.create({
              trigger: heading,
              start: "top 86%",
              once: true,
              onEnter: () => {
                gsap
                  .timeline()
                  .to(meta, {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.55,
                    ease: "power3.out",
                  })
                  .to(
                    title,
                    {
                      y: 0,
                      autoAlpha: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                      duration: 0.95,
                      ease: "power4.out",
                    },
                    0.08,
                  )
                  .to(
                    copy,
                    {
                      y: 0,
                      autoAlpha: 1,
                      duration: 0.65,
                      ease: "power3.out",
                    },
                    0.28,
                  );
              },
            });
          });

        scope.querySelectorAll<HTMLElement>(".project").forEach(
          (project, projectIndex) => {
            const header =
              project.querySelector<HTMLElement>(".project-header");
            const copyParts = project.querySelectorAll<HTMLElement>(
              ".project-copy > *",
            );
            const visualWrap = project.querySelector<HTMLElement>(
              ".project-visual-wrap",
            );
            const visual =
              project.querySelector<HTMLElement>(".project-visual");
            const imageMotion = project.querySelector<HTMLElement>(
              ".project-image-motion",
            );
            const imageDepth = project.querySelector<HTMLElement>(
              ".project-image-depth",
            );
            const interfaceGrid = project.querySelector<HTMLElement>(
              ".project-interface-grid",
            );
            const depthBack = project.querySelector<HTMLElement>(
              ".project-depth-layer--back",
            );
            const depthFront = project.querySelector<HTMLElement>(
              ".project-depth-layer--front",
            );

            if (
              !header ||
              !visualWrap ||
              !visual ||
              !imageMotion ||
              !imageDepth ||
              !interfaceGrid ||
              !depthBack ||
              !depthFront
            ) {
              return;
            }

            project.dataset.motionReady = "false";
            cleanupCallbacks.push(() => {
              delete project.dataset.motionReady;
            });

            const revealFromRight = projectIndex % 2 === 1;

            gsap.set(header, { y: 20, autoAlpha: 0 });
            gsap.set(copyParts, { y: 30, autoAlpha: 0 });
            gsap.set(visualWrap, { y: 44, autoAlpha: 0 });
            gsap.set(visual, {
              clipPath: revealFromRight
                ? "inset(5% 0% 5% 100% round 12px)"
                : "inset(5% 100% 5% 0% round 12px)",
            });
            gsap.set(imageDepth, { scale: 1.065 });
            gsap.set(interfaceGrid, { autoAlpha: 0 });
            gsap.set(depthBack, {
              x: revealFromRight ? 34 : -34,
              y: 28,
              autoAlpha: 0,
            });
            gsap.set(depthFront, {
              x: revealFromRight ? -24 : 24,
              y: -22,
              autoAlpha: 0,
            });

            ScrollTrigger.create({
              trigger: project,
              start: "top 84%",
              once: true,
              onEnter: () => {
                gsap.set([visual, imageDepth], {
                  willChange: "transform, clip-path",
                });

                gsap
                  .timeline({
                    onComplete: () => {
                      gsap.set([visual, imageDepth], {
                        clearProps: "willChange",
                      });
                      project.dataset.motionReady = "true";
                    },
                  })
                  .to(header, {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.5,
                    ease: "power3.out",
                  })
                  .to(
                    visualWrap,
                    {
                      y: 0,
                      autoAlpha: 1,
                      duration: 0.65,
                      ease: "power3.out",
                    },
                    0.08,
                  )
                  .to(
                    [depthBack, depthFront],
                    {
                      x: (index) => (index === 0 ? -13 : 13),
                      y: (index) => (index === 0 ? 13 : -11),
                      autoAlpha: 1,
                      duration: 0.85,
                      stagger: 0.06,
                      ease: "power3.out",
                    },
                    0.12,
                  )
                  .to(
                    visual,
                    {
                      clipPath: "inset(0% 0% 0% 0% round 12px)",
                      duration: 1.05,
                      ease: "power4.inOut",
                    },
                    0.16,
                  )
                  .to(
                    imageDepth,
                    {
                      scale: 1,
                      duration: 1.25,
                      ease: "power3.out",
                    },
                    0.16,
                  )
                  .to(
                    interfaceGrid,
                    {
                      autoAlpha: 0.28,
                      duration: 0.5,
                      ease: "power2.out",
                    },
                    0.72,
                  )
                  .to(
                    copyParts,
                    {
                      y: 0,
                      autoAlpha: 1,
                      duration: 0.68,
                      stagger: 0.07,
                      ease: "power3.out",
                    },
                    0.33,
                  );
              },
            });

            gsap.fromTo(
              imageMotion,
              { yPercent: -2.25 },
              {
                yPercent: 2.25,
                ease: "none",
                scrollTrigger: {
                  trigger: project,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.75,
                },
              },
            );
          },
        );

        const servicesList =
          scope.querySelector<HTMLElement>(".services-list");
        const serviceRows = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".service-row"),
        );

        if (servicesList && serviceRows.length > 0) {
          serviceRows.forEach((row, index) => {
            row.dataset.motionReady = "false";
            const parts = row.querySelectorAll<HTMLElement>(
              ".service-number, .service-name, .service-desc, .service-outcomes, .service-fit",
            );
            const rule =
              row.querySelector<HTMLElement>(".service-rule");

            gsap.set(row, {
              x: (index - (serviceRows.length - 1) / 2) * -34,
              autoAlpha: 0.38,
            });
            gsap.set(parts, { y: 22, autoAlpha: 0 });
            if (rule) {
              gsap.set(rule, { scaleX: 0, transformOrigin: "left" });
            }
          });
          cleanupCallbacks.push(() => {
            serviceRows.forEach((row) => {
              delete row.dataset.motionReady;
            });
          });

          ScrollTrigger.create({
            trigger: servicesList,
            start: "top 86%",
            once: true,
            onEnter: () => {
              const timeline = gsap.timeline({
                onComplete: () => {
                  serviceRows.forEach((row) => {
                    row.dataset.motionReady = "true";
                  });
                },
              });

              timeline.to(serviceRows, {
                x: 0,
                autoAlpha: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
              });

              serviceRows.forEach((row, index) => {
                const parts = row.querySelectorAll<HTMLElement>(
                  ".service-number, .service-name, .service-desc, .service-outcomes, .service-fit",
                );
                const rule =
                  row.querySelector<HTMLElement>(".service-rule");

                timeline.to(
                  parts,
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.64,
                    stagger: 0.055,
                    ease: "power3.out",
                  },
                  0.14 + index * 0.1,
                );

                if (rule) {
                  timeline.to(
                    rule,
                    {
                      scaleX: 1,
                      duration: 0.72,
                      ease: "power3.inOut",
                    },
                    0.1 + index * 0.1,
                  );
                }
              });
            },
          });
        }

        const stackList = scope.querySelector<HTMLElement>(".stack-list");
        const stackCells = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".stack-list > div"),
        );
        const signalLine = stackList?.querySelector<HTMLElement>(
          ".stack-signal__line",
        );
        const signalNode = stackList?.querySelector<HTMLElement>(
          ".stack-signal__node",
        );

        if (
          stackList &&
          stackCells.length > 0 &&
          signalLine &&
          signalNode
        ) {
          gsap.set(stackCells, { y: 30, autoAlpha: 0 });
          gsap.set(signalLine, {
            scaleX: 0,
            transformOrigin: "left",
          });
          gsap.set(signalNode, { x: 0, autoAlpha: 0 });

          ScrollTrigger.create({
            trigger: stackList,
            start: "top 84%",
            once: true,
            onEnter: () => {
              gsap
                .timeline()
                .to(signalLine, {
                  scaleX: 1,
                  duration: 1.1,
                  ease: "power2.inOut",
                })
                .to(
                  signalNode,
                  {
                    x: () => Math.max(0, stackList.clientWidth - 12),
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.inOut",
                  },
                  0,
                )
                .to(
                  stackCells,
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.68,
                    stagger: 0.11,
                    ease: "power3.out",
                  },
                  0.12,
                )
                .to(
                  signalNode,
                  {
                    autoAlpha: 0,
                    duration: 0.24,
                    ease: "power2.out",
                  },
                  1.05,
                );
            },
          });
        }

        const contactSection =
          scope.querySelector<HTMLElement>(".contact-section");
        const contactIndex = contactSection?.querySelector<HTMLElement>(
          ".footer-copy .section-index",
        );
        const contactTitle =
          contactSection?.querySelector<HTMLElement>(".footer-copy h2");
        const contactCopy = contactSection?.querySelector<HTMLElement>(
          ".footer-copy > p:not(.section-index)",
        );
        const contactLinks =
          contactSection?.querySelectorAll<HTMLElement>(".contact-links a");
        const formStage =
          contactSection?.querySelector<HTMLElement>(".contact-form-stage");
        const formLayers =
          contactSection?.querySelectorAll<HTMLElement>(".contact-form-layer");

        if (
          contactSection &&
          contactIndex &&
          contactTitle &&
          contactCopy &&
          contactLinks &&
          formStage &&
          formLayers
        ) {
          gsap.set(contactIndex, { y: 18, autoAlpha: 0 });
          gsap.set(contactTitle, {
            y: 72,
            autoAlpha: 0,
            clipPath: "inset(0% 0% 100% 0%)",
          });
          gsap.set(contactCopy, { y: 24, autoAlpha: 0 });
          gsap.set(contactLinks, { x: -18, autoAlpha: 0 });
          gsap.set(formStage, { y: 54, autoAlpha: 0 });
          gsap.set(formLayers, {
            x: (index) => (index === 0 ? 34 : -24),
            y: (index) => (index === 0 ? 30 : -20),
            rotation: (index) => (index === 0 ? 1.2 : -0.8),
            autoAlpha: 0,
          });

          ScrollTrigger.create({
            trigger: contactSection,
            start: "top 82%",
            once: true,
            onEnter: () => {
              const compactLayers = window.matchMedia(
                "(max-width: 900px)",
              ).matches;
              const backLayerOffset = compactLayers ? 7 : 13;
              const frontLayerOffset = compactLayers ? -5 : -10;

              gsap
                .timeline({
                  onComplete: () => {
                    gsap.set(formLayers, {
                      clearProps: "transform,opacity,visibility",
                    });
                  },
                })
                .to(contactIndex, {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.5,
                  ease: "power3.out",
                })
                .to(
                  contactTitle,
                  {
                    y: 0,
                    autoAlpha: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 1.05,
                    ease: "power4.out",
                  },
                  0.06,
                )
                .to(
                  contactCopy,
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    ease: "power3.out",
                  },
                  0.34,
                )
                .to(
                  contactLinks,
                  {
                    x: 0,
                    autoAlpha: 1,
                    duration: 0.58,
                    stagger: 0.08,
                    ease: "power3.out",
                  },
                  0.46,
                )
                .to(
                  formStage,
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.82,
                    ease: "power3.out",
                  },
                  0.16,
                )
                .to(
                  formLayers,
                  {
                    x: (index) =>
                      index === 0 ? backLayerOffset : frontLayerOffset,
                    y: (index) =>
                      index === 0 ? backLayerOffset : frontLayerOffset,
                    rotation: 0,
                    autoAlpha: 1,
                    duration: 0.95,
                    stagger: 0.06,
                    ease: "power3.out",
                  },
                  0.24,
                );
            },
          });
        }

        const refreshFrame = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
        cleanupCallbacks.push(() => window.cancelAnimationFrame(refreshFrame));

        return () => {
          cleanupCallbacks.forEach((cleanup) => cleanup());
        };
      });

      media.add(
        "(min-width: 1121px) and (prefers-reduced-motion: no-preference)",
        () => {
          const rail = layer.querySelector<HTMLElement>(".motion-rail");
          const railLabel = layer.querySelector<HTMLElement>(
            ".motion-rail__label",
          );
          const railValue = layer.querySelector<HTMLElement>(
            ".motion-rail__value",
          );
          const railProgress = layer.querySelector<HTMLElement>(
            ".motion-rail__progress",
          );
          const work = scope.querySelector<HTMLElement>("#work");
          const contact = scope.querySelector<HTMLElement>("#contacto");

          if (
            !rail ||
            !railLabel ||
            !railValue ||
            !railProgress ||
            !work ||
            !contact
          ) {
            return;
          }

          gsap.set(rail, { x: 10, autoAlpha: 0 });
          gsap.set(railProgress, { scaleY: 0, transformOrigin: "top" });

          let railVisible = false;
          let railFrame = 0;

          const setRailVisibility = (visible: boolean) => {
            if (railVisible === visible) return;
            railVisible = visible;

            gsap.to(rail, {
              x: visible ? 0 : 8,
              autoAlpha: visible ? 1 : 0,
              duration: visible ? 0.45 : 0.3,
              ease: visible ? "power3.out" : "power2.out",
              overwrite: "auto",
            });
          };

          const setChapter = (number: string, label: string) => {
            if (
              railValue.textContent === number &&
              railLabel.textContent === label
            ) {
              return;
            }

            railValue.textContent = number;
            railLabel.textContent = label;
            gsap.fromTo(
              [railValue, railLabel],
              { y: 5, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.38,
                stagger: 0.045,
                ease: "power3.out",
                overwrite: "auto",
              },
            );
          };

          const renderRail = contextSafe(() => {
            railFrame = 0;
            const maxScroll = Math.max(
              1,
              document.documentElement.scrollHeight - window.innerHeight,
            );
            const progress = Math.min(1, window.scrollY / maxScroll);
            const workRect = work.getBoundingClientRect();
            const contactRect = contact.getBoundingClientRect();

            gsap.set(railProgress, { scaleY: progress });
            setRailVisibility(
              workRect.top <= window.innerHeight * 0.72 &&
                contactRect.bottom >= 0,
            );

            let activeChapter: (typeof sectionChapters)[number] =
              sectionChapters[0];

            sectionChapters.forEach((chapter) => {
              const section =
                scope.querySelector<HTMLElement>(chapter.selector);
              if (!section) return;

              if (
                section.getBoundingClientRect().top <=
                window.innerHeight * 0.55
              ) {
                activeChapter = chapter;
              }
            });

            setChapter(activeChapter.number, activeChapter.label);
          });

          const updateRail = () => {
            if (railFrame) return;
            railFrame = window.requestAnimationFrame(renderRail);
          };

          window.addEventListener("scroll", updateRail, { passive: true });
          window.addEventListener("resize", updateRail, { passive: true });
          updateRail();

          return () => {
            window.removeEventListener("scroll", updateRail);
            window.removeEventListener("resize", updateRail);
            if (railFrame) window.cancelAnimationFrame(railFrame);
            gsap.killTweensOf([rail, railLabel, railValue, railProgress]);
          };
        },
      );

      media.add(
        "(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const removeListeners: Array<() => void> = [];

          scope
            .querySelectorAll<HTMLElement>(".project")
            .forEach((project) => {
              const wrap = project.querySelector<HTMLElement>(
                ".project-visual-wrap",
              );
              const visual =
                project.querySelector<HTMLElement>(".project-visual");
              const imageDepth = project.querySelector<HTMLElement>(
                ".project-image-depth",
              );
              const depthBack = project.querySelector<HTMLElement>(
                ".project-depth-layer--back",
              );
              const depthFront = project.querySelector<HTMLElement>(
                ".project-depth-layer--front",
              );
              const title = project.querySelector<HTMLElement>(
                ".project-copy h3",
              );

              if (
                !wrap ||
                !visual ||
                !imageDepth ||
                !depthBack ||
                !depthFront ||
                !title
              ) {
                return;
              }

              gsap.set(visual, {
                transformPerspective: 1100,
                transformOrigin: "center",
              });

              const visualX = gsap.quickTo(imageDepth, "x", {
                duration: 0.8,
                ease: "power3.out",
              });
              const visualY = gsap.quickTo(imageDepth, "y", {
                duration: 0.8,
                ease: "power3.out",
              });
              const rotateX = gsap.quickTo(visual, "rotationX", {
                duration: 0.85,
                ease: "power3.out",
              });
              const rotateY = gsap.quickTo(visual, "rotationY", {
                duration: 0.85,
                ease: "power3.out",
              });
              const backX = gsap.quickTo(depthBack, "x", {
                duration: 0.8,
                ease: "power3.out",
              });
              const backY = gsap.quickTo(depthBack, "y", {
                duration: 0.8,
                ease: "power3.out",
              });
              const frontX = gsap.quickTo(depthFront, "x", {
                duration: 0.8,
                ease: "power3.out",
              });
              const frontY = gsap.quickTo(depthFront, "y", {
                duration: 0.8,
                ease: "power3.out",
              });
              const titleX = gsap.quickTo(title, "x", {
                duration: 0.75,
                ease: "power3.out",
              });

              const onPointerMove = contextSafe((event: PointerEvent) => {
                if (project.dataset.motionReady !== "true") return;

                const rect = wrap.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                visualX(x * 8);
                visualY(y * 7);
                rotateX(y * -1.35);
                rotateY(x * 1.55);
                backX(-13 - x * 10);
                backY(13 - y * 8);
                frontX(13 + x * 8);
                frontY(-11 + y * 7);
                titleX(x * -4);
              });
              const onPointerLeave = contextSafe(() => {
                if (project.dataset.motionReady !== "true") return;

                visualX(0);
                visualY(0);
                rotateX(0);
                rotateY(0);
                backX(-13);
                backY(13);
                frontX(13);
                frontY(-11);
                titleX(0);
              });

              wrap.addEventListener("pointermove", onPointerMove, {
                passive: true,
              });
              wrap.addEventListener("pointerleave", onPointerLeave);
              removeListeners.push(() => {
                wrap.removeEventListener("pointermove", onPointerMove);
                wrap.removeEventListener("pointerleave", onPointerLeave);

                if (project.dataset.motionReady === "true") {
                  gsap.killTweensOf([
                    visual,
                    imageDepth,
                    depthBack,
                    depthFront,
                    title,
                  ]);
                  gsap.set(
                    [visual, imageDepth, depthBack, depthFront, title],
                    { clearProps: "transform" },
                  );
                }
              });
            });

          const serviceRows = Array.from(
            scope.querySelectorAll<HTMLElement>(".service-row"),
          );
          let activeServiceRow: HTMLElement | null = null;

          serviceRows.forEach((row) => {
            const glow = row.querySelector<HTMLElement>(".service-glow");
            const title = row.querySelector<HTMLElement>(".service-name");
            const outcomes = row.querySelectorAll<HTMLElement>(
              ".service-outcomes li",
            );

            if (!glow || !title) return;

            const glowX = gsap.quickTo(glow, "x", {
              duration: 0.7,
              ease: "power3.out",
            });
            const glowY = gsap.quickTo(glow, "y", {
              duration: 0.7,
              ease: "power3.out",
            });

            const onPointerEnter = contextSafe(() => {
              if (row.dataset.motionReady !== "true") return;
              activeServiceRow = row;

              serviceRows.forEach((candidate) => {
                gsap.to(candidate, {
                  autoAlpha: candidate === row ? 1 : 0.64,
                  duration: 0.3,
                  overwrite: "auto",
                });
              });
              gsap.to(row, {
                y: -5,
                duration: 0.42,
                ease: "power3.out",
                overwrite: "auto",
              });
              gsap.to(title, { x: 4, duration: 0.38, ease: "power3.out" });
              gsap.to(outcomes, {
                x: 5,
                duration: 0.35,
                stagger: 0.035,
                ease: "power3.out",
              });
            });
            const onPointerMove = contextSafe((event: PointerEvent) => {
              if (row.dataset.motionReady !== "true") return;

              const rect = row.getBoundingClientRect();
              glowX(event.clientX - rect.left - 160);
              glowY(event.clientY - rect.top - 160);
            });
            const onPointerLeave = contextSafe(() => {
              if (activeServiceRow !== row) return;
              activeServiceRow = null;

              serviceRows.forEach((candidate) => {
                gsap.to(candidate, {
                  autoAlpha: 1,
                  duration: 0.3,
                  overwrite: "auto",
                });
              });
              gsap.to(row, {
                y: 0,
                duration: 0.52,
                ease: "power3.out",
                overwrite: "auto",
              });
              gsap.to(title, { x: 0, duration: 0.45, ease: "power3.out" });
              gsap.to(outcomes, {
                x: 0,
                duration: 0.4,
                stagger: 0.025,
                ease: "power3.out",
              });
            });

            row.addEventListener("pointerenter", onPointerEnter);
            row.addEventListener("pointermove", onPointerMove, {
              passive: true,
            });
            row.addEventListener("pointerleave", onPointerLeave);
            removeListeners.push(() => {
              row.removeEventListener("pointerenter", onPointerEnter);
              row.removeEventListener("pointermove", onPointerMove);
              row.removeEventListener("pointerleave", onPointerLeave);
            });
          });

          return () => {
            removeListeners.forEach((removeListener) => removeListener());

            if (activeServiceRow) {
              const serviceTitles = serviceRows.flatMap((row) =>
                Array.from(
                  row.querySelectorAll<HTMLElement>(
                    ".service-name, .service-outcomes li",
                  ),
                ),
              );

              gsap.killTweensOf([...serviceRows, ...serviceTitles]);
              gsap.set(serviceRows, { y: 0, autoAlpha: 1 });
              gsap.set(serviceTitles, { x: 0 });
              activeServiceRow = null;
            }
          };
        },
      );

      return () => media.revert();
    },
    { scope: layerRef },
  );

  return (
    <div ref={layerRef} className="site-motion-layer" aria-hidden="true">
      <div className="motion-rail">
        <span className="motion-rail__label">PROYECTOS</span>
        <span className="motion-rail__track">
          <i className="motion-rail__progress" />
        </span>
        <span className="motion-rail__value">01</span>
      </div>
    </div>
  );
}
