const testimonials = [
  {
    quote:
      "The Ethiopian Yirgacheffe from Bloom completely changed my morning routine. The floral notes are unlike anything I've had from a subscription service.",
    author: "[PLACEHOLDER — Demo Reviewer]",
    role: "Coffee Enthusiast",
    initials: "PR",
  },
  {
    quote:
      "I've tried a dozen coffee subscriptions. Bloom is the only one where every single bag has been exceptional. Their consistency is remarkable.",
    author: "[PLACEHOLDER — Demo Reviewer]",
    role: "Home Barista",
    initials: "JM",
  },
  {
    quote:
      "The brew guides that come with each bag are a game changer. I'm getting cafe-quality pour-overs at home now. Worth every penny.",
    author: "[PLACEHOLDER — Demo Reviewer]",
    role: "Weekend Brewer",
    initials: "SK",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-espresso">
            What our community says
          </h2>
          <p className="mt-4 text-sm text-mocha/50 italic">
            Note: These are placeholder testimonials for this demo project.
            Real reviews would appear here.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.initials}
              className="p-6 bg-white rounded-2xl border border-foam"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-caramel"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm text-mocha/80 leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-foam flex items-center justify-center">
                  <span className="text-xs font-semibold text-mocha">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-espresso">
                    {t.author}
                  </div>
                  <div className="text-xs text-mocha/50">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
