"use client";

import { useState } from "react";

const links = [
  { label: "Our Story", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#cta" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-foam">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-caramel"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
              <path
                d="M10 20c0-4 2.5-8 6-10 3.5 2 6 6 6 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 18c0-2.5 1.2-5 3-6.5 1.8 1.5 3 4 3 6.5"
                fill="currentColor"
                opacity="0.3"
              />
            </svg>
            <span className="font-display text-xl font-bold tracking-tight text-espresso">
              Bloom Coffee
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-mocha hover:text-caramel transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              className="inline-flex items-center px-5 py-2.5 bg-caramel text-white text-sm font-semibold rounded-full hover:bg-latte transition-colors"
            >
              Order Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-mocha"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-mocha hover:text-caramel transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="block mx-3 text-center px-5 py-2.5 bg-caramel text-white text-sm font-semibold rounded-full hover:bg-latte transition-colors"
            >
              Order Now
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
