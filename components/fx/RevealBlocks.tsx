"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RevealBlockSpec = {
  top: string;
  left: string;
  width: string;
  height: string;
  color?: string;
  delay?: number;
};

/**
 * The signature Baseten "color block" reveal: rectangles that scale open,
 * hold, and scale away behind headline lines on load / scroll.
 */
export function RevealBlocks({ blocks }: { blocks: RevealBlockSpec[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tiles = el.querySelectorAll<HTMLElement>(".color-block");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      tiles.forEach((tile, i) => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          })
          .fromTo(
            tile,
            { scaleX: 0, transformOrigin: "0% 50%" },
            {
              scaleX: 1,
              duration: 0.55,
              ease: "power3.inOut",
              delay: (Number(tile.dataset.delay) || 0) + i * 0.08,
            }
          )
          .to(tile, {
            scaleX: 0,
            transformOrigin: "100% 50%",
            duration: 0.55,
            ease: "power3.inOut",
            delay: 0.45,
          });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      {blocks.map((b, i) => (
        <div
          key={i}
          data-delay={b.delay ?? 0}
          className="absolute color-block"
          style={{
            top: b.top,
            left: b.left,
            width: b.width,
            height: b.height,
            backgroundColor: b.color ?? "#19E76E",
          }}
        />
      ))}
    </div>
  );
}
