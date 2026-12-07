import { useState } from "react";
import { Cta, Eyebrow } from "./Text";

const QUESTIONS = [
  {
    q: "Como funciona a atuação integrada do G3MB?",
    a: "Cada empresa do grupo — Respira, Muran, Home Produtora e Tecnologia — atua com identidade própria e alta especialização. Quando o desafio do cliente pede estratégia, mídia, audiovisual e software trabalhando juntos, as equipes operam de forma integrada com visão única de negócio.",
    ctaLabel: "Conhecer O Grupo",
    to: "/o-grupo" as const,
  },
  {
    q: "Quem pode participar dos encontros do Hub IA?",
    a: "O Hub IA é aberto a empresários, gestores e profissionais de diferentes áreas interessados em discutir inteligência artificial, economia, tendências de mercado e construir conexões que possam gerar novos projetos colaborativos.",
    ctaLabel: "Conhecer o Hub IA",
    to: "/hub-ia" as const,
  },
  {
    q: "O que é o NumVapt e para quem ele foi criado?",
    a: "O NumVapt é uma solução própria desenvolvida pelo G3MB para micro e pequenos empreendedores. Ele combina inteligência artificial e conhecimento prático em marketing para simplificar a criação de conteúdos profissionais para redes sociais.",
    ctaLabel: "Conhecer o NumVapt",
    to: "/numvapt" as const,
  },
  {
    q: "Posso contratar apenas uma das empresas do grupo?",
    a: "Sim. Você pode trabalhar diretamente com a Respira, a Muran, a Home Produtora ou a frente de Tecnologia — ou acionar o G3MB para desenhar uma solução combinada sob medida para o seu momento.",
    ctaLabel: "Falar com o G3MB",
    to: "/contato" as const,
  },
] as const;

/** Interactive Q&A block inspired by rbp-genai-template (#faq). */
export function InteractiveFaq() {
  const [selected, setSelected] = useState(0);
  const current = QUESTIONS[selected] ?? QUESTIONS[0]!;

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>
        <Eyebrow className="mb-4">Perguntas frequentes</Eyebrow>
        <h2 className="section-display">Antes de começarmos uma conversa</h2>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {QUESTIONS.map((item, idx) => {
            const active = idx === selected;
            return (
              <button
                key={item.q}
                type="button"
                onClick={() => setSelected(idx)}
                className={`rounded-full px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-[#f2f5f7] text-[#030608]"
                    : "border border-white/[0.12] bg-[#0c1217] text-[#f2f5f7]/75 hover:border-white/25 hover:text-white"
                }`}
              >
                {item.q}
              </button>
            );
          })}
        </div>
      </div>

      <div className="surface-card flex min-h-[300px] flex-col justify-between p-8 md:p-10">
        <div>
          <p className="text-[13px] font-medium text-[#84daf2]">Grupo G3MB</p>
          <h3 className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-[#f2f5f7]">
            {current.q}
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-[#94a0ad]">{current.a}</p>
        </div>

        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <Cta to={current.to} variant="line">
            {current.ctaLabel}
          </Cta>
        </div>
      </div>
    </div>
  );
}
