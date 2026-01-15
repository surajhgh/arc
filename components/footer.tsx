import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-medium text-slate-700">
            Archana Yogi – Psychologist & Mental Health Expert
          </p>
          <p className="text-xs">
            Supporting individuals with compassionate, evidence-based mental health care.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <nav className="flex gap-3">
            <Link href="/" className="hover:text-primary-700">
              Home
            </Link>
            <Link href="/about" className="hover:text-primary-700">
              About
            </Link>
            <Link href="/blog" className="hover:text-primary-700">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-primary-700">
              Contact
            </Link>
          </nav>
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-slate-400">© {year} All rights reserved.</span>
            <a
              href="https://navatechmedia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-slate-400 transition hover:text-primary-700"
            >
              Designed by Navatech Media
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

