"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  Application as PixiApplication,
  Graphics as PixiGraphics,
} from "pixi.js";

gsap.registerPlugin(ScrollTrigger);

type ParticleBlueprint = {
  nx: number;
  ny: number;
  cardX: number;
  cardY: number;
  radius: number;
  phase: number;
  drift: number;
  revealDelay: number;
  accent: boolean;
  layer: number;
  order: number;
};

type RuntimeParticle = ParticleBlueprint & {
  x: number;
  y: number;
  graphic: PixiGraphics;
};

type FieldState = {
  reveal: number;
  morph: number;
  alpha: number;
  scrollAlpha: number;
  pointerStrength: number;
};

const ACCENT = 0xc7ef47;
const WHITE = 0xf4f4f5;

function seededRandom(seed: number) {
  let value = seed >>> 0;

  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function getCardTarget(index: number, count: number) {
  const outlineCount = Math.floor(count * 0.68);
  const left = 0.705;
  const right = 0.925;
  const top = 0.16;
  const bottom = 0.4;

  if (index < outlineCount) {
    const progress = index / outlineCount;
    const perimeter = 2 * ((right - left) + (bottom - top));
    let distance = progress * perimeter;
    const width = right - left;
    const height = bottom - top;

    if (distance < width) return { x: left + distance, y: top };
    distance -= width;
    if (distance < height) return { x: right, y: top + distance };
    distance -= height;
    if (distance < width) return { x: right - distance, y: bottom };
    distance -= width;
    return { x: left, y: bottom - distance };
  }

  const innerIndex = index - outlineCount;
  const innerCount = count - outlineCount;
  const columns = Math.max(4, Math.ceil(Math.sqrt(innerCount * 1.5)));
  const rows = Math.ceil(innerCount / columns);
  const column = innerIndex % columns;
  const row = Math.floor(innerIndex / columns);

  return {
    x: left + 0.035 + (column / Math.max(columns - 1, 1)) * (right - left - 0.07),
    y: top + 0.07 + (row / Math.max(rows - 1, 1)) * (bottom - top - 0.14),
  };
}

function createBlueprints(count: number) {
  const random = seededRandom(20260730);
  const layerCount = count <= 80 ? 5 : 7;
  const pointsPerLayer = Math.ceil(count / layerCount);
  const particles = Array.from({ length: count }, (_, index) => {
    const layer = Math.min(
      layerCount - 1,
      Math.floor(index / pointsPerLayer),
    );
    const order = index % pointsPerLayer;
    const orderProgress = order / Math.max(pointsPerLayer - 1, 1);
    const layerProgress = layer / Math.max(layerCount - 1, 1);
    const direction = layer % 2 === 0 ? 1 : -1;
    const routeDepth = 0.026 + (layer % 3) * 0.009;

    let routeOffset = 0;

    if (orderProgress >= 0.2 && orderProgress < 0.38) {
      routeOffset =
        ((orderProgress - 0.2) / 0.18) * routeDepth * direction;
    } else if (orderProgress >= 0.38 && orderProgress < 0.64) {
      routeOffset = routeDepth * direction;
    } else if (orderProgress >= 0.64 && orderProgress < 0.8) {
      routeOffset =
        routeDepth * direction -
        ((orderProgress - 0.64) / 0.16) *
          routeDepth *
          1.75 *
          direction;
    } else if (orderProgress >= 0.8) {
      routeOffset = routeDepth * -0.75 * direction;
    }

    const turnA = Math.round((pointsPerLayer - 1) * 0.38);
    const turnB = Math.round((pointsPerLayer - 1) * 0.78);
    const accent =
      (order === turnA && layer % 2 === 0) ||
      (order === turnB && layer % 2 === 1) ||
      (order === pointsPerLayer - 1 && layer % 3 === 0);

    return {
      nx: 0.52 + orderProgress * 0.54,
      ny:
        0.17 +
        layerProgress * 0.66 +
        routeOffset +
        (random() - 0.5) * 0.002,
      radius: (accent ? 1.42 : 0.72) + random() * (accent ? 0.72 : 0.68),
      phase: layer * 0.68 + orderProgress * 1.4 + random() * 0.08,
      drift: 0.35 + random() * 0.7,
      revealDelay:
        orderProgress * 0.12 + layerProgress * 0.045 + random() * 0.012,
      accent,
      layer,
      order,
    };
  });
  const availableTargets = Array.from({ length: count }, (_, index) =>
    getCardTarget(index, count),
  );
  const assignment = new Map<number, { x: number; y: number }>();
  const assignmentOrder = particles
    .map((particle, index) => ({
      index,
      distanceFromCenter: Math.hypot(
        (particle.nx - 0.745) / 0.275,
        (particle.ny - 0.48) / 0.395,
      ),
    }))
    .sort((a, b) => b.distanceFromCenter - a.distanceFromCenter);

  assignmentOrder.forEach(({ index }) => {
    const particle = particles[index];
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    availableTargets.forEach((target, targetIndex) => {
      const dx = particle.nx - target.x;
      const dy = particle.ny - target.y;
      const distance = dx * dx + dy * dy;

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = targetIndex;
      }
    });

    assignment.set(index, availableTargets[closestIndex]);
    availableTargets.splice(closestIndex, 1);
  });

  return particles.map((particle, index): ParticleBlueprint => {
    const card = assignment.get(index) ?? getCardTarget(index, count);

    return {
      ...particle,
      cardX: card.x,
      cardY: card.y,
    };
  });
}

function createEdges(blueprints: ParticleBlueprint[]) {
  const edges: Array<[number, number]> = [];
  const byPosition = new Map<string, number>();
  const pointsPerLayer =
    Math.max(...blueprints.map((particle) => particle.order)) + 1;

  blueprints.forEach((particle, index) => {
    byPosition.set(`${particle.layer}-${particle.order}`, index);
  });

  blueprints.forEach((particle, index) => {
    const nextOnContour = byPosition.get(
      `${particle.layer}-${particle.order + 1}`,
    );

    if (nextOnContour !== undefined) {
      edges.push([index, nextOnContour]);
    }

    const nextLayer = byPosition.get(
      `${particle.layer + 1}-${particle.order}`,
    );
    const firstJunction = Math.round((pointsPerLayer - 1) * 0.38);
    const secondJunction = Math.round((pointsPerLayer - 1) * 0.78);

    if (
      nextLayer !== undefined &&
      (particle.order === firstJunction ||
        (particle.order === secondJunction && particle.layer % 2 === 0))
    ) {
      edges.push([index, nextLayer]);
    }
  });

  return edges;
}

function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

export function HeroLivingField() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const hero = root?.parentElement;

    if (!root || !hero) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    let disposed = false;
    let app: PixiApplication | null = null;
    let update: ((deltaMs: number) => void) | null = null;
    let animationContext: gsap.Context | null = null;
    let removePointerListeners: (() => void) | null = null;
    let removeRenderLoop: (() => void) | null = null;
    let removeVisibilityListener: (() => void) | null = null;
    let disconnectVisibilityObserver: (() => void) | null = null;

    const state: FieldState = {
      reveal: 0,
      morph: 0,
      alpha: 0,
      scrollAlpha: 1,
      pointerStrength: 0,
    };

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let pointerStrengthTarget = 0;

    void (async () => {
      const { Application, Graphics } = await import("pixi.js");
      if (disposed) return;

      const nextApp = new Application();
      await nextApp.init({
        resizeTo: root,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        autoStart: false,
        resolution: Math.min(window.devicePixelRatio || 1, 1.75),
        preference: "webgl",
        sharedTicker: false,
        eventFeatures: {
          click: false,
          globalMove: false,
          move: false,
          wheel: false,
        },
      });

      if (disposed) {
        nextApp.destroy({ removeView: true }, { children: true, context: true });
        return;
      }

      app = nextApp;

      const canvas = nextApp.canvas as HTMLCanvasElement;
      canvas.className = "hero-living-field__canvas";
      canvas.setAttribute("aria-hidden", "true");
      root.prepend(canvas);

      const isMobile = window.matchMedia("(max-width: 720px)").matches;
      const count = isMobile ? 72 : 128;
      const blueprints = createBlueprints(count);
      const edges = createEdges(blueprints);
      const links = new Graphics();

      links.eventMode = "none";

      const particles: RuntimeParticle[] = blueprints.map((particle) => {
        const graphic = new Graphics();

        if (particle.accent) {
          graphic
            .circle(0, 0, particle.radius * 4.4)
            .fill({ color: ACCENT, alpha: 0.035 });
        }

        graphic
          .circle(0, 0, particle.radius)
          .fill({
            color: particle.accent ? ACCENT : WHITE,
            alpha: particle.accent ? 0.92 : 0.66,
          });

        graphic.eventMode = "none";
        nextApp.stage.addChild(graphic);

        return {
          ...particle,
          x: 0,
          y: 0,
          graphic,
        };
      });

      nextApp.stage.addChildAt(links, 0);

      let elapsed = 0;
      let lineAccumulator = 0;

      update = (deltaMs) => {
        const deltaSeconds = Math.min(deltaMs, 50) / 1000;
        const width = nextApp.screen.width;
        const height = nextApp.screen.height;
        const minDimension = Math.min(width, height);
        const smoothing = 1 - Math.exp(-deltaSeconds * 7.5);
        const pointerSmoothing = 1 - Math.exp(-deltaSeconds * 5.2);
        const fieldAlpha = state.alpha * state.scrollAlpha;

        elapsed += deltaSeconds;
        lineAccumulator += deltaSeconds;

        pointerCurrent.x = lerp(pointerCurrent.x, pointerTarget.x, smoothing);
        pointerCurrent.y = lerp(pointerCurrent.y, pointerTarget.y, smoothing);
        state.pointerStrength = lerp(
          state.pointerStrength,
          pointerStrengthTarget,
          pointerSmoothing,
        );

        particles.forEach((particle, index) => {
          const morphProgress = Math.min(1, state.morph * 1.7);
          const baseX = lerp(particle.nx, particle.cardX, morphProgress);
          const baseY = lerp(particle.ny, particle.cardY, morphProgress);
          const driftAmount = (1 - morphProgress) * particle.drift;
          const flowAngle =
            Math.sin(particle.nx * 8.2 + elapsed * 0.22) * 0.72 +
            Math.cos(particle.ny * 6.4 - elapsed * 0.18) * 0.62 +
            particle.phase * 0.035;
          const driftX = Math.cos(flowAngle) * driftAmount;
          const driftY = Math.sin(flowAngle) * driftAmount;

          let targetX = baseX * width + driftX;
          let targetY = baseY * height + driftY;

          if (state.pointerStrength > 0.002 && morphProgress < 0.82) {
            const dx = targetX - pointerCurrent.x;
            const dy = targetY - pointerCurrent.y;
            const distance = Math.hypot(dx, dy);
            const radius = minDimension * 0.19;

            if (distance < radius && distance > 0.01) {
              const influence = 1 - distance / radius;
              const force =
                influence * influence * 24 * state.pointerStrength;
              targetX += (dx / distance) * force;
              targetY += (dy / distance) * force;
            }
          }

          const particleReveal = Math.max(
            0,
            Math.min(
              1,
              (state.reveal - particle.revealDelay) /
                (1 - particle.revealDelay),
            ),
          );
          const originDistance =
            minDimension * (0.035 + particle.drift * 0.008);
          const originX =
            particle.nx * width + Math.cos(particle.phase) * originDistance;
          const originY =
            particle.ny * height + Math.sin(particle.phase) * originDistance;
          targetX = lerp(originX, targetX, particleReveal);
          targetY = lerp(originY, targetY, particleReveal);

          particle.x = lerp(particle.x || originX, targetX, smoothing);
          particle.y = lerp(particle.y || originY, targetY, smoothing);

          const pulse =
            1 +
            Math.sin(elapsed * (0.72 + (index % 5) * 0.06) + particle.phase) *
              (particle.accent ? 0.16 : 0.07);

          particle.graphic.position.set(particle.x, particle.y);
          particle.graphic.scale.set(pulse);
          particle.graphic.alpha =
            fieldAlpha *
            particleReveal *
            (particle.accent ? 0.92 : 0.62);
        });

        if (lineAccumulator >= 1 / (isMobile ? 24 : 30)) {
          lineAccumulator = 0;
          links.clear();

          edges.forEach(([fromIndex, toIndex]) => {
            const from = particles[fromIndex];
            const to = particles[toIndex];
            const midpointX = (from.x + to.x) / 2;
            const midpointY = (from.y + to.y) / 2;
            const pointerDistance = Math.hypot(
              midpointX - pointerCurrent.x,
              midpointY - pointerCurrent.y,
            );
            const proximity =
              Math.max(0, 1 - pointerDistance / (minDimension * 0.24)) *
              state.pointerStrength;
            const accent = from.accent || to.accent;

            links
              .moveTo(from.x, from.y)
              .lineTo(to.x, to.y)
              .stroke({
                width: accent ? 0.9 : 0.65,
                color: accent ? ACCENT : WHITE,
                alpha:
                  fieldAlpha *
                  (accent ? 0.14 : 0.075) *
                  (1 + proximity * 2.2),
                cap: "round",
              });
          });
        }
      };

      let isInViewport = true;
      let isDocumentVisible = !document.hidden;
      let renderAccumulator = 0;

      const renderFrame = (_time: number, deltaMs: number) => {
        if (!isInViewport || !isDocumentVisible || disposed || !update) return;

        renderAccumulator += deltaMs;
        if (isMobile && renderAccumulator < 1000 / 30) return;

        update(renderAccumulator);
        nextApp.render();
        renderAccumulator = 0;
      };

      gsap.ticker.add(renderFrame);
      removeRenderLoop = () => gsap.ticker.remove(renderFrame);

      const renderVisibilityTrigger = ScrollTrigger.create({
        trigger: hero,
        start: "top bottom+=160",
        end: "bottom top-=160",
        onEnter: () => {
          isInViewport = true;
        },
        onEnterBack: () => {
          isInViewport = true;
        },
        onLeave: () => {
          isInViewport = false;
        },
        onLeaveBack: () => {
          isInViewport = false;
        },
      });
      disconnectVisibilityObserver = () => renderVisibilityTrigger.kill();

      const onVisibilityChange = () => {
        isDocumentVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibilityChange);
      removeVisibilityListener = () =>
        document.removeEventListener("visibilitychange", onVisibilityChange);

      const glow = root.querySelector<HTMLElement>(
        ".hero-living-field__cursor-glow",
      );
      if (glow) {
        gsap.set(glow, {
          x: root.clientWidth * 0.72 - 160,
          y: root.clientHeight * 0.45 - 160,
        });
      }

      const glowX = glow
        ? gsap.quickTo(glow, "x", { duration: 0.75, ease: "power3.out" })
        : null;
      const glowY = glow
        ? gsap.quickTo(glow, "y", { duration: 0.75, ease: "power3.out" })
        : null;

      const onPointerMove = (event: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        pointerTarget.x = event.clientX - rect.left;
        pointerTarget.y = event.clientY - rect.top;
        pointerStrengthTarget = 1;

        glowX?.(pointerTarget.x - 160);
        glowY?.(pointerTarget.y - 160);
      };

      const onPointerLeave = () => {
        pointerStrengthTarget = 0;
        glowX?.(root.clientWidth * 0.72 - 160);
        glowY?.(root.clientHeight * 0.45 - 160);
      };

      if (window.matchMedia("(pointer: fine)").matches) {
        hero.addEventListener("pointermove", onPointerMove, { passive: true });
        hero.addEventListener("pointerleave", onPointerLeave);
        removePointerListeners = () => {
          hero.removeEventListener("pointermove", onPointerMove);
          hero.removeEventListener("pointerleave", onPointerLeave);
        };
      }

      animationContext = gsap.context(() => {
        gsap.to(state, {
          reveal: 1,
          alpha: 1,
          duration: 1.85,
          delay: 0.15,
          ease: "power4.out",
        });

        gsap.to(state, {
          morph: 1,
          scrollAlpha: isMobile ? 0.16 : 0.28,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to(root, {
          y: () => Math.max(0, hero.offsetHeight - 68),
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

      }, root);

      ScrollTrigger.refresh();
    })().catch((error) => {
      if (!disposed) {
        console.error("Unable to initialize the hero field", error);
      }
    });

    return () => {
      disposed = true;
      animationContext?.revert();
      removePointerListeners?.();
      removeRenderLoop?.();
      removeVisibilityListener?.();
      disconnectVisibilityObserver?.();
      gsap.killTweensOf(
        root.querySelectorAll(".hero-living-field__cursor-glow"),
      );

      if (!app) return;
      app.destroy({ removeView: true }, { children: true, context: true });
      app = null;
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-living-field" aria-hidden="true">
      <div className="hero-living-field__ambient" />
      <div className="hero-living-field__cursor-glow" />
      <div className="hero-living-field__vignette" />
    </div>
  );
}
