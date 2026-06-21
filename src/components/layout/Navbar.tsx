"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-void/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-sm tracking-wide text-text"
          onClick={() => setMenuOpen(false)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping bg-signal/60" />
            <span className="relative inline-flex h-2 w-2 bg-signal" />
          </span>
          pratham<span className="text-signal">.</span>vichare
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-wider text-text-dim transition-colors hover:text-signal"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 border border-line-bright px-3 py-1.5 font-mono text-[11px] tracking-wide text-text-dim sm:flex">
            <span className="h-1.5 w-1.5 bg-signal" />
            {profile.locationShort}
          </div>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center border border-line-bright text-text-dim md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-line bg-void/95 px-5 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3 font-mono text-sm tracking-wider text-text-dim transition-colors hover:text-signal"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 py-2 font-mono text-[11px] tracking-wide text-text-dim">
              <span className="h-1.5 w-1.5 bg-signal" />
              {profile.locationShort}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
