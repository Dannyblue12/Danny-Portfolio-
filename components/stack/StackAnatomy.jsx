"use client";

import { TOOLS, TOOL_LAYERS } from "@/lib/content";
import { rovingKeyDown } from "@/components/fx/roving";
import { useAutoCycle } from "@/components/fx/useAutoCycle";
import "./stack-variants.css";

const LAYERS = TOOL_LAYERS.map((l) => ({
  ...l,
  tools: TOOLS.filter((t) => t.layer === l.id),
}));

const pad = (n) => String(n).padStart(2, "0");

/**
 * Option B: Product Anatomy.
 * The stack drawn as the layers of a real product, top (what users touch)
 * to bottom (what keeps it running). Plates are a pointer shortcut; the
 * labels beside them are the accessible tabs.
 */
export default function StackAnatomy() {
  const { active, pick, stop, bind } = useAutoCycle(LAYERS.length, 3200);
  const layer = LAYERS[active];

  return (
    <section
      className="stack stack-anatomy section-wide scroll-animate has-ambient"
      id="stack"
    >
      <span
        className="ambient ambient--soft ambient--c"
        aria-hidden="true"
        style={{ width: 620, height: 620, right: "-8%", top: "4%" }}
      />
      <div className="section-inner anat-grid" {...bind}>
        <div className="anat-copy">
          <div className="section-head">
            <p className="eyebrow">Tech Stack</p>
            <h2>
              What&apos;s under the hood of a{" "}
              <span className="highlight">product I build</span>.
            </h2>
            <p>
              Five layers, each with the right tool for the job. Pick a layer to
              see what it does for your product.
            </p>
          </div>

          <div
            className="anat-detail"
            id="anat-panel"
            role="tabpanel"
            aria-labelledby={`anat-tab-${layer.id}`}
          >
            <div className="anat-detail-head" key={layer.id}>
              <span className="anat-detail-num">
                {pad(active + 1)} / {pad(LAYERS.length)}
              </span>
              <h3>{layer.title}</h3>
              <p>{layer.blurb}</p>
            </div>
            <ul className="anat-tools" key={`${layer.id}-tools`}>
              {layer.tools.map(({ icon: Icon, name, color, role }, i) => (
                <li key={name} style={{ "--tech": color, "--d": `${i * 60}ms` }}>
                  <span className="anat-tool-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span>
                    <strong>{name}</strong>
                    <span>{role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="anat-visual">
          <div className="anat-stack" style={{ "--n": LAYERS.length }}>
            <span className="anat-beam" aria-hidden="true" />
            {LAYERS.map((l, i) => (
              <div
                key={l.id}
                className={`anat-layer${i === active ? " is-on" : ""}${i > active ? " is-below" : ""}`}
                style={{ "--i": i, zIndex: LAYERS.length - i }}
                aria-hidden="true"
              >
                <div className="anat-face" onClick={() => pick(i)}>
                  <span className="anat-face-icons">
                    {l.tools.map(({ icon: Icon, name, color }) => (
                      <span key={name} style={{ "--tech": color }}>
                        <Icon />
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            ))}

            <div
              className="anat-labels"
              role="tablist"
              aria-label="Product layers"
              aria-orientation="vertical"
              onFocus={stop}
            >
              {LAYERS.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  id={`anat-tab-${l.id}`}
                  aria-selected={i === active}
                  aria-controls="anat-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`anat-label${i === active ? " is-on" : ""}${i > active ? " is-below" : ""}`}
                  style={{ "--i": i }}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => rovingKeyDown(e, i, LAYERS.length, pick)}
                >
                  <span className="anat-label-num">{pad(i + 1)}</span>
                  <span className="anat-label-full">{l.title}</span>
                  <span className="anat-label-short">{l.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
