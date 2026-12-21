import Services from "@/components/Services";
import Process from "@/components/Process";
import ServicesIndex from "@/components/services/ServicesIndex";
import ServicesBrief from "@/components/services/ServicesBrief";
import ServicesBento from "@/components/services/ServicesBento";
import ProcessStepper from "@/components/process/ProcessStepper";
import ProcessScroll from "@/components/process/ProcessScroll";
import ProcessPipeline from "@/components/process/ProcessPipeline";
import LabShell from "@/components/lab/LabShell";

export const metadata = {
  title: "Design Lab",
  description: "Redesign options for the Services and Process sections.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/lab" },
};

const SERVICES_OPTIONS = [
  {
    id: "current",
    key: "0",
    name: "Current",
    node: <Services />,
    idea: "What's live today, kept here as the baseline to compare against.",
    points: [
      "Eight equal cards: nothing tells a client where to start",
      "Each card's label repeats its title (“Mobile App Development”, “iOS & Android Applications”)",
      "The heading floats in a tall, mostly empty left column",
      "No proof and no next step: nothing links to your work or to Contact",
    ],
  },
  {
    id: "a",
    key: "A",
    name: "Service Index",
    node: <ServicesIndex />,
    idea: "An editorial index of what you offer, with a live preview of each service.",
    points: [
      "Scans like a menu: eight clear lines instead of eight boxes",
      "Each preview says what's included, the tools behind it and where you've done it",
      "Proof links jump straight to the matching projects",
      "Turns into a tidy accordion on phones",
    ],
    interaction: "point at any service in the list (tap on a phone) to open its preview.",
    bestIf: "you want a premium, agency-style feel that still answers “have you done this before?”",
  },
  {
    id: "b",
    key: "B",
    name: "Brief Builder",
    node: <ServicesBrief />,
    idea: "Services become a two-minute questionnaire that ends in a WhatsApp conversation.",
    points: [
      "Visitors describe their own project instead of reading a list",
      "Shows the stack it would run on and the closest thing you've already built",
      "“All 4 handled by one developer” makes your end-to-end pitch concrete",
      "The brief is copied for them, so the first message arrives with real detail",
    ],
    interaction: "tick a few services, or tap a quick start like “A mobile app”, then try sending.",
    bestIf: "you want this section to bring in leads, not just describe what you do.",
  },
  {
    id: "c",
    key: "C",
    name: "Bento",
    node: <ServicesBento />,
    idea: "The same eight services, finally given a hierarchy.",
    points: [
      "The MVP offer leads, because it's the one that ties the rest together",
      "EdTech gets its own tile as your proven specialty, with the 3,000+ students stat",
      "Mostly static: it scans in seconds, which balances the interactive sections around it",
      "Tools and shipped products on each tile, so it's evidence, not just claims",
    ],
    interaction: "move the cursor across the grid; the light follows it from tile to tile.",
    bestIf: "you want a clear, confident overview that never makes anyone click.",
  },
];

const PROCESS_OPTIONS = [
  {
    id: "current",
    key: "0",
    name: "Current",
    node: <Process />,
    idea: "What's live today, kept here as the baseline to compare against.",
    points: [
      "33 bullet points across five narrow columns",
      "The most reassuring line in each stage (the note) is the faintest text",
      "Never says what the client actually gets at each stage",
      "On wide screens the dashed connector runs past the last step",
    ],
  },
  {
    id: "a",
    key: "A",
    name: "Stepper",
    node: <ProcessStepper />,
    idea: "One stage at a time, so each one gets the attention it deserves.",
    points: [
      "A big five-stop track shows the whole journey at a glance",
      "Each stage leads with what happens, then what you get",
      "Plays itself while on screen, with a ring counting down to the next stage",
      "Previous and Next buttons, and the last stage ends on “Start your project”",
    ],
    interaction: "watch it advance, then tap any stage, use the arrow keys, or Next.",
    bestIf: "you want the process to feel guided and easy to follow.",
  },
  {
    id: "b",
    key: "B",
    name: "Scroll Story",
    node: <ProcessScroll />,
    idea: "The process reads like a story you scroll through, from first call to launch.",
    points: [
      "No clicking: the stage in the middle of the screen lights up as you read",
      "A sticky index fills its rail to show how far along the journey you are",
      "Every point, note and deliverable visible, without the cramped columns",
      "A “Start your project” button stays in view the whole way down",
    ],
    interaction: "scroll slowly through the section, or tap a stage in the index to jump to it.",
    bestIf: "you want the calmest, most readable option, with the most content showing.",
  },
  {
    id: "c",
    key: "C",
    name: "Pipeline",
    node: <ProcessPipeline />,
    idea: "Your process drawn the way developers ship: a release pipeline that goes green.",
    points: [
      "Pairs with About's developer mode, so the page has one consistent voice",
      "Each check ticks off live when the section scrolls into view",
      "Ends on “All 5 stages passed. Your product is live.” with your call to action",
      "Tap any job to read its full log, or re-run the whole thing",
    ],
    interaction: "scroll it into view and watch it run, then tap a job or press Re-run.",
    bestIf: "you want the process to show craft and stay memorable.",
  },
];

export default function Lab() {
  return (
    <LabShell
      slots={[
        { id: "services", num: "01", label: "What I Provide", options: SERVICES_OPTIONS },
        { id: "process", num: "02", label: "Delivery Process", options: PROCESS_OPTIONS },
      ]}
    />
  );
}
