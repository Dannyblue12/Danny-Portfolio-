"use client";

import { useEffect, useState } from "react";
import { FaArrowLeft, FaCheck, FaHandPointer, FaLightbulb, FaXmark } from "react-icons/fa6";
import { useReveal } from "@/components/useSiteMotion";
import { rovingKeyDown } from "@/components/fx/roving";
import "./lab.css";

/**
 * Side-by-side picker for the redesign options. Each slot (a home page
 * section) shows one option at a time, rendered exactly as it would be on
 * the home page, with the reasoning above it. The choice is mirrored into
 * the URL (?services=b&process=c) so a combination can be shared.
 */
export default function LabShell({ slots }) {
  const [picks, setPicks] = useState(() =>
    Object.fromEntries(slots.map((s) => [s.id, (s.options[1] || s.options[0]).id]))
  );

  const [synced, setSynced] = useState(false);

  // Read the URL after mount so the server render stays static
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setPicks((current) => {
      const next = { ...current };
      slots.forEach((s) => {
        const want = params.get(s.id);
        if (s.options.some((o) => o.id === want)) next[s.id] = want;
      });
      return next;
    });
    setSynced(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Mirror the picks into the URL. This must run after render: Next.js
  // patches history.replaceState to update its router, which React rejects
  // from inside a state updater.
  useEffect(() => {
    if (!synced) return;
    const url = new URL(window.location.href);
    Object.entries(picks).forEach(([k, v]) => url.searchParams.set(k, v));
    window.history.replaceState(null, "", url);
  }, [picks, synced]);

  const choose = (slotId, optionId) => {
    setPicks((current) => ({ ...current, [slotId]: optionId }));
  };

  const ref = useReveal(Object.values(picks).join("-"));

  return (
    <>
      <header className="lab-bar">
        <a href="/" className="lab-back">
          <FaArrowLeft /> Back to site
        </a>
        <span className="lab-title">
          <span className="logo-mark">D</span> Design Lab
        </span>
        <nav className="lab-jump" aria-label="Sections">
          {slots.map((s) => (
            <a key={s.id} href={`#slot-${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      <main ref={ref} className="lab-main">
        <section className="lab-intro">
          <p className="eyebrow">Redesign options</p>
          <h1>
            Pick the direction that <span className="highlight">fits you</span>.
          </h1>
          <p>
            Three directions each for{" "}
            {slots.map((s) => s.label).join(" and ")}, rendered live with the
            site&apos;s real styles and content. Switch between them,
            try the interactions, and compare them against what&apos;s live
            today. Everything works on a phone too.
          </p>
        </section>

        {slots.map((slot) => {
          const pickedIndex = slot.options.findIndex((o) => o.id === picks[slot.id]);
          const picked = slot.options[pickedIndex];
          return (
            <div className="lab-slot" id={`slot-${slot.id}`} key={slot.id}>
              <div className="lab-slot-head">
                <div className="lab-slot-title">
                  <span className="lab-slot-num">{slot.num}</span>
                  <h2>{slot.label}</h2>
                </div>

                <div
                  className="lab-picker"
                  role="radiogroup"
                  aria-label={`${slot.label} design option`}
                >
                  {slot.options.map((o, i) => (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={o.id === picked.id}
                      tabIndex={o.id === picked.id ? 0 : -1}
                      className={o.id === "current" ? "is-current" : undefined}
                      onClick={() => choose(slot.id, o.id)}
                      onKeyDown={(e) =>
                        rovingKeyDown(e, i, slot.options.length, (n) =>
                          choose(slot.id, slot.options[n].id)
                        )
                      }
                    >
                      <span className="lab-pick-key">{o.key}</span>
                      <span className="lab-pick-name">{o.name}</span>
                    </button>
                  ))}
                </div>

                <article className="lab-why" key={picked.id}>
                  <div className="lab-why-main">
                    <p className="lab-why-kicker">
                      {picked.id === "current" ? "Live today" : `Option ${picked.key}`}
                    </p>
                    <h3>{picked.name}</h3>
                    <p className="lab-why-idea">{picked.idea}</p>
                  </div>
                  <ul className={`lab-why-points${picked.id === "current" ? " is-issues" : ""}`}>
                    {picked.points.map((p) => (
                      <li key={p}>
                        {picked.id === "current" ? <FaXmark /> : <FaCheck />}
                        {p}
                      </li>
                    ))}
                  </ul>
                  {picked.interaction && (
                    <div className="lab-why-meta">
                      <p>
                        <FaHandPointer /> <span>Try it:</span> {picked.interaction}
                      </p>
                      <p>
                        <FaLightbulb /> <span>Best if:</span> {picked.bestIf}
                      </p>
                    </div>
                  )}
                </article>
              </div>

              <div className="lab-render" data-option={picked.id}>
                {picked.node}
              </div>
            </div>
          );
        })}

        <footer className="lab-foot">
          <p>
            Tell me which letter you want for each section and I&apos;ll wire it
            into the home page and remove the rest.
          </p>
        </footer>
      </main>
    </>
  );
}
