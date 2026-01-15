import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700">
              <span className="text-sm font-semibold">AY</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Archana Yogi
              </p>
              <p className="text-xs text-slate-500">
                Psychologist & Mental Wellness Expert
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-slate-700 sm:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-primary-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-primary-200 hover:text-primary-800 sm:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span className="text-base leading-none">☰</span>
            <span>Menu</span>
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-2 pb-3 text-sm font-medium text-slate-700 sm:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 hover:bg-primary-50 hover:text-primary-800"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
