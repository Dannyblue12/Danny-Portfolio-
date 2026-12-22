"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa6";
import { FLAGSHIP, SERVICES, TOOLS } from "@/lib/content";

const TOOL = Object.fromEntries(TOOLS.map((t) => [t.name, t]));
const BRAND = Object.fromEntries(FLAGSHIP.map((p) => [p.title, p.brand]));

/**
 * What I provide: an editorial index of the eight services. Pointing at
 * (or tapping) one opens a preview with what's included, what it's built
 * with and where it's been done before. One preview element serves both
 * layouts: beside the list on wide screens, and dropped in under the open
 * row on phones (CSS `order`), so it reads as an accordion there.
 */
export default function Services() {
  const [active, setActive] = useState(0);
  const [hoverable, setHoverable] = useState(false);
  const intent = useRef(0);

  useEffect(() => {
    setHoverable(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    return () => clearTimeout(intent.current);
  }, []);

  // A short hover intent, so sweeping across the list doesn't flicker
  const onEnter = (i) => {
    clearTimeout(intent.current);
    intent.current = setTimeout(() => setActive(i), 90);
  };
  const onLeave = () => clearTimeout(intent.current);

  const s = SERVICES[active];
  const Icon = s.icon;

  return (
    <section className="services scroll-animate has-ambient" id="services">
      <span
        className="ambient"
        aria-hidden="true"
        style={{ width: 560, height: 560, right: "-10%", top: "10%" }}
      />

      <div className="svx-head">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>
            What I <span className="highlight">provide</span>.
          </h2>
        </div>
        <p className="svx-intro">
          Eight ways I can help, all part of one connected system. Point at
          a service to see what&apos;s included and where I&apos;ve done it
          before.
        </p>
      </div>

      <div className="svx">
        {SERVICES.map((item, i) => (
          <button
            key={item.index}
            type="button"
            id={`svx-row-${i}`}
            className={`svx-row${i === active ? " is-on" : ""}`}
            style={{ order: i * 2 }}
            aria-expanded={i === active}
            aria-controls="svx-panel"
            onClick={() => setActive(i)}
            onPointerEnter={hoverable ? () => onEnter(i) : undefined}
            onPointerLeave={hoverable ? onLeave : undefined}
          >
            <span className="svx-num">{item.index}</span>
            <span className="svx-title">{item.title}</span>
            <span className="svx-cat">{item.short}</span>
            <FaArrowRight className="svx-arrow" aria-hidden="true" />
            <span className="svx-row-body">{item.body}</span>
          </button>
        ))}

        <div
          className="svx-panel"
          id="svx-panel"
          role="region"
          aria-labelledby={`svx-row-${active}`}
          style={{ order: active * 2 + 1 }}
        >
          <div className="svx-card" key={s.index}>
            <div className="svx-card-top">
              <span className="svx-icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="svx-card-cat">
                {s.index} / {String(SERVICES.length).padStart(2, "0")}
                <span>{s.category}</span>
              </span>
            </div>

            <h3>{s.title}</h3>
            <p className="svx-body">{s.body}</p>

            <p className="svc-label">What you get</p>
            <ul className="svx-includes">
              {s.includes.map((x, j) => (
                <li key={x} style={{ "--d": `${j * 60}ms` }}>
                  <FaCheck aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>

            {(s.tools.length > 0 || s.proof.length > 0) && (
              <div className="svx-meta">
                {s.tools.length > 0 && (
                  <div>
                    <p className="svc-label">Built with</p>
                    <ToolChips names={s.tools} />
                  </div>
                )}
                {s.proof.length > 0 && (
                  <div>
                    <p className="svc-label">Done before in</p>
                    <ProofLinks names={s.proof} />
                  </div>
                )}
              </div>
            )}

            <a className="svx-cta" href="#contact">
              Discuss your project <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Tool names from a service, as chips in each tool's own colour. */
function ToolChips({ names }) {
  return (
    <ul className="svc-tools">
      {names.map((name) => {
        const { icon: Icon, color } = TOOL[name];
        return (
          <li key={name} style={{ "--tech": color }}>
            <Icon aria-hidden="true" />
            {name}
          </li>
        );
      })}
    </ul>
  );
}

/** Shipped work that proves a service, each linking to the projects. */
function ProofLinks({ names }) {
  return (
    <ul className="svc-proof">
      {names.map((name) => (
        <li key={name}>
          <a href="#projects" style={{ "--brand": BRAND[name] || "var(--green-400)" }}>
            <i aria-hidden="true" />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
