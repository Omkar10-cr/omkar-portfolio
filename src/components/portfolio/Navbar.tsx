import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Pixel Code", href: "#freelancing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="glass-strong mx-auto flex h-14 max-w-6xl items-center justify-between rounded-xl px-5">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5" aria-label="Omkar Naik, back to the top">
          <img
            src="/omkar-monogram.png"
            alt=""
            width={44}
            height={30}
            className="h-[27px] w-auto"
          />
          <span className="font-mono text-sm font-semibold tracking-[0.18em] text-ink">
            Omkar<span className="text-neon">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-mist transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/resume"
            className="hidden min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-neon/70 hover:text-neon sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close the navigation menu" : "Open the navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-ink lg:hidden"
          >
            {open ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Main navigation"
          className="glass-strong mx-auto mt-2 max-w-6xl rounded-xl px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-white/8 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink last:border-b-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/resume"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink"
          >
            Resume
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}