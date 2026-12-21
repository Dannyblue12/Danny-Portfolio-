import Image from "next/image";
import { FaArrowRight, FaStar } from "react-icons/fa6";
import { ABOUT_STORY, FLAGSHIP, STATS } from "@/lib/content";
import { PERSON } from "@/lib/seo";
import portrait from "@/public/daniel-victor-udo.png";
import CountUp from "@/components/fx/CountUp";
import Spotlight from "@/components/fx/Spotlight";
import CoverageTrack from "./CoverageTrack";
import "./about-variants.css";

/**
 * Option A: Bento Profile.
 * Everything a skimming client wants, in tiles they can take in at a
 * glance: who, proof, the founder story and the range of the work.
 * The heading leads on every screen size.
 */
export default function AboutBento() {
  const founder = FLAGSHIP[0];

  return (
    <section className="about about-bento scroll-animate has-ambient" id="about">
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 640, height: 640, left: "-16%", top: "6%" }}
      />

      <Spotlight className="bento">
        <article className="bento-tile bento-intro spot">
          <p className="eyebrow">About Me</p>
          <h2>
            I turn ideas into products people{" "}
            <span className="highlight">actually use</span>.
          </h2>
          <p className="bento-lede">{ABOUT_STORY.intro}</p>
          {ABOUT_STORY.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </article>

        <figure className="bento-tile bento-portrait spot">
          <span className="bento-grid-bg" aria-hidden="true" />
          <Image
            src={portrait}
            alt={`${PERSON.name}, ${PERSON.jobTitle}`}
            sizes="(max-width: 860px) 300px, 360px"
            placeholder="blur"
          />
          <figcaption>
            <span className="live-pill">
              <em aria-hidden="true" />
              Available for new projects
            </span>
            <strong>{PERSON.name}</strong>
            <span>{PERSON.role}</span>
          </figcaption>
        </figure>

        {STATS.map((s) => (
          <div className="bento-tile bento-stat spot" key={s.label}>
            <strong>
              <CountUp value={s.value} />
            </strong>
            <span>{s.label}</span>
          </div>
        ))}

        <a
          href="/#projects"
          className="bento-tile bento-founder spot"
          style={{ "--brand": founder.brand }}
        >
          <span className="bento-founder-glow" aria-hidden="true" />
          <span className="project-flag">
            <FaStar /> Founder
          </span>
          <strong>{founder.title}</strong>
          <p>{founder.tagline}. Built, launched and run by me.</p>
          <span className="bento-more">
            See the product <FaArrowRight />
          </span>
        </a>

        <div className="bento-tile bento-coverage spot">
          <div className="bento-coverage-head">
            <h3>The whole product, one person</h3>
            <p>From the first screen to the store release.</p>
          </div>
          <CoverageTrack />
        </div>
      </Spotlight>
    </section>
  );
}
