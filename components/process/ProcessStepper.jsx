"use client";

import { FaArrowLeft, FaArrowRight, FaCheck } from "react-icons/fa6";
import { PROCESS } from "@/lib/content";
import { rovingKeyDown } from "@/components/fx/roving";
import { useAutoCycle } from "@/components/fx/useAutoCycle";
import "./process-variants.css";

const STEP_MS = 5600;
const total = String(PROCESS.length).padStart(2, "0");

/**
 * Option A: Stepper.
 * One stage at a time: what happens, what you get, and the full checklist,
 * with a track above that shows how far along the journey it is. It plays
 * itself while on screen (a ring counts down to the next stage) and stops
 * as soon as someone takes over.
 */
export default function ProcessStepper() {
  const { active, pick, stop, bind, cycling } = useAutoCycle(PROCESS.length, STEP_MS);
  const go = (i) => pick((i + PROCESS.length) % PROCESS.length);

  return (
    <section
      className="process process-stepper section-wide scroll-animate has-ambient"
      id="process"
    >
      <span
        className="ambient ambient--strong ambient--b"
        aria-hidden="true"
        style={{ width: 900, height: 620, left: "50%", marginLeft: -450, bottom: "-18%" }}
      />
      <div className="section-inner" {...bind}>
        <div className="section-head centered">
          <p className="eyebrow">Process</p>
          <h2>
            Project delivery, <span className="highlight">step by step</span>.
          </h2>
          <p>
            Five stages from idea to production. You always know where your
            product is and what comes next.
          </p>
        </div>

        <div
          className={`pst-track${cycling ? " is-cycling" : ""}`}
          role="tablist"
          aria-label="Delivery stages"
          style={{ "--progress": active / (PROCESS.length - 1), "--step": `${STEP_MS}ms` }}
          onFocus={stop}
        >
          <span className="pst-line" aria-hidden="true">
            <span />
          </span>
          {PROCESS.map(({ icon: Icon, index, stage }, i) => (
            <button
              key={index}
              type="button"
              role="tab"
              id={`pst-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`pst-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              className={`pst-stop${i === active ? " is-on" : ""}${i < active ? " is-done" : ""}`}
              onClick={() => pick(i)}
              onKeyDown={(e) => rovingKeyDown(e, i, PROCESS.length, pick)}
            >
              <span className="pst-marker" aria-hidden="true">
                {/* Countdown to the next stage while it plays */}
                <svg className="pst-ring" viewBox="0 0 60 60" key={`${active}-${cycling}`}>
                  <circle cx="30" cy="30" r="28" pathLength="1" />
                </svg>
                <Icon />
              </span>
              <span className="pst-num">{index}</span>
              <span className="pst-stage">{stage}</span>
              <span className="pst-stage-short" aria-hidden="true">
                {stage.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Every stage is in the page; without JavaScript they all show */}
        <div className="pst-panels">
          {PROCESS.map((p, i) => (
            <div
              key={p.index}
              id={`pst-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`pst-tab-${i}`}
              className={`pst-panel${i === active ? " is-on" : ""}`}
            >
              <div className="pst-main">
                <p className="pst-kicker">
                  Stage {p.index} of {total} <span>{p.stage}</span>
                </p>
                <h3>{p.title}</h3>
                <p className="pst-note">{p.note}</p>
                <div className="pst-get">
                  <span className="pst-get-label">You get</span>
                  <strong>{p.deliverable}</strong>
                </div>
              </div>

              <div className="pst-side">
                <p className="pst-side-label">What happens</p>
                <ul className="pst-points">
                  {p.points.map((x, j) => (
                    <li key={x} style={{ "--d": `${j * 45}ms` }}>
                      <FaCheck aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pst-nav">
                <button
                  type="button"
                  onClick={() => go(i - 1)}
                  disabled={i === 0}
                  aria-label={i > 0 ? `Previous: ${PROCESS[i - 1].stage}` : "Previous"}
                >
                  <FaArrowLeft aria-hidden="true" />
                  <span>{i > 0 ? PROCESS[i - 1].stage : "Previous"}</span>
                </button>
                {i < PROCESS.length - 1 ? (
                  <button type="button" className="is-next" onClick={() => go(i + 1)}>
                    <span>Next: {PROCESS[i + 1].stage}</span>
                    <FaArrowRight aria-hidden="true" />
                  </button>
                ) : (
                  <a className="is-next" href="#contact">
                    <span>Start your project</span>
                    <FaArrowRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
