import { FaWhatsapp } from "react-icons/fa";
import { AGENCY } from "@/data/business";

export default function FloatingWhatsApp() {
  const message =
    "Hi NexaVanta Digital! I'd like to discuss a project for my business.";
  const href = `${AGENCY.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NexaVanta Digital on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#128C7E] hover:bg-[#0E7266] text-white px-4 py-3 rounded-full shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
    >
      <FaWhatsapp className="w-5 h-5" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">WhatsApp</span>
    </a>
  );
}
