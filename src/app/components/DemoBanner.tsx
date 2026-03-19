export function DemoBanner() {
  return (
    <div className="bg-espresso text-cream text-center py-2 px-4 text-sm">
      <span className="font-semibold">Demo Project</span> — This is a fictional
      brand built by{" "}
      <a
        href="https://smve.cloud"
        className="underline hover:text-caramel transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        SMVE Web Dev
      </a>{" "}
      to showcase our web development capabilities.
    </div>
  );
}
