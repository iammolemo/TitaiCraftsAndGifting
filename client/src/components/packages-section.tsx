import { Award, Star, Crown, Sparkles, Check } from "lucide-react";

interface PackageCardProps {
  name: string;
  icon: typeof Award;
  description: string;
  price: string;
  priceDetail: string;
  contents: string[];
  whatsappText: string;
  popular?: boolean;
  testId: string;
  isCustom?: boolean;
}

function PackageCard({
  name,
  icon: IconComponent,
  description,
  price,
  priceDetail,
  contents,
  whatsappText,
  popular,
  testId,
  isCustom,
}: PackageCardProps) {
  return (
    <div
      className="relative bg-card dark:bg-card border border-border rounded-sm p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
      data-testid={testId}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10 bg-accent text-accent-foreground px-6 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md">
          Most Popular
        </div>
      )}

      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
          <IconComponent className="w-8 h-8 text-accent" strokeWidth={1.5} />
        </div>
        <h3 className="font-display text-3xl text-foreground mb-2 tracking-wide">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground font-serif italic px-4">
          {description}
        </p>
      </div>

      <div className="text-center mb-8 py-6 border-y border-border">
        {isCustom ? (
          <div className="text-2xl font-display text-foreground">Custom Pricing</div>
        ) : (
          <>
            <div className="text-5xl font-display text-accent mb-1">
              {price}
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              {priceDetail}
            </p>
          </>
        )}
      </div>

      <div className="mb-8 space-y-3">
        {contents.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" strokeWidth={2} />
            <span className="text-sm text-foreground leading-relaxed">
              {item}
            </span>
          </div>
        ))}
      </div>

      <a
        href={`https://wa.me/27733681722?text=${encodeURIComponent(whatsappText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full text-center px-8 py-3 rounded-sm font-medium transition-all uppercase tracking-wider text-sm ${
          popular
            ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg'
            : 'bg-muted hover:bg-primary hover:text-primary-foreground text-foreground'
        }`}
        data-testid={`button-inquire-${name.toLowerCase()}`}
      >
        {isCustom ? 'Request Custom Quote' : 'Inquire Now'}
      </a>
    </div>
  );
}

export default function PackagesSection() {
  const packages = [
    {
      name: "Essentials",
      icon: Award,
      description: "Perfect for team members and general staff appreciation",
      price: "R250",
      priceDetail: "per package",
      contents: [
        "Premium notebook & pen set",
        "Artisan tea or coffee selection",
        "Handcrafted scented candle",
        "Personalized thank you card",
        "Elegant gift box with ribbon"
      ],
      whatsappText: "I'm interested in the Essentials Package",
      popular: false,
      testId: "package-essentials"
    },
    {
      name: "Premium",
      icon: Star,
      description: "Ideal for supervisors, team leaders, and valued contributors",
      price: "R550",
      priceDetail: "per package",
      contents: [
        "Luxury leather journal & fountain pen",
        "Premium wine or champagne (750ml)",
        "Gourmet chocolate selection",
        "Designer scented candle duo",
        "Personalized message in gold foil",
        "Premium gift box with gold accents"
      ],
      whatsappText: "I'm interested in the Premium Package",
      popular: true,
      testId: "package-premium"
    },
    {
      name: "Executive",
      icon: Crown,
      description: "Reserved for senior management, executives, and key stakeholders",
      price: "R1,250",
      priceDetail: "per package",
      contents: [
        "Executive leather portfolio & pen",
        "Premium champagne & wine pairing",
        "Artisan gourmet food hamper",
        "Designer fragrance or cologne",
        "Luxury home décor piece",
        "Bespoke gift hamper & card",
        "Exclusive presentation box"
      ],
      whatsappText: "I'm interested in the Executive Package",
      popular: false,
      testId: "package-executive"
    },
    {
      name: "Bespoke",
      icon: Sparkles,
      description: "Fully customizable packages tailored to your brand and budget",
      price: "",
      priceDetail: "",
      contents: [
        "Custom package design & curation",
        "Brand identity integration",
        "Flexible budget options",
        "Dedicated account manager",
        "Volume pricing available"
      ],
      whatsappText: "I'd like to discuss a custom package",
      popular: false,
      testId: "package-custom",
      isCustom: true
    }
  ];

  return (
    <section id="packages" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-6 tracking-wide">
            Our Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif italic">
            Three distinct tiers, each crafted to honor different levels of achievement and contribution within your organization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <PackageCard {...packages[0]} />
          <PackageCard {...packages[1]} />
          <PackageCard {...packages[2]} />
          <PackageCard {...packages[3]} />
        </div>
      </div>
    </section>
  );
}
