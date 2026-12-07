import respira from "@/assets/respira.webp.asset.json";
import muran from "@/assets/muran.webp.asset.json";
import home from "@/assets/home.webp.asset.json";
import tech from "@/assets/tech.webp.asset.json";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/o-grupo", label: "O Grupo" },
  { to: "/hub-ia", label: "Hub IA" },
  { to: "/solucoes", label: "Soluções" },
  { to: "/numvapt", label: "NumVapt" },
  { to: "/contato", label: "Contato" },
] as const;

/** Links externos ainda não fornecidos pelo grupo ficam null = "pendente de configuração". */
export const EXTERNAL = {
  numvaptSite: null as string | null,
};

export const COMPANIES = [
  { n: "01", name: "Respira", area: "Marketing e comunicação", img: respira.url, href: null as string | null },
  { n: "02", name: "Muran", area: "Performance digital", img: muran.url, href: null as string | null },
  { n: "03", name: "Home Produtora", area: "Produção audiovisual", img: home.url, href: null as string | null },
  { n: "04", name: "Tecnologia", area: "Desenvolvimento de soluções", img: tech.url, href: null as string | null },
];

export const FRONTS = [
  { n: "01", title: "Empresas e expertises" },
  { n: "02", title: "Conexões e conhecimento" },
  { n: "03", title: "Desenvolvimento de soluções" },
];

export const TEXT = {
  grupo1: "O G3MB nasceu da união de empresas que acreditam no potencial da construção coletiva.",
  grupo2:
    "Reunimos competências em marketing, performance digital, produção audiovisual e desenvolvimento tecnológico, compartilhando conhecimentos e experiências para oferecer soluções mais completas aos nossos clientes.",
  empresas:
    "Cada empresa que integra o G3MB possui sua própria identidade, experiência e especialidade. Juntas, ampliam sua capacidade de atender aos diferentes desafios dos negócios.",
  hub: "As transformações tecnológicas e econômicas trazem novos desafios, mas também abrem caminhos para novas oportunidades.",
  solucoes:
    "Um portfólio de produtos e ferramentas desenvolvidos em conjunto, com foco em resolver desafios reais dos negócios.",
  numvapt:
    "A solução do grupo que simplifica processos, aumenta a eficiência e gera resultados mais rápidos para o seu negócio.",
};

export const HUB_PILLARS = ["Conhecimento", "Inteligência artificial", "Economia", "Conexões"];
