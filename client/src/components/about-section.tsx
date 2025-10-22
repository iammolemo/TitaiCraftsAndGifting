import { Gem, Palette, Handshake } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 bg-card dark:bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="gold-line mx-auto mb-6"></div>
          <h2 className="section-title text-4xl md:text-5xl text-foreground mb-6">Our Philosophy</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Titai Crafts & Gifting, we believe that every milestone deserves recognition, and every achievement 
            merits celebration. We specialize in creating bespoke corporate gift packages that reflect your company's 
            values and appreciation for dedicated employees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Quality */}
          <div className="text-center">
            <div className="inline-block mb-4">
              <Gem className="w-12 h-12 icon-gold" />
            </div>
            <h3 className="section-title text-2xl text-foreground mb-3">Premium Quality</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every item is carefully selected to ensure the highest standards of quality and elegance.
            </p>
          </div>

          {/* Customization */}
          <div className="text-center">
            <div className="inline-block mb-4">
              <Palette className="w-12 h-12 icon-gold" />
            </div>
            <h3 className="section-title text-2xl text-foreground mb-3">Tailored Solutions</h3>
            <p className="text-muted-foreground leading-relaxed">
              Customizable packages designed to match your company's identity and budget requirements.
            </p>
          </div>

          {/* Service */}
          <div className="text-center">
            <div className="inline-block mb-4">
              <Handshake className="w-12 h-12 icon-gold" />
            </div>
            <h3 className="section-title text-2xl text-foreground mb-3">Dedicated Service</h3>
            <p className="text-muted-foreground leading-relaxed">
              Personal attention to every detail, ensuring timely delivery and impeccable presentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
