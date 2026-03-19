const plans = [
  {
    name: "The Explorer",
    price: "16",
    interval: "bag",
    description: "Perfect for trying new origins",
    features: [
      "250g single-origin bag",
      "Tasting notes card",
      "Brew guide included",
      "Free shipping over $40",
    ],
    cta: "Start Exploring",
    popular: false,
  },
  {
    name: "The Ritual",
    price: "42",
    interval: "month",
    description: "Your monthly coffee subscription",
    features: [
      "2 x 250g bags monthly",
      "Rotating seasonal origins",
      "Early access to limited lots",
      "Free shipping always",
      "Pause or cancel anytime",
    ],
    cta: "Subscribe Now",
    popular: true,
  },
  {
    name: "The Connoisseur",
    price: "78",
    interval: "month",
    description: "For the dedicated coffee lover",
    features: [
      "4 x 250g bags monthly",
      "Rare micro-lot access",
      "Exclusive tasting events",
      "Free shipping always",
      "Personal brew consultations",
      "10% off all equipment",
    ],
    cta: "Go Connoisseur",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-foam">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-espresso">
            Find your perfect brew
          </h2>
          <p className="mt-4 text-lg text-mocha/70">
            Whether you&apos;re a casual sipper or a daily devotee, we have a plan
            that fits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-2xl transition-all duration-300 ${
                plan.popular
                  ? "bg-espresso text-cream shadow-2xl shadow-espresso/20 scale-[1.02] md:scale-105"
                  : "bg-white border border-foam hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-caramel text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`font-display text-xl font-bold ${
                    plan.popular ? "text-cream" : "text-espresso"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-1 text-sm ${
                    plan.popular ? "text-cream/70" : "text-mocha/60"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span
                  className={`font-display text-4xl font-bold ${
                    plan.popular ? "text-cream" : "text-espresso"
                  }`}
                >
                  ${plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.popular ? "text-cream/60" : "text-mocha/50"
                  }`}
                >
                  /{plan.interval}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? "text-caramel" : "text-sage"
                      }`}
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
                    <span
                      className={
                        plan.popular ? "text-cream/90" : "text-mocha/70"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block text-center px-6 py-3 rounded-full font-semibold text-sm transition-colors ${
                  plan.popular
                    ? "bg-caramel text-white hover:bg-latte"
                    : "bg-espresso text-cream hover:bg-mocha"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
