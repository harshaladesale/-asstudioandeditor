import { MessageCircle } from "lucide-react";
import { siteConfig } from "../data/config";

function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi, I would like to enquire about your photography services."
  );

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={23} strokeWidth={1.7} />
    </a>
  );
}

export default WhatsAppButton;