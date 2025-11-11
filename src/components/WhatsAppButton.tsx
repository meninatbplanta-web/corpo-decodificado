import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5511982166077', '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      size="icon"
      variant="cta"
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-medium hover:shadow-soft z-50 animate-fade-in"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </Button>
  );
};
