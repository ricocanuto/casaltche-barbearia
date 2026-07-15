import { business } from "../data/business";
import PageBackground from "../components/PageBackground";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { WhatsAppIcon, PinIcon, ClockIcon } from "../components/icons";

const whatsappLink = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  "Olá! Gostaria de marcar um horário na Casal Tchê Barbearia."
)}`;

export default function Contato() {
  return (
    <PageBackground variant="texture">
      <Navbar />
      <main className="section inner-page">
        <p className="inner-page__eyebrow">Contato</p>
        <h1 className="inner-page__title">Vamos marcar seu horário?</h1>
        <p className="inner-page__lead">
          Fale direto pelo WhatsApp — respondemos rapidinho.
        </p>

        <a
          className="cta__whatsapp cta__whatsapp--block"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="cta__whatsapp-icon" />
          {business.whatsapp.display}
        </a>

        <div className="contact-info">
          <div className="contact-info__row">
            <PinIcon className="contact-info__icon" />
            <span>{business.address}</span>
          </div>
          <div className="contact-info__row contact-info__row--hours">
            <ClockIcon className="contact-info__icon" />
            <ul className="contact-info__hours">
              {business.hours.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>
                  <span>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </PageBackground>
  );
}
