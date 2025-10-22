import { Clock, Shield, Percent, Headphones } from "lucide-react";

export default function WhyChooseSection() {
  const features = [
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We understand corporate timelines. Every order is carefully prepared and delivered on schedule."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Each package undergoes rigorous quality checks to ensure it meets our exacting standards."
    },
    {
      icon: Percent,
      title: "Bulk Discounts",
      description: "Special pricing available for large orders. Contact us to discuss your requirements."
    },
    {
      icon: Headphones,
      title: "Personal Support",
      description: "Dedicated account manager to assist with your order from consultation to delivery."
    }
  ];

  return (
    <section className="py-24 bg-card dark:bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="gold-line mx-auto mb-6"></div>
          <h2 className="section-title text-4xl md:text-5xl text-foreground mb-6">Why Partner With Us</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div key={idx} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <IconComponent className="w-8 h-8 icon-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
