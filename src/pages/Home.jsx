import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import {
  IconBolt,
  IconSwap,
  IconLeaf,
  IconApp,
  IconShield,
  IconGauge,
  IconArrow,
  IconCheck,
} from "../components/Icons.jsx";

import {
  scooters,
  reviews,
  stats,
  heroImage,
  heroVideo,
  electricVideo,
} from "../data.js";

const features = [
  {
    icon: <IconSwap />,
    title: "6-second battery swap",
    text: "Pull in, swap a depleted battery for a fully charged one, and ride off. No waiting, no cables.",
  },
  {
    icon: <IconBolt />,
    title: "Instant electric torque",
    text: "Smart motors deliver smooth, silent acceleration the moment you twist the throttle.",
  },
  {
    icon: <IconApp />,
    title: "Connected app",
    text: "Track range, find the nearest station, lock your scooter and get ride insights in real time.",
  },
  {
    icon: <IconLeaf />,
    title: "Zero tailpipe emissions",
    text: "Every ride replaces petrol with clean energy, cutting cost and carbon at the same time.",
  },
  {
    icon: <IconShield />,
    title: "Swappable, safe batteries",
    text: "Aerospace-grade cells, IP-rated and monitored 24/7 across the entire network.",
  },
  {
    icon: <IconGauge />,
    title: "Built for the city",
    text: "Lightweight frames and tight turning made for real streets, real traffic, real commutes.",
  },
];

const steps = [
  {
    n: "01",
    title: "Ride electric",
    text: "Choose your scooter and ride silent, smooth and emission-free across the city.",
  },
  {
    n: "02",
    title: "Run low? Swap.",
    text: "Roll into any GoStation, swap your battery in seconds, and you're instantly back to full.",
  },
  {
    n: "03",
    title: "Never charge at home",
    text: "Forget overnight charging. The network keeps you powered wherever you are.",
  },
];

export default function Home() {
  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative isolate min-h-[82vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroImage}
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.9)_0%,rgba(2,6,23,0.7)_45%,rgba(2,6,23,0.45)_100%)]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <span className="mb-4 inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
                Smart electric mobility · Ghana
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
                Ride electric. <span className="text-lime-400">Swap</span> in seconds.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300 sm:text-xl">
                Smart electric scooters powered by battery swapping, designed for fast city movement and zero-fuss rides.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/scooters"
                  className="inline-flex items-center justify-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
                >
                  Explore scooters <IconArrow size={16} className="ml-2" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Book a test ride
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-zinc-950 py-20 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.16),transparent_42%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              Why xy.com
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A smarter way to move
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              Everything about the ride is rethought — from how you power up to how it feels on the road.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 backdrop-blur-sm transition hover:-translate-y-1 hover:border-lime-400/40">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10 text-lime-400">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 shadow-2xl shadow-black/30">
            <img
              src={scooters[1].img}
              alt="Pulse X performance scooter"
              className="h-full w-full object-cover"
            />
          </Reveal>

          <Reveal className="flex flex-col justify-center" delay={120}>
            <span className="mb-4 inline-flex w-fit rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              The machine
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Performance you can feel
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              A featherweight frame, instant torque and adaptive ride modes make every commute effortless and every weekend ride a thrill.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-300 sm:text-base">
              <li className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-400/15 text-lime-400">
                  <IconCheck />
                </span>
                Up to 170 km of range on a single swap
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-400/15 text-lime-400">
                  <IconCheck />
                </span>
                Smart dash with turn-by-turn navigation
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-400/15 text-lime-400">
                  <IconCheck />
                </span>
                Keyless unlock straight from your phone
              </li>
            </ul>
            <div className="mt-8">
              <Link
                to="/scooters"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                See all models <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              The network
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How battery swapping works
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              Forget charging. Our GoStation network keeps a fully charged battery waiting for you, all over the city.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-7 shadow-lg shadow-black/20">
                  <div className="mb-5 text-3xl font-black text-lime-400">{s.n}</div>
                  <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 grid gap-4 rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 sm:grid-cols-3 sm:p-8">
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

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-950/80 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              The line-up
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Find your ride
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              From nimble city commuters to long-range flagships.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {scooters.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={i * 80}>
                <article className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950 shadow-xl shadow-black/20">
                  <div className="bg-zinc-900 p-4">
                    <img src={s.img} alt={s.name} className="h-48 w-full rounded-[1.25rem] object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-medium text-lime-300">
                      {s.tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold text-white">{s.name}</h3>
                    <div className="mt-3 text-lg font-semibold text-lime-400">{s.price}</div>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-white/5 p-3">
                        <div className="text-lg font-semibold text-white">{s.range}</div>
                        <div className="mt-1 text-zinc-400">Range</div>
                      </div>
                      <div className="rounded-2xl bg-white/5 p-3">
                        <div className="text-lg font-semibold text-white">{s.top}</div>
                        <div className="mt-1 text-zinc-400">Top speed</div>
                      </div>
                    </div>
                    <Link
                      to="/scooters"
                      className="mt-6 inline-flex items-center rounded-full bg-white px-5 py-3 font-semibold text-zinc-950 transition hover:bg-zinc-100"
                    >
                      View details <IconArrow size={16} className="ml-2" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 text-center">
              <Link
                to="/scooters"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                See the full line-up <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
              Loved by riders
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What our riders say
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {reviews.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/70 p-6 shadow-lg shadow-black/20">
                  <div className="text-lg text-lime-400">{"★".repeat(r.rating)}</div>
                  <p className="mt-4 text-base leading-8 text-zinc-300">“{r.text}”</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-400/15 text-lg font-semibold text-lime-300">
                      {r.name.charAt(0)}
                    </span>
                    <div>
                      <div className="font-semibold text-white">{r.name}</div>
                      <div className="text-sm text-zinc-400">{r.location}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-6 py-10 shadow-2xl shadow-black/20 sm:px-8 lg:flex lg:items-center lg:justify-between lg:px-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to ride the future?
                </h2>
                <p className="mt-3 text-lg text-zinc-400">
                  Book your free test ride and discover how effortless electric commuting can feel.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300 lg:mt-0"
              >
                Book your free test ride <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
