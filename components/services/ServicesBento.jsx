import { FaArrowRight, FaCheck, FaCode, FaLightbulb, FaPenRuler, FaRocket } from "react-icons/fa6";
import { SERVICES, STATS } from "@/lib/content";
import Spotlight from "@/components/fx/Spotlight";
import { ProofLinks, ToolChips } from "./parts";
import "./services-variants.css";

const S = Object.fromEntries(SERVICES.map((s) => [s.index, s]));
const PATH = [
  { icon: FaLightbulb, label: "Idea" },
  { icon: FaPenRuler, label: "Design" },
  { icon: FaCode, label: "Build" },
  { icon: FaRocket, label: "Launch" },
];
const students = STATS.find((s) => /students/i.test(s.label));
const group = (v) => v.replace(/\d{4,}/, (d) => Number(d).toLocaleString("en-US"));

/** A standard tile: icon, name, one line, and its tools or proof. */
function Tile({ s, area, foot = "tools" }) {
  const Icon = s.icon;
  return (
    <article className={`bnt-tile spot bnt-${area}`}>
      <span className="bnt-icon" aria-hidden="true">
        <Icon />
      </span>
      <p className="bnt-cat">{s.short}</p>
      <h3>{s.title}</h3>
      <p className="bnt-body">{s.body}</p>
      <div className="bnt-foot">
        {foot === "tools" && s.tools.length > 0 && <ToolChips names={s.tools} compact />}
        {foot === "proof" && s.proof.length > 0 && <ProofLinks names={s.proof} />}
        {foot === "includes" && (
          <ul className="bnt-tags">
            {s.includes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/**
 * Option C: Bento.
 * The same eight services, given a hierarchy: the MVP offer leads because
 * it's the one that pulls the rest together, EdTech gets its own tile as
 * the proven specialty, and the core capabilities sit between. Mostly
 * static, so it scans in seconds; the cursor light ties the grid together.
 */
export default function ServicesBento() {
  const mvp = S["07"];
  const edtech = S["08"];
  const pay = S["06"];

  return (
    <section className="services services-bento scroll-animate has-ambient" id="services">
      <span
        className="ambient ambient--soft"
        aria-hidden="true"
        style={{ width: 700, height: 560, left: "50%", marginLeft: -350, top: "24%" }}
      />

      <div className="bnt-head">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>
            What I <span className="highlight">provide</span>.
          </h2>
        </div>
        <p>
          One connected system, from the first idea to a product running in
          production. Start with an MVP, or bring me in for any single part.
        </p>
      </div>

      <Spotlight className="bnt">
        <article className="bnt-tile spot bnt-mvp">
          <span className="bnt-kicker">
            <FaRocket aria-hidden="true" /> Start here
          </span>
          <h3>{mvp.title}</h3>
          <p className="bnt-body">{mvp.body}</p>

          <ol className="bnt-path" aria-label="How an MVP comes together">
            {PATH.map(({ icon: Icon, label }, i) => (
              <li key={label} style={{ "--i": i }}>
                <span aria-hidden="true">
                  <Icon />
                </span>
                {label}
              </li>
            ))}
          </ol>

          <ul className="bnt-includes">
            {mvp.includes.map((x) => (
              <li key={x}>
                <FaCheck aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>

          <a className="bnt-cta" href="#contact">
            Start your MVP <FaArrowRight aria-hidden="true" />
          </a>
        </article>

        <Tile s={S["02"]} area="mobile" foot="proof" />
        <Tile s={S["03"]} area="backend" />
        <Tile s={S["01"]} area="web" />
        <Tile s={S["04"]} area="ai" foot="proof" />
        <Tile s={S["05"]} area="ux" foot="includes" />

        <article className="bnt-tile spot bnt-pay">
          <span className="bnt-icon" aria-hidden="true">
            <pay.icon />
          </span>
          <p className="bnt-cat">{pay.short}</p>
          <h3>{pay.title}</h3>
          <p className="bnt-body">{pay.body}</p>
          <div className="bnt-foot">
            <ToolChips names={pay.tools} />
            <ul className="bnt-tags">
              {pay.includes.slice(1).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="bnt-tile spot bnt-edtech">
          <div className="bnt-edtech-copy">
            <span className="bnt-kicker">
              <edtech.icon aria-hidden="true" /> Specialty
            </span>
            <h3>{edtech.title}</h3>
            <p className="bnt-body">{edtech.body}</p>
            <ProofLinks names={edtech.proof} />
          </div>
          {students && (
            <p className="bnt-stat">
              <strong>{group(students.value)}</strong>
              <span>{students.label}</span>
            </p>
          )}
        </article>
      </Spotlight>
    </section>
  );
}
