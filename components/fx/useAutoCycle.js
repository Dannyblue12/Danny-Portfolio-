"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Steps an index through `count` items while the element is on screen,
 * pauses while pointed at, and stops for good once someone picks an item
 * or focuses the control, so it never moves under a reader. Never runs
 * for reduced motion.
 */
export function useAutoCycle(count, step = 2600) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !onScreen || hover) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % count), step);
    return () => clearInterval(timer);
  }, [auto, onScreen, hover, count, step]);

  const pick = useCallback((i) => {
    setAuto(false);
    setActive(i);
  }, []);

  const stop = useCallback(() => setAuto(false), []);

  const bind = {
    ref,
    onPointerEnter: () => setHover(true),
    onPointerLeave: () => setHover(false),
  };

  // True while it is actually advancing, e.g. to draw a countdown
  const cycling = auto && onScreen && !hover;

  return { active, pick, stop, bind, cycling };
}
