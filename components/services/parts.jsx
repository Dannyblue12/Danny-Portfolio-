import { FLAGSHIP, TOOLS } from "@/lib/content";

const TOOL = Object.fromEntries(TOOLS.map((t) => [t.name, t]));
const BRAND = Object.fromEntries(FLAGSHIP.map((p) => [p.title, p.brand]));

/** Tool names from a service, as chips in each tool's own colour. */
export function ToolChips({ names, compact = false }) {
  return (
    <ul className={`svc-tools${compact ? " is-compact" : ""}`}>
      {names.map((name) => {
        const { icon: Icon, color } = TOOL[name];
        return (
          <li key={name} style={{ "--tech": color }} title={compact ? name : undefined}>
            <Icon aria-hidden="true" />
            <span className={compact ? "sr-only" : undefined}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Shipped work that proves a service, each linking to the projects. */
export function ProofLinks({ names }) {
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
