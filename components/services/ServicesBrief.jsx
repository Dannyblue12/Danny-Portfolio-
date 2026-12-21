"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCheck, FaWhatsapp, FaXmark } from "react-icons/fa6";
import { FLAGSHIP, SERVICES } from "@/lib/content";
import { PERSON } from "@/lib/seo";
import { ToolChips } from "./parts";
import "./services-variants.css";

/** Common starting points, as service indexes. */
const PRESETS = [
  { label: "A mobile app", picks: ["02", "03", "05"] },
  { label: "A web platform", picks: ["01", "03", "05"] },
  { label: "An EdTech product", picks: ["08", "02", "03", "04"] },
];

const BY_INDEX = Object.fromEntries(SERVICES.map((s) => [s.index, s]));

/** The shipped product that proves the most of what was picked. */
function closestMatch(picked) {
  let best = null;
  for (const p of FLAGSHIP) {
    const hits = picked.filter((s) => s.proof.includes(p.title)).length;
    if (hits > 0 && (!best || hits > best.hits)) best = { product: p, hits };
  }
  return best;
}

/**
 * Option B: Brief Builder.
 * Services become a short questionnaire: a visitor ticks what their
 * product needs and gets back a brief, the stack it would run on and the
 * closest thing already built. Sending copies the brief and opens WhatsApp,
 * so the section ends in a conversation instead of a list.
 */
export default function ServicesBrief() {
  const [picked, setPicked] = useState([]);
  const [copied, setCopied] = useState(false);
  const resetCopied = useRef(0);
  useEffect(() => () => clearTimeout(resetCopied.current), []);

  const toggle = (index) => {
    setCopied(false);
    setPicked((cur) => (cur.includes(index) ? cur.filter((i) => i !== index) : [...cur, index]));
  };

  // Keep picks in the services' own order so the brief reads naturally
  const chosen = SERVICES.filter((s) => picked.includes(s.index));
  const tools = [...new Set(chosen.flatMap((s) => s.tools))];
  const match = closestMatch(chosen);
  const n = chosen.length;

  const brief = `Hi Daniel, I'd like to build something that needs: ${chosen
    .map((s) => s.short)
    .join(", ")}.`;

  const send = () => {
    if (!n || !navigator.clipboard) return;
    navigator.clipboard.writeText(brief).then(
      () => {
        setCopied(true);
        clearTimeout(resetCopied.current);
        resetCopied.current = setTimeout(() => setCopied(false), 6000);
      },
      () => {}
    );
  };

  return (
    <section className="services services-brief scroll-animate has-ambient" id="services">
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 620, height: 620, left: "-12%", top: "20%" }}
      />

      <div className="section-head brf-head">
        <p className="eyebrow">Services</p>
        <h2>
          What does your product <span className="highlight">need</span>?
        </h2>
        <p>
          Tick everything that applies. You&apos;ll see the stack it runs on and
          the closest thing I&apos;ve already built, then send it to me as a
          brief.
        </p>
      </div>

      <div className="brf">
        <ul className="brf-grid" aria-label="Services">
          {SERVICES.map(({ icon: Icon, index, short, title, body }) => {
            const on = picked.includes(index);
            return (
              <li key={index}>
                <button
                  type="button"
                  className={`brf-tile${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggle(index)}
                >
                  <span className="brf-check" aria-hidden="true">
                    <FaCheck />
                  </span>
                  <span className="brf-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="brf-short">{short}</span>
                  <span className="brf-title">{title}</span>
                  <span className="brf-body">{body}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="brf-card" aria-label="Your brief">
          <div className="brf-card-top">
            <span className="svc-label">Your brief</span>
            <span className={`brf-count${n ? " has-picks" : ""}`} aria-live="polite">
              {n} selected
            </span>
          </div>

          {n === 0 ? (
            <div className="brf-empty">
              <p>Nothing picked yet. Tick what your product needs, or start from a common build:</p>
              <div className="brf-presets">
                {PRESETS.map((p) => (
                  <button key={p.label} type="button" onClick={() => setPicked(p.picks)}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="brf-filled">
              <ul className="brf-list">
                {chosen.map(({ icon: Icon, index, short }) => (
                  <li key={index}>
                    <Icon aria-hidden="true" />
                    {short}
                    <button type="button" aria-label={`Remove ${short}`} onClick={() => toggle(index)}>
                      <FaXmark aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              {tools.length > 0 && (
                <div className="brf-row">
                  <p className="svc-label">Runs on</p>
                  <ToolChips names={tools} compact />
                </div>
              )}

              {match && (
                <a className="brf-match" href="#projects" style={{ "--brand": match.product.brand }}>
                  <span className="brf-mark" aria-hidden="true">
                    {match.product.title.charAt(0)}
                  </span>
                  <span>
                    <span className="svc-label">Closest thing I&apos;ve built</span>
                    <strong>{match.product.title}</strong>
                    <span>{match.product.tagline}</span>
                  </span>
                  <FaArrowRight aria-hidden="true" />
                </a>
              )}

              <p className="brf-one">
                <FaCheck aria-hidden="true" />
                {n === 1
                  ? "Handled end to end by one developer."
                  : `All ${n} handled by one developer. No handoffs.`}
              </p>
            </div>
          )}

          <a
            className="brf-send"
            href={PERSON.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={send}
          >
            <FaWhatsapp aria-hidden="true" />
            {n ? "Copy brief & open WhatsApp" : "Chat on WhatsApp"}
          </a>
          <p className="brf-status" aria-live="polite">
            {copied ? "Brief copied. Paste it into the chat." : ""}
          </p>
        </aside>
      </div>
    </section>
  );
}
