"use client";

import { useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { FLAGSHIP, TOOLS, TOOL_LAYERS } from "@/lib/content";
import "./stack-variants.css";

const BRAND = Object.fromEntries(FLAGSHIP.map((p) => [p.title, p.brand]));
const LAYER = Object.fromEntries(TOOL_LAYERS.map((l) => [l.id, l]));

/** Inner ring to outer: what users touch, then what powers it. */
const RINGS = [
  { id: "r1", label: "Interface", layers: ["web"] },
  { id: "r2", label: "App & server", layers: ["mobile", "server"] },
  { id: "r3", label: "Data & services", layers: ["data", "services"] },
].map((ring) => ({ ...ring, tools: TOOLS.filter((t) => ring.layers.includes(t.layer)) }));

/**
 * Option C: Orbit.
 * The client's product at the centre with every tool in orbit around it.
 * Rings counter-rotate slowly; pointing at the orbit pauses it so tools
 * are easy to hit, and picking one holds it still until resumed.
 */
export default function StackOrbit() {
  const [selected, setSelected] = useState(null);
  const [hover, setHover] = useState(false);
  const tool = TOOLS.find((t) => t.name === selected);
  const paused = hover || Boolean(tool);

  return (
    <section className="stack stack-orbit section-wide scroll-animate has-ambient" id="stack">
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 720, height: 720, right: "-6%", top: "50%", marginTop: -360 }}
      />
      <div className="section-inner orbit-grid">
        <div className="orbit-copy">
          <div className="section-head">
            <p className="eyebrow">Tech Stack</p>
            <h2>
              Everything orbits <span className="highlight">your product</span>.
            </h2>
            <p>
              {TOOLS.length} tools in three rings, from the interface your users
              touch to the services that keep it running.
            </p>
          </div>

          <div className={`orbit-card${tool ? " has-tool" : ""}`} aria-live="polite">
            {tool ? (
              <div className="orbit-card-tool" key={tool.name} style={{ "--tech": tool.color }}>
                <div className="orbit-card-top">
                  <span className="orbit-card-icon" aria-hidden="true">
                    <tool.icon />
                  </span>
                  <span>
                    <strong>{tool.name}</strong>
                    <span>{LAYER[tool.layer].title}</span>
                  </span>
                  <button
                    type="button"
                    className="orbit-resume"
                    onClick={() => setSelected(null)}
                  >
                    <FaPlay aria-hidden="true" /> Resume
                  </button>
                </div>
                <p>{tool.role}</p>
                {(tool.usedIn.length > 0 || tool.also) && (
                  <div className="orbit-card-used">
                    <span>Used in</span>
                    {tool.usedIn.map((p) => (
                      <em key={p} style={{ "--brand": BRAND[p] }}>
                        <i aria-hidden="true" />
                        {p}
                      </em>
                    ))}
                    {tool.usedIn.length === 0 && <em>{tool.also}</em>}
                  </div>
                )}
              </div>
            ) : (
              <div className="orbit-card-idle">
                <p>Tap any tool to see what it does and where I&apos;ve shipped it.</p>
                <ul>
                  {RINGS.map((r, i) => (
                    <li key={r.id}>
                      <span className={`orbit-key orbit-key--${i + 1}`} aria-hidden="true" />
                      {r.label}
                      <span>{r.tools.length}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div
          className={`orbit${paused ? " is-paused" : ""}${tool ? " has-pick" : ""}`}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHover(false)}
        >
          <span className="orbit-glow" aria-hidden="true" />
          <span className="orbit-core" aria-hidden="true">
            <span>Your</span>
            <strong>product</strong>
          </span>

          {RINGS.map((ring, r) => (
            <div className={`orbit-ring orbit-ring--${r + 1}`} key={ring.id}>
              {ring.tools.map(({ icon: Icon, name, color }, i) => (
                <div
                  key={name}
                  className="orbit-item"
                  style={{
                    "--a": `${(360 / ring.tools.length) * i + r * 24}deg`,
                    "--tech": color,
                  }}
                >
                  <button
                    type="button"
                    className={`orbit-icon${selected === name ? " is-on" : ""}`}
                    aria-label={name}
                    aria-pressed={selected === name}
                    onClick={() => setSelected(selected === name ? null : name)}
                  >
                    <Icon />
                    <span className="orbit-tip" aria-hidden="true">
                      {name}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
