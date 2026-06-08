"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const SECTIONS = [
  { href: "#subjects", label: "Subjects" },
  { href: "#how-i-teach", label: "How I Teach" },
  { href: "#about", label: "About" },
  { href: "/tools", label: "Tools" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? "bg-[var(--bg)]/85 backdrop-blur border-b hairline"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="serif text-xl font-medium tracking-tight flex items-center gap-2"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--warm)]" />
          Sagar Mohanty
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[var(--ink-soft)]">
          {SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="hover:text-[var(--ink)] transition"
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#book"
            className="btn-primary text-sm hidden sm:inline-flex"
          >
            Book a trial →
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 rounded-md hover:bg-[var(--accent-soft)]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t hairline bg-[var(--bg)]">
          <div className="px-5 py-4 flex flex-col gap-3">
            {SECTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[var(--ink-soft)]"
              >
                {s.label}
              </Link>
            ))}
            <Link href="#book" className="btn-primary text-sm w-fit">Book a trial →</Link>
          </div>
        </div>
      )}
    </header>
  );
}
