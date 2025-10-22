import { MessageCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function WhatsAppButton() {
  const isMobile = useIsMobile();

  return (
    <a 
      href="https://wa.me/27733681722"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed z-50 transition-all hover:scale-110 ${
        isMobile 
          ? 'right-4 bottom-6' 
          : 'right-6 top-1/2 -translate-y-1/2'
      }`}
      aria-label="Contact us on WhatsApp"
      data-testid="button-whatsapp-float"
    >
      <div className="bg-[#25D366] text-white rounded-full p-4 shadow-2xl hover:bg-[#20BA5A] transition-colors">
        <MessageCircle className="w-8 h-8" />
      </div>
    </a>
  );
}
