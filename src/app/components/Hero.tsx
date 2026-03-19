export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-foam to-cream" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/60 rounded-full border border-latte/30 mb-8">
            <span className="w-2 h-2 bg-sage rounded-full animate-pulse" />
            <span className="text-xs font-medium text-mocha tracking-wide uppercase">
              Small-batch roasted weekly
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-espresso leading-tight tracking-tight">
            Coffee that blooms
            <br />
            <span className="text-caramel">with every pour</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-mocha/80 max-w-xl mx-auto leading-relaxed">
            Single-origin beans sourced from sustainable farms, hand-roasted in
            small batches, and delivered fresh to your door within 48 hours of
            roasting.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-espresso text-cream text-base font-semibold rounded-full hover:bg-mocha transition-colors"
            >
              Shop Beans
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-white text-espresso text-base font-semibold rounded-full border border-espresso/10 hover:border-espresso/30 transition-colors"
            >
              Our Story
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
            {[
              { value: "12+", label: "Origins" },
              { value: "48hr", label: "Fresh delivery" },
              { value: "100%", label: "Sustainable" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl sm:text-3xl font-bold text-caramel">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-mocha/60 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative h-16 -mb-1">
        <svg
          className="absolute bottom-0 w-full h-16 text-cream"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" />
        </svg>
      </div>
    </section>
  );
}
