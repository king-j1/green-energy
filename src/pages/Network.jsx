import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import {
  IconSwap,
  IconBattery,
  IconApp,
  IconLeaf,
  IconArrow,
  IconPin,
} from "../components/Icons.jsx";
import { stations, stats, chargingImage } from "../data.js";

const points = [
  {
    icon: <IconBattery />,
    title: "Always charged",
    text: "Batteries are charged and health-checked at the station, so you only ever pick up a perfect one.",
  },
  {
    icon: <IconSwap />,
    title: "Swap in 6 seconds",
    text: "Open the dock, drop the old battery, take a fresh one. Faster than a fuel stop.",
  },
  {
    icon: <IconApp />,
    title: "Find stations live",
    text: "The app shows real-time battery availability at every GoStation near you.",
  },
  {
    icon: <IconLeaf />,
    title: "Smarter for the grid",
    text: "Stations charge off-peak and balance demand, making the whole network cleaner.",
  },
];

export default function Network() {
  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.16),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              GoStation network
            </span>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Power is everywhere you ride
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-400 sm:text-xl">
              A growing network of battery-swap stations across Ghana keeps you moving. No cables, no charging time — just swap and go.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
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
              How it works
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Charging, reinvented
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              Owning an electric scooter shouldn&apos;t mean planning your day around a charger. The network does the charging for you.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/80 p-6 shadow-lg shadow-black/20">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10 text-lime-400">
                    {p.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8 shadow-2xl shadow-black/20">
              <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
                Coverage
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Stations across Ghana
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-400">
                We&apos;re expanding fast. Here&apos;s where you can swap today — with new GoStations going live every month.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300 sm:text-base">
                {stations.map((c) => (
                  <li key={c.city} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime-400/10 text-lime-400">
                      <IconPin size={14} />
                    </span>
                    {c.city} — {c.count} stations
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img src={chargingImage} alt="Battery being charged at a swap station" className="h-full w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl shadow-black/20" />
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-6 py-10 text-center shadow-2xl shadow-black/20 sm:px-8 lg:px-10">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Join the swap network today
              </h2>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
              >
                Get started <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
