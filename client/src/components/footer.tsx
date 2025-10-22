import { Instagram, Music2, MessageCircle, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="brand-name text-3xl text-accent mb-4">TITAI</h3>
            <p className="text-background/80 mb-4">
              Elevating corporate appreciation through thoughtfully curated gift packages.
            </p>
            <div className="gold-line"></div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#packages" className="text-background/80 hover:text-accent transition-colors" data-testid="link-footer-collections">
                  Our Collections
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/27733681722" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-accent transition-colors"
                  data-testid="link-footer-quote"
                >
                  Request Quote
                </a>
              </li>
              <li>
                <a 
                  href="mailto:titai_artificer@outlook.com" 
                  className="text-background/80 hover:text-accent transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-accent">Get In Touch</h4>
            <div className="space-y-3 text-background/80">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 icon-gold" />
                <a 
                  href="mailto:titai_artificer@outlook.com" 
                  className="hover:text-accent transition-colors"
                  data-testid="link-email"
                >
                  titai_artificer@outlook.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 icon-gold" />
                <a 
                  href="tel:+27733681722" 
                  className="hover:text-accent transition-colors"
                  data-testid="link-phone"
                >
                  +27 73 368 1722
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 icon-gold" />
                <a 
                  href="https://wa.me/27733681722"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  data-testid="link-footer-whatsapp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="divider mb-8"></div>

        {/* Social Media & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex space-x-6">
            <a 
              href="https://instagram.com/titaicrafts" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram" 
              className="text-background/80 hover:text-accent transition-colors text-2xl"
              data-testid="link-instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a 
              href="https://tiktok.com/@titaicrafts" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="TikTok" 
              className="text-background/80 hover:text-accent transition-colors text-2xl"
              data-testid="link-tiktok"
            >
              <Music2 className="w-6 h-6" />
            </a>
            <a 
              href="https://wa.me/27733681722" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="WhatsApp" 
              className="text-background/80 hover:text-accent transition-colors text-2xl"
              data-testid="link-whatsapp-footer"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
          
          <p className="text-background/60 text-sm">
            &copy; 2024 Titai Crafts & Gifting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
