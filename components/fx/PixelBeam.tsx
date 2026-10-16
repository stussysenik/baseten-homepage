"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BEAM_ACCENT_COLORS, BEAM_IDLE_COLORS } from "@/lib/beams";

gsap.registerPlugin(ScrollTrigger);

const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const idleColor = (i: number) => BEAM_IDLE_COLORS[Math.floor(hash(i) * BEAM_IDLE_COLORS.length)];

/**
 * The interactive pixel-beam strip that bookends Baseten's sections: rows of
 * monochrome blocks that sweep in from the left, then spark with accent
 * colours as the cursor passes over them.
 */
export function PixelBeam({
  rows,
  className = "",
}: {
  rows: number[][];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cells = [...el.querySelectorAll<HTMLElement>(".animated-block")];
    if (!cells.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cells,
        { scaleX: 0, transformOrigin: "0% 50%" },
        {
          scaleX: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: { each: 0.012, from: "start", grid: "auto" },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        }
      );
    }, el);

    let timer: number | undefined;
    const sparkle = () => {
      const cell = cells[Math.floor(Math.random() * cells.length)];
      const accent = BEAM_ACCENT_COLORS[Math.floor(Math.random() * BEAM_ACCENT_COLORS.length)];
      const base = cell.dataset.idle ?? "#FFFFFF";
      gsap.to(cell, {
        backgroundColor: accent,
        duration: 0.12,
        onComplete: () =>
          gsap.to(cell, {
            backgroundColor: base,
            duration: 0.9,
            delay: 0.25 + Math.random() * 0.4,
          }),
      });
    };
    const onEnter = () => {
      sparkle();
      timer = window.setInterval(sparkle, 160);
    };
    const onLeave = () => {
      if (timer) window.clearInterval(timer);
    };
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      ctx.revert();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      if (timer) window.clearInterval(timer);
    };
  }, []);

  let index = 0;
  return (
    <div ref={ref} className={`relative grid gap-0 ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10" />
      {rows.map((cols, r) => (
        <div
          key={r}
          className="relative h-full grid gap-0"
          style={{ gridTemplateColumns: cols.map((w) => `${w}fr`).join(" ") }}
        >
          {cols.map((_, c) => {
            const i = index++;
            const color = idleColor(i);
            return (
              <div key={c} className="relative h-full overflow-hidden">
                <div
                  data-idle={color}
                  className="animated-block w-full h-full"
                  style={{ backgroundColor: color }}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
