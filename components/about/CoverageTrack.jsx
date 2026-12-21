"use client";

import { ABOUT_COVERAGE } from "@/lib/content";
import { rovingKeyDown } from "@/components/fx/roving";
import { useAutoCycle } from "@/components/fx/useAutoCycle";

/**
 * The stretch of a product Daniel covers, as a track of stages. It walks
 * itself through the stages while on screen, and stops for good the moment
 * someone picks one.
 */
export default function CoverageTrack() {
  const count = ABOUT_COVERAGE.length;
  const { active, pick, stop, bind } = useAutoCycle(count);
  const stage = ABOUT_COVERAGE[active];

  return (
    <div className="track" style={{ "--progress": active / (count - 1) }} {...bind}>
      <div className="track-rail" role="tablist" aria-label="What I cover" onFocus={stop}>
        <span className="track-line" aria-hidden="true">
          <span />
        </span>
        {ABOUT_COVERAGE.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            id={`track-tab-${i}`}
            aria-selected={i === active}
            aria-controls="track-panel"
            tabIndex={i === active ? 0 : -1}
            className={`track-stop${i === active ? " is-on" : ""}${i < active ? " is-past" : ""}`}
            onClick={() => pick(i)}
            onKeyDown={(e) => rovingKeyDown(e, i, count, pick)}
          >
            <span className="track-dot" aria-hidden="true" />
            <span className="track-label">{s.label}</span>
          </button>
        ))}
      </div>

      <div
        className="track-panel"
        id="track-panel"
        role="tabpanel"
        aria-labelledby={`track-tab-${active}`}
      >
        <span className="track-count">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <p key={stage.label}>
          <strong>{stage.label}.</strong> {stage.body}
        </p>
      </div>
    </div>
  );
}
