export const BRAND = {
  name: "Grupo G3MB",
  tagline: "O potencial de cada um. A força de todos.",
  altTagline: "Conexões que ampliam possibilidades.",
  logoColor: "/brand/g3mb-logo-color.png",
  logoWhite: "/brand/g3mb-logo-white.png",
  description:
    "Conectamos empresas, pessoas e conhecimentos para desenvolver soluções, impulsionar negócios e criar novas oportunidades.",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/o-grupo", label: "O Grupo" },
  { to: "/hub-ia", label: "Hub IA" },
  { to: "/solucoes", label: "Soluções" },
  { to: "/numvapt", label: "NumVapt" },
  { to: "/contato", label: "Contato" },
] as const;

/** Links externos oficiais do ecossistema G3MB. */
export const EXTERNAL = {
  numvaptSite: "https://numvapt.com/",
};

export interface Company {
  n: string;
  id: string;
  name: string;
  area: string;
  description: string;
  capabilities: string[];
  img: string;
  logo: string | null;
  logoClass?: string;
  href: string | null;
  accent: string;
}

export const COMPANIES: Company[] = [
  {
    n: "01",
    id: "respira",
    name: "Respira",
    area: "Marketing e comunicação",
    description:
      "Estratégia, branding, posicionamento, criatividade e comunicação para construir marcas de valor.",
    capabilities: ["Branding & Identidade", "Posicionamento Estratégico", "Direção Criativa", "Comunicação Integrada"],
    img: "/images/respira.png",
    logo: "/brand/respira-logo-white.png",
    logoClass: "h-11 max-w-[168px]",
    href: "https://respiracomunicacao.com.br/",
    accent: "#27B8D9",
  },
  {
    n: "02",
    id: "muran",
    name: "Muran",
    area: "Performance digital",
    description:
      "Tráfego pago, inteligência de dados e estratégias orientadas à conversão e ao crescimento dos negócios.",
    capabilities: ["Tráfego Pago", "Inteligência de Dados", "CRO & Funis", "Escalabilidade Comercial"],
    img: "/images/muran.png",
    logo: "/brand/muran-logo.svg",
    logoClass: "h-9 max-w-[175px]",
    href: "https://muranmarketing.com.br/",
    accent: "#0079A1",
  },
  {
    n: "03",
    id: "home-produtora",
    name: "Home Produtora",
    area: "Produção audiovisual",
    description:
      "Produções audiovisuais, podcasts e vídeos com inteligência artificial para ampliar as possibilidades de comunicação das marcas.",
    capabilities: ["Filmes & Campanhas", "Estúdio de Podcasts", "Vídeos com IA", "Motion & Pós-Produção"],
    img: "/images/home-produtora.png",
    logo: "/brand/home-produtora-logo.svg",
    logoClass: "h-14 max-w-[155px]",
    href: "https://vivid-story-collective.lovable.app/",
    accent: "#67E8F9",
  },
  {
    n: "04",
    id: "tecnologia",
    name: "Tecnologia",
    area: "Desenvolvimento de soluções",
    description:
      "Desenvolvimento de aplicativos, sistemas e ferramentas digitais para transformar ideias em soluções aplicáveis aos negócios.",
    capabilities: ["Aplicativos & SaaS", "Sistemas sob Medida", "Integrações & IA", "Produtos Digitais"],
    img: "/images/tecnologia.png",
    logo: null,
    href: null,
    accent: "#546278",
  },
];

export const FRONTS = [
  {
    n: "01",
    title: "Empresas e expertises",
    description: "União de especialistas em marketing, performance, audiovisual e tecnologia.",
  },
  {
    n: "02",
    title: "Conexões e conhecimento",
    description: "Hub IA: encontros, discussões, compartilhamento de experiências e geração de oportunidades.",
  },
  {
    n: "03",
    title: "Desenvolvimento de soluções",
    description: "Produtos e ferramentas que nascem da capacidade de pensar e desenvolver em conjunto, como o NumVapt.",
  },
];

export const HUB_PILLARS = [
  {
    n: "01",
    title: "Troca de conhecimento",
    short: "Conhecimento",
    description: "Discussões, experiências e diferentes perspectivas sobre os desafios atuais.",
  },
  {
    n: "02",
    title: "Inteligência artificial",
    short: "Inteligência artificial",
    description: "Reflexões sobre tecnologias, aplicações e impactos reais nos negócios.",
  },
  {
    n: "03",
    title: "Economia e mercado",
    short: "Economia",
    description: "Conversas sobre transformações, tendências e novas oportunidades.",
  },
  {
    n: "04",
    title: "Conexões empresariais",
    short: "Conexões",
    description: "Aproximação de profissionais e empresas para estimular iniciativas colaborativas.",
  },
];

export const NUMVAPT = {
  badge: "Uma solução G3MB",
  name: "NumVapt",
  logo: "/brand/numvapt-logo.png",
  headline: "Tecnologia para quem empreende.",
  cardHeadline: "Inteligência artificial para simplificar o marketing de pequenos negócios.",
  shortDescription:
    "Desenvolvido para micro e pequenos empreendedores, o NumVapt é uma plataforma que utiliza inteligência artificial para facilitar a criação de conteúdos para redes sociais, tornando o marketing digital mais acessível, ágil e prático.",
  longParagraphs: [
    "O NumVapt nasceu para simplificar um dos grandes desafios dos pequenos empreendedores: manter uma presença digital ativa e profissional.",
    "Combinando inteligência artificial e conhecimento em marketing, a plataforma facilita a criação de conteúdos para redes sociais, oferecendo uma alternativa prática e acessível para quem precisa comunicar seu negócio, mas não conta com uma estrutura especializada.",
    "O NumVapt representa, na prática, o potencial da união entre diferentes expertises e a capacidade do G3MB de transformar oportunidades de mercado em novas soluções.",
  ],
  benefits: [
    {
      n: "01",
      title: "Agilidade na criação",
      description: "Gere ideias, roteiros, legendas e conteúdos para redes sociais em minutos, sem depender de uma equipe interna.",
    },
    {
      n: "02",
      title: "Inteligência de marketing embutida",
      description: "IA treinada a partir da experiência prática de especialistas em comunicação, branding e performance.",
    },
    {
      n: "03",
      title: "Presença digital consistente",
      description: "Mantenha constância e profissionalismo nas redes para atrair clientes e fortalecer sua marca local ou digital.",
    },
    {
      n: "04",
      title: "Acessível para quem empreende",
      description: "Pensado para a rotina real de micro e pequenos negócios que precisam de resultado com praticidade.",
    },
  ],
  audience: [
    "Microempreendedores individuais (MEIs) e autônomos",
    "Pequenos comércios, clínicas e prestadores de serviço",
    "Empreendedores que cuidam do próprio marketing no dia a dia",
    "Negócios em crescimento que buscam presença digital profissional",
  ],
  img: "/images/numvapt-showcase.png",
};

export const TEXT = {
  grupo1: "O G3MB nasceu da união de empresas que acreditam no potencial da construção coletiva.",
  grupo2:
    "Reunimos competências em marketing, performance digital, produção audiovisual e desenvolvimento tecnológico, compartilhando conhecimentos, experiências e estratégias para oferecer soluções mais completas aos nossos clientes.",
  grupo3:
    "Nossa atuação vai além da integração de serviços. Fomentamos conexões com outros profissionais e empresas, estimulamos a troca de ideias e desenvolvemos novas soluções a partir dos desafios e das oportunidades do mercado.",
  grupo4:
    "Acreditamos que, ao fortalecer uns aos outros, ampliamos nossa capacidade de transformar negócios e gerar novas oportunidades.",
  empresas:
    "Cada empresa que integra o G3MB possui sua própria identidade, experiência e especialidade. Juntas, ampliam sua capacidade de atender aos diferentes desafios dos negócios.",
  hub1:
    "As transformações tecnológicas e econômicas trazem novos desafios, mas também abrem caminhos para novas oportunidades.",
  hub2:
    "O Hub IA é um espaço do G3MB dedicado à troca de conhecimentos, experiências e perspectivas entre empresários e profissionais de diferentes áreas.",
  hub3:
    "Por meio de encontros, conversas e iniciativas colaborativas, fomentamos discussões sobre inteligência artificial, economia, inovação e seus impactos no mercado e nos negócios.",
  solucoes:
    "A conexão entre diferentes conhecimentos nos permite identificar oportunidades, explorar tecnologias e desenvolver produtos que respondam a necessidades reais do mercado.",
  contato:
    "Seja para desenvolver um projeto, encontrar soluções para o seu negócio, compartilhar conhecimento ou construir novas possibilidades, queremos conhecer suas ideias.",
};
