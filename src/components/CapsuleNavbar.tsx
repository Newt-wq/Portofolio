"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function CapsuleNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`rin-nav ${isScrolled ? "is-scrolled" : ""}`}>
        <a href="#" className="rin-nav-brand">
          {portfolioData.brand}
        </a>

        <nav className="hidden md:flex">
          <ul className="rin-nav-links">
            {portfolioData.navbar.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rin-nav-end">
          <a href={portfolioData.navbar.cta.href} className="rin-nav-cta hidden md:inline-flex">
            {portfolioData.navbar.cta.label}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label="Buka menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-4 top-[72px] z-[99] mx-auto max-w-sm rounded-2xl border border-[#0b10261f] bg-white/95 p-4 shadow-xl backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1.5">
            {portfolioData.navbar.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0b1026] hover:bg-[#eef3f4]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={portfolioData.navbar.cta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0b1026] px-4 py-2.5 text-sm font-medium text-white"
            >
              {portfolioData.navbar.cta.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
