// Conteúdo editável do site. Centralizado aqui para facilitar ajustes
// e para servir de base quando migrarmos para uma API/CRM no futuro.

export const business = {
  name: "Casal Tchê",
  segment: "Barbearia",
  tagline: "Atendimento personalizado",
  subtitle: "Porque cada cliente é único.",
  whatsapp: {
    number: "5548996882484", // formato internacional, usado no link wa.me
    display: "48 99688-2484",
  },
  address: "Rua Exemplo, 123 — Centro, Florianópolis/SC", // ajustar com o endereço real
  hours: [
    { day: "Terça a sexta", time: "09h às 19h" },
    { day: "Sábado", time: "08h às 17h" },
    { day: "Domingo e segunda", time: "Fechado" },
  ],
  values: ["Tradição", "Estilo", "Confiança"],
  features: [
    {
      icon: "star",
      title: "Atenção exclusiva",
      description: "Foco total em você e no seu estilo.",
    },
    {
      icon: "crown",
      title: "Experiência única",
      description: "Conforto, qualidade e confiança em cada detalhe.",
    },
    {
      icon: "clock",
      title: "Um tempo só seu",
      description: "Mais que um corte, um momento para você.",
    },
  ],
  // Placeholder de serviços — ajustar nomes e valores reais com o cliente.
  services: [
    { name: "Corte tradicional", price: "R$ 45" },
    { name: "Barba desenhada", price: "R$ 35" },
    { name: "Corte + barba", price: "R$ 70" },
    { name: "Sobrancelha", price: "R$ 20" },
    { name: "Corte infantil", price: "R$ 35" },
  ],
  cta: {
    title: "Marque seu horário",
    description: "Não deixe para depois, seu melhor visual te espera.",
  },
};

// Placeholder para o assistente de atendimento (GPTmaker).
// Quando o bot estiver publicado, cole aqui a URL de embed/script
// fornecida pela plataforma. Deixando null, o widget flutuante
// não é renderizado e o botão de WhatsApp direto continua funcionando.
export const gptMakerEmbedUrl = null;
