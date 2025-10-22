import { MessageCircle, Mail } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="section-title text-4xl md:text-5xl mb-6">Ready to Show Your Appreciation?</h2>
        <p className="text-xl mb-10 opacity-90">
          Let's discuss how we can create the perfect gift packages for your team. 
          Contact us today for a personalized consultation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://wa.me/27733681722"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-accent text-accent-foreground px-10 py-4 rounded-sm font-medium hover:bg-accent/90 transition-all"
            data-testid="button-cta-whatsapp"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            WhatsApp Us
          </a>
          <a 
            href="mailto:titai_artificer@outlook.com"
            className="inline-flex items-center justify-center bg-transparent border-2 border-primary-foreground text-primary-foreground px-10 py-4 rounded-sm font-medium hover:bg-primary-foreground hover:text-primary transition-all"
            data-testid="button-cta-email"
          >
            <Mail className="mr-2 w-5 h-5" />
            Send Email
          </a>
        </div>
      </div>
    </section>
  );
}
