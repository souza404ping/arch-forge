export const site = {
  name: "Arch Forge",
  tagline: "Tecnologia que faz sua empresa crescer",
 
  whatsappNumber: "5519981221772",
  whatsappMessage:
    "Olá! Vim pelo site da Arch Forge e gostaria de conhecer as soluções de vocês.",
  instagramUrl: "https://www.instagram.com/archforgejmk/",
  email: "archforgejmk@gmail.com",
};

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export type FaqItem = {
  question: string;
  answer: string;
  keywords: string[];
};

export const faq: FaqItem[] = [
  {
    question: "Por que minha empresa precisa de um site?",
    answer:
      "Um site profissional aumenta a credibilidade da sua empresa, facilita que novos clientes encontrem seu negócio e apresenta seus produtos ou serviços de forma clara.",
    keywords: [
      "site",
      "preciso de site",
      "empresa precisa de site",
      "por que ter site",
    ],
  },
  {
    question: "Vocês criam sites personalizados?",
    answer:
      "Sim. Cada projeto é desenvolvido de acordo com a identidade, objetivos e necessidades da empresa.",
    keywords: [
      "site personalizado",
      "site sob medida",
      "site profissional",
      "criar site",
    ],
  },
  {
    question: "Vocês trabalham com Inteligência Artificial?",
    answer:
      "Sim. Desenvolvemos soluções utilizando Inteligência Artificial para atendimento, automação, produtividade e outras necessidades específicas do negócio.",
    keywords: [
      "ia",
      "inteligência artificial",
      "chatbot",
      "automação",
      "inteligencia artificial",
    ],
  },
  {
    question: "Quanto custa um site?",
    answer:
      "O investimento depende da estrutura, funcionalidades e necessidades de cada projeto. Entre em contato com a Arch Forge para receber uma proposta personalizada.",
    keywords: [
      "preço",
      "valor",
      "quanto custa",
      "custo",
      "orçamento",
    ],
  },
  {
    question: "Quanto tempo leva para criar um site?",
    answer:
      "O prazo depende da complexidade do projeto e da quantidade de funcionalidades. Após entendermos sua necessidade, apresentamos um prazo estimado.",
    keywords: [
      "prazo",
      "tempo",
      "demora",
      "quanto tempo",
    ],
  },
  {
    question: "O site funciona no celular?",
    answer:
      "Sim. Desenvolvemos sites responsivos, preparados para computadores, celulares e tablets.",
    keywords: [
      "celular",
      "mobile",
      "responsivo",
      "tablet",
    ],
  },
  {
    question: "Vocês fazem manutenção do site?",
    answer:
      "Sim. Podemos oferecer suporte e manutenção para manter o site atualizado, seguro e funcionando corretamente.",
    keywords: [
      "manutenção",
      "suporte",
      "atualização",
      "atualizar site",
    ],
  },
  {
    question: "Como começo um projeto com a Arch Forge?",
    answer:
      "É simples. Entre em contato conosco, explique o que sua empresa precisa e nossa equipe analisará a melhor solução para o seu projeto.",
    keywords: [
      "começar",
      "contratar",
      "projeto",
      "orçamento",
      "contato",
    ],
  },
];