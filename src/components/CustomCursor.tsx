"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(max-width: 767px), (pointer: coarse), (hover: none), (prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;
    let animationFrame = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const animateOutline = () => {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0)`;
      animationFrame = requestAnimationFrame(animateOutline);
    };

    const onMouseEnterLink = () => outline.classList.add("hovered");
    const onMouseLeaveLink = () => outline.classList.remove("hovered");

    document.addEventListener("mousemove", onMouseMove);
    animateOutline();

    const links = document.querySelectorAll("a, button, [data-cursor-hover]");
    links.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnterLink);
      el.addEventListener("mouseleave", onMouseLeaveLink);
    });

    return () => {
      cancelAnimationFrame(animationFrame);
      document.removeEventListener("mousemove", onMouseMove);
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterLink);
        el.removeEventListener("mouseleave", onMouseLeaveLink);
      });
    };
  }, []);

  return (
    <>
      <div
        id="cursor-dot"
        ref={dotRef}
        style={{ position: "fixed", top: 0, left: 0 }}
      />
      <div
        id="cursor-outline"
        ref={outlineRef}
        style={{ position: "fixed", top: 0, left: 0 }}
      />
    </>
  );
}
