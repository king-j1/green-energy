import { Link } from "react-router-dom";
import {
  IconPin,
  IconMail,
  IconPhone,
  IconInstagram,
  IconFacebook,
  IconTwitter,
  IconTikTok,
} from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <Link to="/" className="flex items-center text-lg font-semibold tracking-tight text-white">
              <span className="mr-2 flex h-9 w-9 items-center justify-center rounded-full bg-lime-400 font-black text-zinc-950">
                x
              </span>
              xy<span className="text-lime-400">.com</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-zinc-400">
              Smart electric scooters and a city-wide battery-swapping network. Ride electric, swap in seconds, and move Ghana toward a cleaner future.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Explore</h5>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <Link to="/scooters" className="block hover:text-white">Scooters</Link>
              <Link to="/network" className="block hover:text-white">Battery Swap</Link>
              <Link to="/about" className="block hover:text-white">About</Link>
              <Link to="/contact" className="block hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Support</h5>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <Link to="/contact" className="block hover:text-white">Book a test ride</Link>
              <Link to="/network" className="block hover:text-white">Find a station</Link>
              <Link to="/contact" className="block hover:text-white">Service centres</Link>
              <Link to="/contact" className="block hover:text-white">Warranty</Link>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">Get in touch</h5>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <a href="tel:+233500000000" className="flex items-center gap-2 hover:text-white">
                <IconPhone size={16} /> +233 50 000 0000
              </a>
              <a href="mailto:hello@xy.com" className="flex items-center gap-2 hover:text-white">
                <IconMail size={16} /> hello@xy.com
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-white">
                <IconPin size={16} /> Accra, Ghana
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} xy.com. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-3">
            <a href="https://www.instagram.com/xycom/" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="Instagram">
              <IconInstagram size={18} />
            </a>
            <a href="https://www.facebook.com/xycom" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="Facebook">
              <IconFacebook size={18} />
            </a>
            <a href="https://www.tiktok.com/@xycom" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="TikTok">
              <IconTikTok size={18} />
            </a>
            <a href="https://twitter.com/xycom" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-400/40 hover:text-lime-300" aria-label="Twitter">
              <IconTwitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
