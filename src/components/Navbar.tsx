"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-[#0b0e12]/88 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-[#0b0e12]/60 backdrop-blur-sm border-b border-white/[0.05]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Monogram & Name */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#d4a35e]/50 bg-[#d4a35e]/10 font-mono text-xs font-semibold tracking-wider text-[#d4a35e] transition-colors group-hover:border-[#d4a35e] group-hover:bg-[#d4a35e]/20">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#f3f5f7]">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-widest text-[#66707d] uppercase sm:block">
              Structures & Mechanical
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-[#9ca6b2] transition-colors hover:text-[#f3f5f7]"
            >
              {item.label}
            </a>
          ))}
          <span className="h-4 w-px bg-white/[0.1]" aria-hidden="true" />
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 font-mono text-xs font-medium text-[#f3f5f7] transition-all hover:border-[#d4a35e]/60 hover:bg-[#d4a35e]/10 hover:text-[#d4a35e]"
          >
            Résumé
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded border border-white/[0.1] p-2 text-[#9ca6b2] hover:text-[#f3f5f7] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0b0e12]/95 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#9ca6b2] transition-colors hover:text-[#f3f5f7]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded border border-[#d4a35e]/40 bg-[#d4a35e]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#d4a35e]"
            >
              Download Résumé
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
