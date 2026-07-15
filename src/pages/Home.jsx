import { business } from "../data/business";
import PageBackground from "../components/PageBackground";
import Navbar from "../components/Navbar";

const whatsappLink = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  "Olá! Gostaria de marcar um horário na Casal Tchê Barbearia."
)}`;

export default function Home() {
  return (
    <PageBackground variant="full">
      <Navbar transparent />
      <div className="home-poster">
        {/* A imagem já traz o convite para marcar horário desenhado nela.
            Estes dois links ficam invisíveis, exatamente sobre as áreas
            "Marque seu horário" e o número de WhatsApp da própria imagem,
            só para torná-las clicáveis — sem duplicar nenhum texto. */}
        <a
          className="home-poster__hotspot home-poster__hotspot--card"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={business.cta.title}
        />
        <a
          className="home-poster__hotspot home-poster__hotspot--phone"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chamar no WhatsApp: ${business.whatsapp.display}`}
        />
      </div>
    </PageBackground>
  );
}
