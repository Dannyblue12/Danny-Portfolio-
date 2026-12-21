"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaArrowRight, FaGlobe } from "react-icons/fa6";
import {
  ABOUT_PRINCIPLES, ABOUT_STORY, CLIENT_WORK, FLAGSHIP, STATS,
} from "@/lib/content";
import { PERSON } from "@/lib/seo";
import portrait from "@/public/daniel-victor-udo.png";
import { rovingKeyDown } from "@/components/fx/roving";
import "./about-variants.css";

const CHAPTERS = [
  { id: "who", label: "Who I am", hint: "The short version" },
  { id: "how", label: "How I work", hint: "Four things I hold to" },
  { id: "shipped", label: "What I've shipped", hint: "Products and client sites" },
];

function Who() {
  return (
    <>
      <p className="chap-lede">{ABOUT_STORY.intro}</p>
      {ABOUT_STORY.paragraphs.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
      <dl className="chap-stats">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt>{s.value}</dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function How() {
  return (
    <ol className="chap-principles">
      {ABOUT_PRINCIPLES.map(({ icon: Icon, title, body }, i) => (
        <li key={title}>
          <span className="chap-principle-icon" aria-hidden="true">
            <Icon />
          </span>
          <span className="chap-principle-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}

function Shipped() {
  const names = CLIENT_WORK.slice(0, 3).map((c) => c.title).join(", ");
  return (
    <ul className="chap-shipped">
      {FLAGSHIP.map((p) => (
        <li key={p.title} style={{ "--brand": p.brand }}>
          <a href="/#projects">
            <span className="chap-mark" aria-hidden="true">
              {p.title[0]}
            </span>
            <span className="chap-shipped-text">
              <strong>
                {p.title}
                {p.flag && <em>{p.flag}</em>}
              </strong>
              <span>{p.tagline}</span>
            </span>
            <FaArrowRight className="chap-go" aria-hidden="true" />
          </a>
        </li>
      ))}
      <li style={{ "--brand": "#A1A1A6" }}>
        <a href="/#projects">
          <span className="chap-mark" aria-hidden="true">
            <FaGlobe />
          </span>
          <span className="chap-shipped-text">
            <strong>{CLIENT_WORK.length} client websites</strong>
            <span>
              {names} and {CLIENT_WORK.length - 3} more
            </span>
          </span>
          <FaArrowRight className="chap-go" aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}

const PANELS = { who: Who, how: How, shipped: Shipped };

/**
 * Option B: Chapters.
 * The story split into three short chapters a reader can choose between,
 * instead of three paragraphs in a row. Without JavaScript every chapter
 * shows, stacked, and the tabs hide themselves.
 */
export default function AboutChapters() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <section className="about about-chapters scroll-animate has-ambient" id="about">
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 620, height: 620, right: "-14%", top: "10%" }}
      />

      <div className="chap-grid">
        <div className="chap-aside">
          <p className="eyebrow">About Me</p>
          <h2>
            The person behind <span className="highlight">the products</span>.
          </h2>

          <div className="chap-tabs" role="tablist" aria-label="About chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`chap-tab-${c.id}`}
                aria-selected={i === active}
                aria-controls={`chap-panel-${c.id}`}
                tabIndex={i === active ? 0 : -1}
                className={`chap-tab${i === active ? " is-on" : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => rovingKeyDown(e, i, CHAPTERS.length, setActive)}
              >
                <span className="chap-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="chap-tab-text">
                  <span className="chap-label">{c.label}</span>
                  <span className="chap-hint">{c.hint}</span>
                </span>
                <FaArrowRight className="chap-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="chap-sign">
            <span className="chap-avatar">
              <Image src={portrait} alt="" sizes="56px" placeholder="blur" />
            </span>
            <span className="chap-sign-text">
              <strong>{PERSON.name}</strong>
              <span>{PERSON.role}</span>
            </span>
            <span className="live-pill live-pill--compact">
              <em aria-hidden="true" />
              Available
            </span>
          </div>
        </div>

        <div className="chap-stage">
          {CHAPTERS.map((c, i) => {
            const Panel = PANELS[c.id];
            return (
              <div
                key={c.id}
                id={`chap-panel-${c.id}`}
                role="tabpanel"
                aria-labelledby={`chap-tab-${c.id}`}
                className={`chap-panel chap-panel--${c.id}${i === active ? " is-on" : ""}`}
                inert={ready && i !== active ? true : undefined}
              >
                <p className="chap-panel-kicker">
                  <span>{String(i + 1).padStart(2, "0")}</span> {c.label}
                </p>
                <Panel />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
