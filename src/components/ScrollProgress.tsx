"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let animationFrame = 0;
    const onScroll = () => {
      if (animationFrame) return;

      animationFrame = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.transform = `scaleX(${pct / 100})`;
        animationFrame = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      id="scroll-progress"
      ref={barRef}
      style={{ transform: "scaleX(0)" }}
    />
  );
}
