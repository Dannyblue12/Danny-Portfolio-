"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCheck, FaCodeBranch, FaRotateRight } from "react-icons/fa6";
import { PROCESS } from "@/lib/content";
import { rovingKeyDown } from "@/components/fx/roving";
import "./process-variants.css";

const N = PROCESS.length;
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, "-");

/**
 * Option C: Pipeline.
 * The process drawn the way developers see a release: a pipeline of five
 * jobs whose checks tick off one by one when the section comes into view,
 * ending in "your product is live". The server render (and no-JS, and
 * reduced motion) shows the finished run, so nothing is ever hidden.
 */
export default function ProcessPipeline() {
  const [stage, setStage] = useState(N); // the running job; N = finished
  const [tick, setTick] = useState(0); // checks done in the running job
  const [running, setRunning] = useState(false);
  const [picked, setPicked] = useState(null); // a job the reader opened
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  // Arm the run once JavaScript is here, then start it on first sight
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAnimated(true);
    setStage(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRunning(true);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    if (stage >= N) {
      setRunning(false);
      return;
    }
    const checks = PROCESS[stage].points.length;
    const timer = setTimeout(
      () => {
        if (tick < checks) setTick(tick + 1);
        else {
          setStage(stage + 1);
          setTick(0);
        }
      },
      tick < checks ? 230 : 420
    );
    return () => clearTimeout(timer);
  }, [running, stage, tick]);

  const rerun = () => {
    setPicked(null);
    setStage(0);
    setTick(0);
    setRunning(true);
  };

  const status = (i) => (i < stage ? "done" : i === stage && running ? "running" : "queued");
  const shown = picked ?? Math.min(stage, N - 1);
  const finished = stage >= N;
  const overall = finished ? "passed" : running ? "running" : "queued";

  return (
    <section
      ref={ref}
      className="process process-pipeline section-wide scroll-animate has-ambient"
      id="process"
    >
      <span
        className="ambient ambient--strong ambient--b"
        aria-hidden="true"
        style={{ width: 900, height: 620, left: "50%", marginLeft: -450, bottom: "-18%" }}
      />
      <div className="section-inner">
        <div className="section-head centered">
          <p className="eyebrow">Process</p>
          <h2>
            Every project runs the same <span className="highlight">pipeline</span>.
          </h2>
          <p>
            Five stages, each one checked off before the next begins. Watch a
            project go from idea to live.
          </p>
        </div>

        <div className="pipe">
          <div className="pipe-bar">
            <span className="window-dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span className="pipe-file">
              <FaCodeBranch aria-hidden="true" /> delivery.yml
            </span>
            <span className={`pipe-status is-${overall}`} aria-live="polite">
              {overall === "passed" ? "Passed" : overall === "running" ? "Running" : "Queued"}
            </span>
            {animated && (
              <button type="button" className="pipe-rerun" onClick={rerun} disabled={running}>
                <FaRotateRight aria-hidden="true" /> Re-run
              </button>
            )}
          </div>

          <div className="pipe-flow" role="tablist" aria-label="Pipeline stages">
            {PROCESS.map((p, i) => {
              const st = status(i);
              return (
                <button
                  key={p.index}
                  type="button"
                  role="tab"
                  id={`pipe-tab-${i}`}
                  aria-selected={i === shown}
                  aria-controls={`pipe-log-${i}`}
                  tabIndex={i === shown ? 0 : -1}
                  className={`pipe-job is-${st}${i === shown ? " is-shown" : ""}`}
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => rovingKeyDown(e, i, N, setPicked)}
                >
                  <span className="pipe-state" aria-hidden="true">
                    {st === "done" ? <FaCheck /> : <i />}
                  </span>
                  <span className="pipe-job-text">
                    <span className="pipe-job-name">{p.stage}</span>
                    <span className="pipe-job-short" aria-hidden="true">
                      {p.stage.split(" ")[0]}
                    </span>
                    <span className="pipe-job-meta">
                      {st === "done"
                        ? `${p.points.length} checks passed`
                        : st === "running"
                          ? `${tick} of ${p.points.length} checks`
                          : `${p.points.length} checks`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pipe-logs">
            {PROCESS.map((p, i) => {
              const st = status(i);
              return (
                <div
                  key={p.index}
                  id={`pipe-log-${i}`}
                  role="tabpanel"
                  aria-labelledby={`pipe-tab-${i}`}
                  className={`pipe-log${i === shown ? " is-on" : ""}`}
                >
                  <p className="pipe-cmd">
                    <span>$</span> run {slug(p.stage)}
                    <em>{p.title}</em>
                  </p>
                  <ul>
                    {p.points.map((x, j) => {
                      const line =
                        st === "done" || (st === "running" && j < tick)
                          ? "ok"
                          : st === "running" && j === tick
                            ? "run"
                            : "wait";
                      return (
                        <li key={x} className={`is-${line}`}>
                          <span className="pipe-mark" aria-hidden="true">
                            {line === "ok" ? "✓" : line === "run" ? "›" : "·"}
                          </span>
                          {x}
                        </li>
                      );
                    })}
                  </ul>
                  {st === "done" && (
                    <div className="pipe-out">
                      <p className="pipe-comment"># {p.note}</p>
                      <p className="pipe-result">
                        <span>→ You get:</span> {p.deliverable}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className={`pipe-foot${finished ? " is-done" : ""}`}>
            <p>
              {finished ? (
                <>
                  <FaCheck aria-hidden="true" /> All {N} stages passed. Your product is live.
                </>
              ) : running ? (
                `Running stage ${stage + 1} of ${N}`
              ) : (
                "Waiting to start"
              )}
            </p>
            <a className="pipe-cta" href="#contact">
              Start your project <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
