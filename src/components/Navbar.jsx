import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { IconMenu, IconClose, IconArrow } from "./Icons.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/scooters", label: "Scooters" },
  { to: "/network", label: "Battery Swap" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`sticky top-0 z-50 border-b transition ${scrolled ? "border-white/10 bg-zinc-950/90 backdrop-blur" : "border-transparent bg-zinc-950/70"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center text-lg font-semibold tracking-tight text-white" aria-label="Ruvasgod Ghana Ltd home">
          <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-full bg-lime-400 font-black text-zinc-950">
            R
          </span>
          <span>
            Ruvasgod <span className="text-lime-400">Ghana Ltd</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "text-white" : "hover:text-white")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="/Ruvasgod-Ghana-Gogoro-Strategic-Proposal.txt" download className="hidden items-center rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-lime-300 md:inline-flex">
            Download Proposal <IconArrow size={16} className="ml-2" />
          </a>
          <Link to="/contact" className="hidden items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 md:inline-flex">
            Contact
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-zinc-950/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) => `rounded-2xl px-3 py-2 text-sm font-medium ${isActive ? "bg-lime-400/10 text-lime-300" : "text-zinc-300 hover:bg-white/5 hover:text-white"}`}
              >
                {l.label}
              </NavLink>
            ))}
            <a href="/Ruvasgod-Ghana-Gogoro-Strategic-Proposal.txt" download className="mt-2 inline-flex items-center justify-center rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-950">
              Download Proposal <IconArrow size={16} className="ml-2" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
