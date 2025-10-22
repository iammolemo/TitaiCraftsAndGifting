export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="brand-name text-5xl md:text-7xl font-semibold text-primary mb-4">
            TITAI
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide">
            CRAFTS & GIFTING
          </p>
        </div>

        <div className="gold-line mx-auto mb-8"></div>

        {/* Tagline */}
        <h2 className="section-title text-3xl md:text-5xl text-foreground mb-6 leading-tight">
          Elevate Corporate Appreciation<br />Through Thoughtful Gifting
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          Curated gift packages designed to honor excellence, celebrate achievements, and strengthen corporate bonds. 
          Where sophistication meets gratitude.
        </p>

        <a 
          href="#packages" 
          className="inline-block bg-primary text-primary-foreground px-12 py-4 rounded-sm text-lg font-medium hover:bg-primary/90 transition-all hover:shadow-lg"
          data-testid="button-explore-collections"
        >
          Explore Collections
        </a>
      </div>
    </section>
  );
}
