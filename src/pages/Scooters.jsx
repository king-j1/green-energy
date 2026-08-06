import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { IconArrow } from "../components/Icons.jsx";
import { scooters } from "../data.js";

const categories = ["All", "City", "Performance", "Business", "Adventure"];

export default function Scooters() {
  const [filter, setFilter] = useState("All");
  const list = useMemo(
    () =>
      filter === "All" ? scooters : scooters.filter((s) => s.tag === filter),
    [filter]
  );

  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.16),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              The line-up
            </span>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Scooters engineered for the swap era
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-400 sm:text-xl">
              Every model runs on the same swappable battery network — pick the ride that fits your life, from daily commutes to long-range adventures.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <button
                key={c}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${filter === c ? "border-lime-400 bg-lime-400 text-zinc-950" : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {list.map((s, i) => (
              <Reveal key={s.id} delay={i * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/95 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-lime-400/25">
                  <div className="aspect-4/3 overflow-hidden bg-zinc-900">
                    <img
                      src={s.img}
                      alt={s.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex grow flex-col p-6">
                    <span className="inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-medium text-lime-300">
                      {s.tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold text-white">{s.name}</h3>
                    <div className="mt-3 text-lg font-semibold text-lime-400">{s.price}</div>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">{s.blurb}</p>
                    <div className="mt-6 grid grid-cols-3 gap-2.5 text-sm">
                      <div className="rounded-xl bg-white/5 p-3">
                        <div className="text-lg font-semibold text-white">{s.range}</div>
                        <div className="mt-1 text-zinc-400">Range</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3">
                        <div className="text-lg font-semibold text-white">{s.top}</div>
                        <div className="mt-1 text-zinc-400">Top speed</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3">
                        <div className="text-lg font-semibold text-white">{s.charge}</div>
                        <div className="mt-1 text-zinc-400">Recharge</div>
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      className="mt-6 inline-flex w-fit items-center rounded-full bg-white px-5 py-3 font-semibold text-zinc-950 transition hover:bg-zinc-100"
                    >
                      Book a test ride <IconArrow size={16} className="ml-2" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-4xl border border-white/10 bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-6 py-10 text-center shadow-2xl shadow-black/20 sm:px-8 lg:px-10">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Not sure which model is right for you?
              </h2>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
              >
                Talk to our team <IconArrow size={16} className="ml-2" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
