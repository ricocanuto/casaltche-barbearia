import { business } from "../data/business";
import PageBackground from "../components/PageBackground";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Servicos() {
  return (
    <PageBackground variant="texture">
      <Navbar />
      <main className="section inner-page">
        <p className="inner-page__eyebrow">Serviços</p>
        <h1 className="inner-page__title">O que fazemos por você</h1>
        <p className="inner-page__lead">
          Valores de referência — confirme o valor exato na hora de marcar
          pelo WhatsApp.
        </p>

        <ul className="services-list">
          {business.services.map((service) => (
            <li className="services-list__item" key={service.name}>
              <span className="services-list__name">{service.name}</span>
              <span className="services-list__dots" aria-hidden="true" />
              <span className="services-list__price">{service.price}</span>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </PageBackground>
  );
}
