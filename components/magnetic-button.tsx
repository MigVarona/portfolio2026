"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { sendGAEvent } from "@next/third-parties/google";

gsap.registerPlugin(useGSAP);

type MagneticButtonProps = {
  href: string;
  className: string;
  children: ReactNode;
  gaEvent?: string;
  gaParams?: Record<string, string>;
};

export function MagneticButton({
  href,
  className,
  children,
  gaEvent,
  gaParams,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const button = buttonRef.current;
      if (!button) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!window.matchMedia("(pointer: fine)").matches) return;

      const moveX = gsap.quickTo(button, "x", {
        duration: 0.38,
        ease: "power3.out",
      });
      const moveY = gsap.quickTo(button, "y", {
        duration: 0.38,
        ease: "power3.out",
      });

      const onMove = (event: PointerEvent) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        moveX(x * 0.18);
        moveY(y * 0.18);
      };

      const onLeave = () => {
        moveX(0);
        moveY(0);
      };

      button.addEventListener("pointermove", onMove, { passive: true });
      button.addEventListener("pointerleave", onLeave);

      return () => {
        button.removeEventListener("pointermove", onMove);
        button.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: buttonRef },
  );

  return (
    <a
      ref={buttonRef}
      href={href}
      className={className}
      onClick={() => gaEvent && sendGAEvent("event", gaEvent, gaParams ?? {})}
    >
      {children}
    </a>
  );
}
