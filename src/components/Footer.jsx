import { Link } from "react-router-dom";
import {
  IconPin,
  IconMail,
  IconPhone,
  IconTwitter,
} from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <Link to="/" className="flex items-center text-lg font-semibold tracking-tight text-white">
              <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-full bg-lime-400 font-black text-zinc-950">
                R
              </span>
              Ruvasgod <span className="text-lime-400">Ghana Ltd</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-zinc-400">
              Independent concept website accompanying a strategic proposal for introducing battery-swapping electric mobility infrastructure in Ghana and West Africa.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Explore</h5>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <Link to="/" className="block hover:text-white">Homepage</Link>
              <Link to="/network" className="block hover:text-white">Battery Swap Concept</Link>
              <Link to="/about" className="block hover:text-white">About</Link>
              <Link to="/contact" className="block hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Proposal</h5>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <a href="/Ruvasgod-Ghana-Gogoro-Strategic-Proposal.txt" download className="block hover:text-white">Download Proposal</a>
              <Link to="/" className="block hover:text-white">Strategic Vision</Link>
              <Link to="/contact" className="block hover:text-white">Partnership Contact</Link>
              <a href="mailto:partnerships@ruvasgod.com" className="block hover:text-white">Proposal Email</a>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Get in touch</h5>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <a href="tel:+233302000000" className="flex items-center gap-2 hover:text-white">
                <IconPhone size={16} /> +233 24 244 5665
              </a>
              <a href="mailto:partnerships@ruvasgod.com" className="flex items-center gap-2 hover:text-white">
                <IconMail size={16} /> vascogalley@yahoo.com
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-white">
                <IconPin size={16} /> Accra, Ghana
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 rounded-2xl border border-lime-400/20 bg-lime-400/5 px-4 py-3 text-xs leading-6 text-zinc-400">
          This website is an independent proposal concept by Ruvasgod Ghana Ltd. It is not an official Gogoro Inc website and does not represent an existing partnership.
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Ruvasgod Ghana Ltd. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-3">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="LinkedIn">
              in
            </a>
            <a href="https://github.com/king-j1/green-energy" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="GitHub">
              GH
            </a>
            <a href="mailto:partnerships@ruvasgod.com" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="Email">
              <IconMail size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="Twitter">
              <IconTwitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
