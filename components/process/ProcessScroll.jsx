"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa6";
import { PROCESS } from "@/lib/content";
import "./process-variants.css";

/**
 * Option B: Scroll Story.
 * The process reads like a story: stages pass by as you scroll, the one in
 * the middle of the screen lights up, and a sticky index on the left fills
 * its rail to show how far along you are. Nothing to click; the index links
 * jump straight to a stage.
 */
export default function ProcessScroll() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    // The stage crossing the middle of the screen is the one being read
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    list.querySelectorAll(".psc-step").forEach((s) => observer.observe(s));

    // The rail fills continuously, so it feels tied to the scroll itself
    let frame = 0;
    const paint = () => {
      frame = 0;
      const r = list.getBoundingClientRect();
      const p = (window.innerHeight * 0.5 - r.top) / r.height;
      section.style.setProperty("--progress", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="process process-scroll section-wide scroll-animate has-ambient"
      id="process"
    >
      <span
        className="ambient ambient--strong ambient--b"
        aria-hidden="true"
        style={{ width: 760, height: 620, left: "-10%", bottom: "-10%" }}
      />
      <div className="section-inner psc-grid">
        <aside className="psc-aside">
          <div className="section-head">
            <p className="eyebrow">Process</p>
            <h2>
              From idea to <span className="highlight">production</span>.
            </h2>
            <p>
              Five stages, and what you get at the end of each. Scroll through
              a project from the first conversation to launch.
            </p>
          </div>

          <nav className="psc-nav" aria-label="Delivery stages">
            <span className="psc-rail" aria-hidden="true">
              <span />
            </span>
            <ol>
              {PROCESS.map((p, i) => (
                <li key={p.index}>
                  <a
                    href={`#psc-step-${i}`}
                    className={i === active ? "is-on" : i < active ? "is-done" : undefined}
                    aria-current={i === active ? "step" : undefined}
                  >
                    <span className="psc-dot" aria-hidden="true" />
                    <span className="psc-nav-num">{p.index}</span>
                    {p.stage}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <a className="psc-cta" href="#contact">
            Start your project <FaArrowRight aria-hidden="true" />
          </a>
        </aside>

        <ol className="psc-steps" ref={listRef}>
          {PROCESS.map(({ icon: Icon, ...p }, i) => (
            <li
              key={p.index}
              id={`psc-step-${i}`}
              data-i={i}
              className={`psc-step${i === active ? " is-on" : ""}`}
            >
              <div className="psc-step-head">
                <span className="psc-big" aria-hidden="true">
                  {p.index}
                </span>
                <span className="psc-icon" aria-hidden="true">
                  <Icon />
                </span>
              </div>
              <p className="psc-stage">{p.stage}</p>
              <h3>{p.title}</h3>
              <p className="psc-note">{p.note}</p>
              <ul className="psc-points" aria-label="What happens">
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="psc-get">
                <FaCheck aria-hidden="true" />
                <span>You get</span>
                {p.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
