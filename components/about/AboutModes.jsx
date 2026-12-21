"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaArrowRight, FaMarkdown } from "react-icons/fa6";
import { SiJavascript } from "react-icons/si";
import { ABOUT_COVERAGE, ABOUT_STORY, FLAGSHIP, STATS } from "@/lib/content";
import { PERSON } from "@/lib/seo";
import portrait from "@/public/daniel-victor-udo.png";
import { rovingKeyDown } from "@/components/fx/roving";
import "./about-variants.css";

const MODES = [
  { id: "human", label: "Human" },
  { id: "dev", label: "Developer" },
];

/* Token helpers: k keyword, p property, s string, n literal, c comment, f function */
const t = (type, text) => [type, text];
const str = (v) => t("s", JSON.stringify(v));

/** The About story as source code, built from the same data as the prose. */
function buildCode() {
  const [years, clients, , students] = STATS;
  const covers = ABOUT_COVERAGE.map((s) => s.label.toLowerCase());
  return [
    [t("c", "// same story, developer edition")],
    [t("k", "export const"), t("x", " daniel = {")],
    [t("x", "  "), t("p", "name"), t("x", ": "), str(PERSON.name), t("x", ",")],
    [t("x", "  "), t("p", "role"), t("x", ": "), str(PERSON.role), t("x", ",")],
    [t("x", "  "), t("p", "experience"), t("x", ": "), str(`${years.value} years`), t("x", ",")],
    [t("x", "  "), t("p", "clients"), t("x", ": "), str(clients.value), t("x", ",")],
    [t("x", "  "), t("p", "shipped"), t("x", ": [")],
    ...FLAGSHIP.map((p) => [
      t("x", "    "),
      str(p.title),
      t("x", ","),
      ...(p.flag ? [t("c", ` // ${p.flag.toLowerCase()}`)] : []),
    ]),
    [t("x", "  ],")],
    [t("x", "  "), t("p", "studentsReached"), t("x", ": "), str(students.value), t("x", ",")],
    [
      t("x", "  "), t("p", "covers"), t("x", ": ["),
      ...covers.slice(0, 3).flatMap((c, i) => [str(c), t("x", i < 2 ? ", " : ",")]),
    ],
    [
      t("x", "    "),
      ...covers.slice(3).flatMap((c, i, a) => [str(c), t("x", i < a.length - 1 ? ", " : "],")]),
    ],
    [t("x", "  "), t("p", "available"), t("x", ": "), t("n", "true"), t("x", ",")],
    [t("x", "};")],
    [],
    [t("k", "export async function"), t("x", " "), t("f", "work"), t("x", "(idea) {")],
    [t("x", "  "), t("k", "const"), t("x", " plan = "), t("k", "await"), t("x", " "), t("f", "understand"), t("x", "(idea);")],
    [t("x", "  "), t("k", "const"), t("x", " product = "), t("k", "await"), t("x", " "), t("f", "build"), t("x", "(plan);")],
    [t("x", "  "), t("k", "return"), t("x", " "), t("f", "ship"), t("x", "(product); "), t("c", "// then improve")],
    [t("x", "}")],
  ];
}

const CODE = buildCode();

/**
 * Option C: Two Modes.
 * Clients read a clean story; developers flip the switch and get the same
 * facts as source code, ending in a terminal line that is also the CTA.
 */
export default function AboutModes() {
  const [mode, setMode] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const isDev = MODES[mode].id === "dev";

  return (
    <section
      className="about about-modes scroll-animate has-ambient"
      id="about"
      data-mode={MODES[mode].id}
    >
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 760, height: 560, left: "50%", marginLeft: -380, top: "18%" }}
      />

      <div className="modes-head">
        <p className="eyebrow">About Me</p>
        <h2>
          <span className="modes-hi">Hi, I&apos;m Daniel.</span> I build
          products <span className="highlight">end to end</span>.
        </h2>

        <div className="mode-switch-wrap">
          <span className="mode-switch-label" id="mode-switch-label">
            Read as
          </span>
          <div
            className="mode-switch"
            role="radiogroup"
            aria-labelledby="mode-switch-label"
          >
            <span className="mode-thumb" aria-hidden="true" />
            {MODES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={i === mode}
                tabIndex={i === mode ? 0 : -1}
                onClick={() => setMode(i)}
                onKeyDown={(e) => rovingKeyDown(e, i, MODES.length, setMode)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="modes-window">
        <div className="window-bar">
          <span className="window-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span className="window-tab">
            {isDev ? <SiJavascript /> : <FaMarkdown />}
            {isDev ? "daniel.js" : "about.md"}
          </span>
          <span className="window-meta">{isDev ? "JavaScript" : "Markdown"}</span>
        </div>

        <div className="window-body">
          <div
            className={`mode-pane mode-human${!isDev ? " is-on" : ""}`}
            inert={ready && isDev ? true : undefined}
          >
            <figure className="modes-portrait">
              <Image
                src={portrait}
                alt={`${PERSON.name}, ${PERSON.jobTitle}`}
                sizes="260px"
                placeholder="blur"
              />
            </figure>
            <div className="modes-story">
              <p className="modes-lede">{ABOUT_STORY.intro}</p>
              {ABOUT_STORY.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <ul className="modes-covers" aria-label="What I cover">
                {ABOUT_COVERAGE.map((s) => (
                  <li key={s.label}>{s.label}</li>
                ))}
              </ul>
            </div>
            <dl className="modes-stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className={`mode-pane mode-dev${isDev ? " is-on" : ""}`}
            inert={ready && !isDev ? true : undefined}
          >
            <pre className="code" aria-label="The same story, written as code">
              <code>
                {CODE.map((line, i) => (
                  <span className="code-line" key={i} style={{ "--i": i }}>
                    <span className="code-ln" aria-hidden="true">
                      {i + 1}
                    </span>
                    {line.map(([type, text], j) => (
                      <span className={`tk-${type}`} key={j}>
                        {text}
                      </span>
                    ))}
                    {i === CODE.length - 1 && <span className="code-caret" aria-hidden="true" />}
                  </span>
                ))}
              </code>
            </pre>
            <div className="term">
              <p>
                <span className="term-prompt">$</span> node daniel.js
              </p>
              <p className="term-out">
                <span>&#10003; available: true</span>
                <a href={PERSON.whatsapp}>
                  Let&apos;s build something <FaArrowRight />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
