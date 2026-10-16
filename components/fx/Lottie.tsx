"use client";

import { useEffect, useRef } from "react";
import lottie from "lottie-web";

type LottieProps = {
  path: string;
  loop?: boolean;
  speed?: number;
  className?: string;
  lazy?: boolean;
};

/**
 * lottie-web SVG-renderer mount (the reference site ships the same runtime,
 * rendering `__lottie_element_*` skeletons). Plays when scrolled into view.
 */
export function Lottie({ path, loop = true, speed = 1, className = "", lazy = true }: LottieProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    let anim: ReturnType<typeof lottie.loadAnimation> | null = null;

    const start = () => {
      if (started) return;
      started = true;
      anim = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop,
        autoplay: true,
        path,
        rendererSettings: { progressiveLoad: true },
      });
      anim.setSpeed(speed);
    };

    if (!lazy) {
      start();
      return () => anim?.destroy();
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      anim?.destroy();
    };
  }, [path, loop, speed, lazy]);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
