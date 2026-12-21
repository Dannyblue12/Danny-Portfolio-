"use client";

import { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FLAGSHIP, TOOLS, TOOL_LAYERS } from "@/lib/content";
import { rovingKeyDown } from "@/components/fx/roving";
import "./stack-variants.css";

const BRAND = Object.fromEntries(FLAGSHIP.map((p) => [p.title, p.brand]));

const FILTERS = [
  { kind: "all", id: "all", label: "All" },
  ...TOOL_LAYERS.map((l) => ({ kind: "layer", id: l.id, label: l.label, layer: l })),
  ...FLAGSHIP.map((p) => ({ kind: "product", id: p.title, label: p.title, brand: p.brand })),
];

const matches = (tool, f) =>
  f.kind === "all" ||
  (f.kind === "layer" && tool.layer === f.id) ||
  (f.kind === "product" && tool.usedIn.includes(f.id));

function Caption({ filter, count }) {
  if (filter.kind === "layer") {
    return (
      <>
        <strong>{filter.layer.title}.</strong> {filter.layer.blurb}
      </>
    );
  }
  if (filter.kind === "product") {
    return (
      <>
        <strong style={{ color: filter.brand }}>{filter.label}</strong> runs on{" "}
        {count} of these.{" "}
        <a href="/#projects">
          See the product <FaArrowRight />
        </a>
      </>
    );
  }
  return (
    <>
      <strong>{TOOLS.length} tools</strong> across {TOOL_LAYERS.length} layers of a
      product. Pick a product above to see what it runs on.
    </>
  );
}

/**
 * Option A: Toolbox.
 * Every tool lit in its own colour, with what it does for a client and
 * the shipped products it appears in. Filtering dims what doesn't match
 * rather than removing it, so the grid never reflows on desktop.
 */
export default function StackToolbox() {
  const [active, setActive] = useState(0);
  const filter = FILTERS[active];
  const count = TOOLS.filter((t) => matches(t, filter)).length;
  const firstProduct = FILTERS.findIndex((f) => f.kind === "product");

  return (
    <section
      className="stack stack-toolbox section-wide scroll-animate has-ambient"
      id="stack"
      data-filter={filter.kind}
    >
      <span
        className="ambient ambient--soft ambient--c"
        aria-hidden="true"
        style={{ width: 560, height: 560, right: "-10%", bottom: "-12%" }}
      />
      <div className="section-inner">
        <div className="section-head centered">
          <p className="eyebrow">Tech Stack</p>
          <h2>
            The tools I <span className="highlight">build with</span>.
          </h2>
          <p>
            Every tool has a job. Filter by layer, or pick one of my products to
            see exactly what it runs on.
          </p>
        </div>

        <div className="tb-filters" role="radiogroup" aria-label="Filter tools">
          {FILTERS.map((f, i) => (
            <span className="tb-filter-wrap" key={f.id}>
              {i === firstProduct && (
                <span className="tb-filter-divider" aria-hidden="true">
                  Shipped in
                </span>
              )}
              <button
                type="button"
                role="radio"
                aria-checked={i === active}
                tabIndex={i === active ? 0 : -1}
                className={`tb-filter tb-filter--${f.kind}`}
                style={f.brand ? { "--brand": f.brand } : undefined}
                onClick={() => setActive(i)}
                onKeyDown={(e) => rovingKeyDown(e, i, FILTERS.length, setActive)}
              >
                {f.brand && <span className="tb-brand-dot" aria-hidden="true" />}
                {f.label}
                {f.kind !== "product" && (
                  <span className="tb-filter-count">
                    {TOOLS.filter((t) => matches(t, f)).length}
                  </span>
                )}
              </button>
            </span>
          ))}
        </div>

        <p className="tb-caption" aria-live="polite">
          <Caption filter={filter} count={count} />
        </p>

        <ul className="tb-grid">
          {TOOLS.map(({ icon: Icon, name, color, role, usedIn, also, layer }) => {
            const on = matches({ layer, usedIn }, filter);
            return (
              <li
                key={name}
                className={`tb-card${on ? " is-match" : " is-dim"}`}
                style={{ "--tech": color }}
              >
                <span className="tb-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{name}</h3>
                <p>{role}</p>
                <div className="tb-used">
                  {usedIn.length > 0
                    ? usedIn.map((p) => (
                        <span key={p} style={{ "--brand": BRAND[p] }}>
                          <i aria-hidden="true" />
                          {p}
                        </span>
                      ))
                    : also && <span className="tb-also">{also}</span>}
                </div>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
