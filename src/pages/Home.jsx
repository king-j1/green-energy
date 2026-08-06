import { motion } from "framer-motion";
import Reveal from "../components/Reveal.jsx";
import { IconArrow, IconCheck } from "../components/Icons.jsx";
import { heroImage } from "../data.js";

const proposalDownload = "/Ruvasgod-Ghana-Gogoro-Strategic-Proposal.txt";

const whyGhanaItems = [
  "Political stability",
  "ECOWAS access",
  "Growing economy",
  "Digital payments",
  "Renewable energy potential",
  "Infrastructure development",
];

const ecosystemFlow = [
  {
    title: "Motorcycle",
    text: "Electric two-wheelers for city riders, fleets, and last-mile operators.",
  },
  {
    title: "Battery Swap Station",
    text: "Standardized stations placed in high-demand urban corridors.",
  },
  {
    title: "Fresh Battery",
    text: "Fully charged batteries are swapped in seconds so riders continue immediately.",
  },
  {
    title: "Continue Riding",
    text: "No long charging downtime, enabling high daily utilization and uptime.",
  },
];

const benefitItems = [
  "Lower Operating Costs",
  "Fast Battery Swapping",
  "Reduced Emissions",
  "Fleet Management",
  "Digital Connectivity",
  "Scalable Infrastructure",
];

const mobilityApplications = [
  "Delivery companies",
  "Ride-hailing",
  "Logistics",
  "Government fleets",
  "Corporate fleets",
  "Healthcare",
];

const roadmapItems = ["Pilot", "Accra", "Kumasi", "National Expansion", "West Africa"];

const sustainabilityItems = [
  "Clean transportation",
  "Renewable energy integration",
  "Lower emissions",
  "Greener cities",
  "Job creation",
  "Technology transfer",
];

const founderHighlights = [
  "20+ years engineering experience",
  "Electrical engineering background",
  "Infrastructure projects",
  "Technology innovation",
  "Vision for Africa",
];

const cardAnim = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0 },
};

function SectionHeading({ label, title, text, light = false }) {
  return (
    <Reveal className="max-w-3xl">
      <span
        className={`mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${
          light
            ? "border-zinc-300 bg-zinc-100 text-zinc-700"
            : "border-lime-400/30 bg-lime-400/10 text-lime-300"
        }`}
      >
        {label}
      </span>
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-zinc-900" : "text-white"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-lg leading-8 ${light ? "text-zinc-600" : "text-zinc-300"}`}>{text}</p>
    </Reveal>
  );
}

export default function Home() {
  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative isolate min-h-[86vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Electric mobility infrastructure concept banner"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(2,6,23,0.93)_0%,rgba(2,6,23,0.8)_44%,rgba(2,6,23,0.55)_100%)]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <span className="mb-5 inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">
                Independent Concept Proposal by Ruvasgod Ghana Ltd
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                Powering the Future of Electric Mobility in Ghana
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
                Ruvasgod Ghana Ltd presents a strategic vision for introducing Gogoro&apos;s battery-swapping ecosystem to Ghana and West Africa.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#why-ghana"
                  className="inline-flex items-center justify-center rounded-full bg-lime-400 px-7 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
                >
                  Explore the Vision <IconArrow size={16} className="ml-2" />
                </a>
                <a
                  href={proposalDownload}
                  download
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3 font-semibold text-white transition hover:bg-white/20"
                >
                  Download Proposal
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="why-ghana" className="relative overflow-hidden bg-white py-20 text-zinc-900 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(163,230,53,0.22),transparent_42%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Ghana"
            title="Ghana is the strategic gateway into West Africa"
            text="A stable policy environment, expanding infrastructure and regional market access make Ghana a high-potential launch base for battery-swapping mobility."
            light
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyGhanaItems.map((item, index) => (
              <motion.div
                key={item}
                variants={cardAnim}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6"
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime-400/20 text-sm font-semibold text-lime-800">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Battery Swapping Ecosystem"
            title="A high-uptime mobility loop built for dense cities"
            text="The system is designed to keep riders moving while improving fleet productivity and predictability."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {ecosystemFlow.map((step, index) => (
              <motion.div
                key={step.title}
                variants={cardAnim}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{step.text}</p>
                {index < ecosystemFlow.length - 1 && (
                  <span className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 text-2xl text-lime-400 md:block">
                    ↓
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-zinc-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Benefits"
            title="Clear operational and environmental advantages"
            text="Battery swapping creates business value by reducing downtime, improving cost efficiency and supporting decarbonization goals."
            light
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefitItems.map((item, index) => (
              <motion.div
                key={item}
                variants={cardAnim}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-500/15 text-lime-700">
                    <IconCheck />
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-900">{item}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Commercial Mobility"
            title="Designed for real-world fleet and public sector use"
            text="The model supports both high-frequency private operators and mission-critical transport services."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mobilityApplications.map((item, index) => (
              <motion.div
                key={item}
                variants={cardAnim}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-zinc-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Ghana Expansion Roadmap"
            title="A phased rollout model for regional scale"
            text="Execution starts with a pilot and scales through major urban centers toward broader West African deployment."
            light
          />

          <div className="mt-12 rounded-4xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-5 md:gap-0">
              {roadmapItems.map((item, index) => (
                <motion.div
                  key={item}
                  variants={cardAnim}
                  initial="hidden"
                  whileInView="shown"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="relative rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-center md:mx-2"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Phase {index + 1}</div>
                  <div className="mt-2 text-lg font-semibold text-zinc-900">{item}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Sustainability"
            title="A mobility platform aligned with climate and economic goals"
            text="Battery-swapping infrastructure can help accelerate low-carbon transport and industrial capability growth in Ghana."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sustainabilityItems.map((item, index) => (
              <motion.div
                key={item}
                variants={cardAnim}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-zinc-100"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-zinc-900 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              label="About Ruvasgod Ghana Ltd"
              title="Engineering-led infrastructure for sustainable mobility"
              text="Ruvasgod Ghana Ltd is positioned as an engineering and infrastructure company focused on enabling electric mobility ecosystems through systems thinking, local delivery and strategic partnerships."
              light
            />
          </div>

          <Reveal className="rounded-4xl border border-zinc-200 bg-zinc-50 p-8">
            <h3 className="text-2xl font-semibold text-zinc-900">Founder</h3>
            <p className="mt-2 text-base text-zinc-600">Vasco Galley, Founder &amp; Managing Director</p>

            <div className="mt-6 flex h-44 w-full items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
              Portrait Placeholder
            </div>

            <ul className="mt-6 space-y-3">
              {founderHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-700">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-500/15 text-lime-700">
                    <IconCheck />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-4xl border border-lime-400/30 bg-linear-to-r from-zinc-900 to-zinc-950 p-8 sm:p-10">
              <span className="mb-4 inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">
                Strategic Proposal
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Independent proposal submitted to Gogoro Inc
              </h2>
              <p className="mt-4 max-w-4xl text-lg leading-8 text-zinc-300">
                This website accompanies a strategic partnership proposal prepared by Ruvasgod Ghana Ltd. It is an independent concept presentation and is not the official website of Gogoro Inc.
              </p>
              <p className="mt-3 max-w-4xl text-base leading-7 text-zinc-400">
                No partnership is currently implied or represented as concluded. The purpose of this concept is to communicate market potential, deployment strategy and execution readiness.
              </p>
              <div className="mt-8">
                <a
                  href={proposalDownload}
                  download
                  className="inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
                >
                  Download Proposal <IconArrow size={16} className="ml-2" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
