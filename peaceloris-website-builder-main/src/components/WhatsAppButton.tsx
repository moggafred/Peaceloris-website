import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "256777336176";
  const message = encodeURIComponent("Hello! I'm interested in your products at Peaceloris Business Venture.");
  
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(145_70%_40%)] text-[hsl(0_0%_100%)] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center animate-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppButton;
