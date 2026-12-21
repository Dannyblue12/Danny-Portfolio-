import About from "@/components/About";
import TechStack from "@/components/TechStack";
import AboutBento from "@/components/about/AboutBento";
import AboutChapters from "@/components/about/AboutChapters";
import AboutModes from "@/components/about/AboutModes";
import StackToolbox from "@/components/stack/StackToolbox";
import StackAnatomy from "@/components/stack/StackAnatomy";
import StackOrbit from "@/components/stack/StackOrbit";
import LabShell from "@/components/lab/LabShell";

export const metadata = {
  title: "Design Lab",
  description: "Redesign options for the About and Tech Stack sections.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/lab" },
};

const ABOUT_OPTIONS = [
  {
    id: "current",
    key: "0",
    name: "Current",
    node: <About />,
    idea: "What's live today, kept here as the baseline to compare against.",
    points: [
      "The first paragraph repeats the hero pitch almost word for word",
      "A second full portrait, one screen after the hero's",
      "The three capability cards duplicate Services 02–04",
      "On phones the heading sits below a full-height photo",
    ],
  },
  {
    id: "a",
    key: "A",
    name: "Bento Profile",
    node: <AboutBento />,
    idea: "Everything a skimming client wants, in tiles they can take in at a glance.",
    points: [
      "The heading leads on every screen size, photo second",
      "Stats count up as they arrive, so the proof lands with motion",
      "A founder tile turns MyEasySchool into a credential",
      "The coverage track shows your range without a wall of text",
    ],
    interaction:
      "move the cursor across the tiles, hover the photo, tap any stage on the track.",
    bestIf: "you want the strongest first impression for busy founders.",
  },
  {
    id: "b",
    key: "B",
    name: "Chapters",
    node: <AboutChapters />,
    idea: "The story told in three short chapters the reader chooses between.",
    points: [
      "Breaks three dense paragraphs into pieces people actually read",
      "Adds “How I work”, the thing clients are really hiring for",
      "“What I've shipped” sends readers straight to the work",
      "Panels share one frame, so switching never shifts the page",
    ],
    interaction: "switch chapters by tap, click or arrow keys.",
    bestIf: "you want a calm, editorial, trust-building feel.",
  },
  {
    id: "c",
    key: "C",
    name: "Two Modes",
    node: <AboutModes />,
    idea: "One story, two audiences: clients read prose, developers flip to code.",
    points: [
      "Memorable: the detail people mention when they share your site",
      "Shows craft instead of just claiming it",
      "Both modes are built from the same data, so they never drift",
      "The terminal line at the end doubles as your call to action",
    ],
    interaction: "flip “Read as” to Developer and watch the code write itself in.",
    bestIf: "you want personality and to stand apart from template portfolios.",
  },
];

const STACK_OPTIONS = [
  {
    id: "current",
    key: "0",
    name: "Current",
    node: <TechStack />,
    idea: "What's live today, kept here as the baseline to compare against.",
    points: [
      "Logos stay grey until hovered, so on phones they never light up",
      "Uneven cards (2 tools here, 4 there) leave ragged gaps",
      "A list with no proof of where each tool was used",
    ],
  },
  {
    id: "a",
    key: "A",
    name: "Toolbox",
    node: <StackToolbox />,
    idea: "Every tool lit in its own colour, with proof of where it shipped.",
    points: [
      "Pick a product and exactly its stack lights up: proof, not a list",
      "Each card says what the tool does for a client, not just its name",
      "Brand colours are on by default, so phones see them too",
      "Adds the tools your products actually run on: Paystack, Sentry, TanStack Query, AI",
    ],
    interaction: "filter by layer, or tap MyEasySchool, ScholarGen or Fyndryte.",
    bestIf: "you want the most informative option for technical clients and recruiters.",
  },
  {
    id: "b",
    key: "B",
    name: "Product Anatomy",
    node: <StackAnatomy />,
    idea: "The stack drawn as the layers of a real product, from the screen down.",
    points: [
      "Explains to non-technical founders what each tool does for them",
      "Interface, app, server, data and services: a mental model, not a list",
      "Isometric layers are distinctive without being noisy",
      "Walks itself through the layers until someone takes over",
    ],
    interaction: "tap a plate or a label to lift that layer and read its tools.",
    bestIf: "most of your clients are founders and businesses rather than developers.",
  },
  {
    id: "c",
    key: "C",
    name: "Orbit",
    node: <StackOrbit />,
    idea: "The client's product at the centre, with every tool in orbit around it.",
    points: [
      "The strongest visual moment on the page: a signature piece",
      "Rings group tools by layer at a glance",
      "Tap any tool for what it does and where it shipped",
      "Pauses under the pointer so every tool is easy to hit",
    ],
    interaction: "hover the orbit to pause it, then tap any logo.",
    bestIf: "you want a memorable ‘wow’ that still carries real information.",
  },
];

export default function Lab() {
  return (
    <LabShell
      slots={[
        { id: "about", num: "01", label: "About Me", options: ABOUT_OPTIONS },
        { id: "stack", num: "02", label: "Tech Stack", options: STACK_OPTIONS },
      ]}
    />
  );
}
