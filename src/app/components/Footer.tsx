export function Footer() {
  return (
    <footer className="bg-espresso text-cream/60 border-t border-cream/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="w-6 h-6 text-caramel"
                viewBox="0 0 32 32"
                fill="none"
              >
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M10 20c0-4 2.5-8 6-10 3.5 2 6 6 6 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-display text-lg font-bold text-cream">
                Bloom Coffee
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Specialty coffee roasters crafting exceptional single-origin
              beans since [DEMO].
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-cream text-sm mb-3">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#pricing" className="hover:text-caramel transition-colors">All Coffee</a></li>
              <li><a href="#pricing" className="hover:text-caramel transition-colors">Subscriptions</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Equipment</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cream text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-caramel transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cream text-sm mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-caramel transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-caramel transition-colors">Returns</a></li>
              <li><a href="#cta" className="hover:text-caramel transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; 2026 Bloom Coffee. This is a fictional demo project by{" "}
            <a
              href="https://smve.cloud"
              className="text-caramel hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              SMVE Web Dev
            </a>
            .
          </p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-caramel transition-colors">Privacy</a>
            <a href="#" className="hover:text-caramel transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
