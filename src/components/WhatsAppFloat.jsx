import { business } from "../data/business";
import { WhatsAppIcon } from "./icons";

const whatsappLink = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  "Olá! Gostaria de marcar um horário na Casal Tchê Barbearia."
)}`;

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
    >
      <WhatsAppIcon className="whatsapp-float__icon" />
    </a>
  );
}
