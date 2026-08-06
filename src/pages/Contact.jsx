import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import {
  IconPin,
  IconMail,
  IconPhone,
  IconClock,
  IconCheck,
} from "../components/Icons.jsx";
import { reviews, scooters } from "../data.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  model: "",
  location: "",
  date: "",
  time: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
    setSubmitted(false);
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      er.email = "Enter a valid email";
    if (!form.phone.trim()) er.phone = "Please enter a phone number";
    if (!form.model) er.model = "Select a scooter";
    if (!form.date) er.date = "Pick a preferred date";
    if (!form.time) er.time = "Pick a preferred time";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  return (
    <div className="bg-zinc-950 text-white">
      <section className="relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.16),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              Book your appointment
            </span>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Book a free test ride
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-400 sm:text-xl">
              Pick a scooter, choose a time, and ride one yourself. Our team will confirm your appointment and walk you through the swap network.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-zinc-900/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <form className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-6 shadow-2xl shadow-black/20 sm:p-8" onSubmit={onSubmit} noValidate>
                {submitted && (
                  <div className="mb-6 flex items-center gap-3 rounded-2xl border border-lime-400/30 bg-lime-400/10 px-4 py-3 text-sm text-lime-300">
                    <IconCheck size={18} />
                    Thank you! Your test-ride appointment has been received — we&apos;ll confirm shortly.
                  </div>
                )}

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">Full name</label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.name ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                      placeholder="e.g. Ama Mensah"
                    />
                    {errors.name && <div className="mt-2 text-sm text-red-400">{errors.name}</div>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.email ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                      placeholder="you@email.com"
                    />
                    {errors.email && <div className="mt-2 text-sm text-red-400">{errors.email}</div>}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-300">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.phone ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                      placeholder="+233 ..."
                    />
                    {errors.phone && <div className="mt-2 text-sm text-red-400">{errors.phone}</div>}
                  </div>
                  <div>
                    <label htmlFor="model" className="mb-2 block text-sm font-medium text-zinc-300">Scooter</label>
                    <select
                      id="model"
                      name="model"
                      value={form.model}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.model ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                    >
                      <option value="">Select a scooter</option>
                      {scooters.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    {errors.model && <div className="mt-2 text-sm text-red-400">{errors.model}</div>}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="location" className="mb-2 block text-sm font-medium text-zinc-300">Preferred location</label>
                  <input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={update}
                    className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-lime-400"
                    placeholder="e.g. Accra showroom"
                  />
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="date" className="mb-2 block text-sm font-medium text-zinc-300">Preferred date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.date ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                    />
                    {errors.date && <div className="mt-2 text-sm text-red-400">{errors.date}</div>}
                  </div>
                  <div>
                    <label htmlFor="time" className="mb-2 block text-sm font-medium text-zinc-300">Preferred time</label>
                    <input
                      id="time"
                      name="time"
                      type="time"
                      value={form.time}
                      onChange={update}
                      className={`w-full rounded-2xl border bg-zinc-900 px-4 py-3 text-white outline-none transition ${errors.time ? "border-red-400" : "border-white/10 focus:border-lime-400"}`}
                    />
                    {errors.time && <div className="mt-2 text-sm text-red-400">{errors.time}</div>}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-300">Message (optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={update}
                    className="min-h-32 w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-lime-400"
                    placeholder="Tell us anything we should know..."
                  />
                </div>

                <button type="submit" className="mt-8 inline-flex items-center rounded-full bg-lime-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300">
                  Request appointment
                </button>
              </form>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-6 shadow-2xl shadow-black/20 sm:p-8">
                <h2 className="text-2xl font-semibold text-white">Visit our showroom</h2>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400/10 text-lime-400"><IconPin /></span>
                    <div>
                      <div className="font-semibold text-white">Visit us</div>
                      <div className="text-sm text-zinc-400">Independence Ave, Accra, Ghana</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400/10 text-lime-400"><IconPhone /></span>
                    <div>
                      <div className="font-semibold text-white">Call us</div>
                      <div className="text-sm text-zinc-400">+233 24 244 5665</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400/10 text-lime-400"><IconMail /></span>
                    <div>
                      <div className="font-semibold text-white">Email</div>
                      <div className="text-sm text-zinc-400">vascogalley@yahoo.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400/10 text-lime-400"><IconClock /></span>
                    <div>
                      <div className="font-semibold text-white">Open hours</div>
                      <div className="text-sm text-zinc-400">Mon–Sat · 8:00 – 18:00</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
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
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 60}>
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
    </div>
  );
}
