import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import {
  IconLeaf,
  IconBolt,
  IconShield,
  IconSwap,
  IconArrow,
} from "../components/Icons.jsx";
import { team, stats } from "../data.js";

const values = [
  {
    icon: <IconLeaf />,
    title: "Cleaner cities",
    text: "We exist to take petrol two-wheelers off the road and give Ghana cleaner air.",
  },
  {
    icon: <IconSwap />,
    title: "Access for all",
    text: "Swappable batteries make electric riding affordable — no expensive home charging needed.",
  },
  {
    icon: <IconBolt />,
    title: "Relentless innovation",
    text: "We design our scooters, batteries and stations together as one smart system.",
  },
  {
    icon: <IconShield />,
    title: "Safety first",
    text: "Every battery and station is monitored and certified to the highest standards.",
  },
];

export default function About() {
  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.16),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              Our story
            </span>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              We&apos;re electrifying how Ghana moves
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-400 sm:text-xl">
              xy.com was founded on a simple belief: getting around your city should be clean, affordable and effortless. So we built the scooters and the network to make it real.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-zinc-950/70 p-8 shadow-2xl shadow-black/20">
              <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
                Why we started
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From fuel queues to six-second swaps
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-400">
                Millions of riders depend on two-wheelers every day — but petrol is dirty, costly and unpredictable. We saw a better way: pair smart electric scooters with a network of battery-swap stations so riders never wait to recharge.
              </p>
              <p className="mt-4 text-lg leading-8 text-zinc-400">
                Today we&apos;re building that future across Ghana, one neighbourhood, one station and one rider at a time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <img
              src="/img/elec bike speed .jpg"
              alt="Electric rider on a city street"
              className="h-full w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl shadow-black/20"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              What we stand for
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our values
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/80 p-6 shadow-lg shadow-black/20">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10 text-lime-400">
                    {v.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              By the numbers
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Momentum you can measure
            </h2>
          </Reveal>
          <Reveal>
            <div className="mt-12 grid gap-4 rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-black/20 px-4 py-5 text-center">
                  <div className="text-3xl font-black text-white sm:text-4xl">{s.num}</div>
                  <div className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              The team
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built by people who ride
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 70}>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/80 p-6 text-center shadow-lg shadow-black/20">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-400/15 text-xl font-semibold text-lime-300">
                    {m.initials}
                  </div>
                  <h4 className="mt-5 text-xl font-semibold text-white">{m.name}</h4>
                  <div className="mt-2 text-sm text-zinc-400">{m.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-6 py-10 text-center shadow-2xl shadow-black/20 sm:px-8 lg:px-10">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Come ride the future with us
              </h2>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
              >
                Book a test ride <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
