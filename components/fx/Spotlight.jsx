"use client";

import { useEffect, useRef } from "react";

/**
 * Feeds the pointer position into every `.spot` card inside, as --sx / --sy
 * relative to that card, so a light can follow the cursor across a grid and
 * catch the edges of neighbouring cards too. The same light language as the
 * hero's cursor glow. Does nothing for touch or reduced motion.
 */
export default function Spotlight({ as: Tag = "div", className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      root.querySelectorAll(".spot").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--sx", `${x - r.left}px`);
        card.style.setProperty("--sy", `${y - r.top}px`);
      });
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onEnter = () => root.classList.add("is-lit");
    const onLeave = () => root.classList.remove("is-lit");

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
