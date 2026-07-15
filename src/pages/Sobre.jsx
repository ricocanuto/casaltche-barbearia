import { business } from "../data/business";
import PageBackground from "../components/PageBackground";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FeatureIcon } from "../components/icons";

export default function Sobre() {
  return (
    <PageBackground variant="texture">
      <Navbar />
      <main className="section inner-page">
        <p className="inner-page__eyebrow">Sobre</p>
        <h1 className="inner-page__title">{business.name} Barbearia</h1>
        <p className="inner-page__lead">
          Uma barbearia pensada para quem valoriza atenção de verdade. Aqui,
          cada atendimento é conduzido no seu ritmo, sem pressa, com foco
          total em deixar o seu estilo do jeito que você imaginou.
        </p>
        <p className="inner-page__paragraph">
          {/* Texto de exemplo — ajustar com a história real da barbearia,
              ano de fundação, equipe, especialidades etc. */}
          Combinamos técnica apurada com um ambiente pensado para o seu
          conforto. Não é só sobre um corte: é sobre um momento só seu,
          entregue com tradição, estilo e confiança em cada detalhe.
        </p>

        <div className="inner-page__features">
          {business.features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-card__icon">
                <FeatureIcon name={feature.icon} width="24" height="24" />
              </span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </PageBackground>
  );
}
