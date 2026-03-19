"use client";

import { useState, type FormEvent } from "react";

export function CTA() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="cta"
      className="py-20 sm:py-28 bg-espresso text-cream relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-mocha/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-caramel/10 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Ready to taste the difference?
          </h2>
          <p className="mt-4 text-lg text-cream/70 max-w-xl mx-auto">
            Join our mailing list for early access to new origins, exclusive
            offers, and brewing tips from our roasters.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-md mx-auto text-center p-8 bg-white/10 rounded-2xl backdrop-blur-sm">
            <div className="w-16 h-16 mx-auto mb-4 bg-sage/20 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-sage"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold">
              Welcome to the Bloom community!
            </h3>
            <p className="mt-2 text-cream/70 text-sm">
              (This is a demo — no data was actually submitted.)
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5 bg-white/10 border border-cream/20 rounded-full text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-caramel focus:border-transparent text-sm"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-caramel text-white font-semibold rounded-full hover:bg-latte transition-colors text-sm whitespace-nowrap"
            >
              Get Started
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-xs text-cream/40">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
