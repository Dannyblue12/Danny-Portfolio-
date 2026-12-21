"use client";

import { useEffect, useRef, useState } from "react";

/** "3000" -> "3,000". Regex rather than toLocaleString so server and client agree. */
const group = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/**
 * Counts a stat like "5+" or "3000+" up from zero the first time it
 * scrolls into view.
 *
 * The server renders the final value, so crawlers and no-JS readers get
 * the real number. The reset to zero only happens while the figure is
 * still below the fold, so nobody sees it jump.
 */
export default function CountUp({ value, duration = 1500 }) {
  const match = /^(\D*)([\d,]+)(.*)$/.exec(value);
  const target = match ? Number(match[2].replace(/,/g, "")) : null;
  const [n, setN] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (target == null || !node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setN(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  if (target == null) return <span>{value}</span>;

  return (
    <span ref={ref} className="count-up">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {match[1]}
        {group(n)}
        {match[3]}
      </span>
    </span>
  );
}
