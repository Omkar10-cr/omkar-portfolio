import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-[3px] border-ink bg-neo-yellow font-mono text-sm font-bold shadow-hard-xs">
            O.
          </span>
          <span className="font-mono text-sm font-bold uppercase tracking-[0.22em]">
            Omkar<span className="text-neo-red">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink hover:underline hover:decoration-neo-red hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/resume"
            className="hidden items-center gap-1.5 border-[3px] border-ink bg-panel px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm sm:inline-flex"
          >
            Resume <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav className="border-t-[3px] border-ink bg-paper px-4 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b-2 border-ink/15 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink/80 last:border-b-0 hover:text-ink"
                >
                  {link.label}
                  <span className="text-neo-red">→</span>
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/resume"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 border-[3px] border-ink bg-panel px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] shadow-hard-xs"
          >
            Resume <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}