import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Compass, Users } from "lucide-react";
import { useScrollFx } from "@/components/site/fx";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow, MaskText } from "@/components/site/Text";
import { BRAND, HUB_PILLARS, TEXT } from "@/lib/site";

export const Route = createFileRoute("/hub-ia")({
  head: () => ({
    meta: [
      { title: `Hub IA — ${BRAND.name}` },
      { name: "description", content: TEXT.hub2 },
    ],
  }),
  component: HubIaPage,
});

const FORMATS = [
  {
    icon: Users,
    title: "Encontros presenciais & mesas-redondas",
    description:
      "Debates curados entre empresários, líderes e especialistas sobre inteligência artificial, mercado e decisões estratégicas.",
  },
  {
    icon: Compass,
    title: "Laboratórios práticos de IA",
    description:
      "Exploração aplicada de ferramentas de inteligência artificial, automações e novos modelos de operação para empresas.",
  },
  {
    icon: Calendar,
    title: "Agenda contínua de conexões",
    description:
      "Encontros recorrentes que aproximam profissionais, estimulam parcerias e dão origem a novos projetos colaborativos.",
  },
];

function HubIaPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollFx(root);

  return (
    <div ref={root} className="bg-[#030608] text-[#f2f5f7]">
      <PageHero
        eyebrow="Hub IA"
        lines={["O futuro também", "se constrói", "coletivamente."]}
        accentFrom={2}
        intro="Uma iniciativa do G3MB que aproxima empresários, profissionais e empresas interessados em compreender as transformações tecnológicas e econômicas."
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-4">Proposta do espaço</Eyebrow>
              <h2 className="section-display">
                Um ambiente aberto ao diálogo e à construção de ideias.
              </h2>
            </div>
            <div className="space-y-5 text-[16px] leading-relaxed text-[#94a0ad] lg:col-span-7">
              <p>
                Em um cenário de constantes transformações tecnológicas e econômicas, compartilhar
                conhecimentos e ampliar perspectivas torna-se cada vez mais relevante.
              </p>
              <p>
                Criamos um ambiente aberto ao diálogo, à troca de experiências e à construção de
                ideias, com especial atenção aos avanços da inteligência artificial e seus reflexos
                na economia, no mercado de trabalho e nos modelos de negócio.
              </p>
              <p className="text-[#f2f5f7]">
                Acreditamos que essas conexões são capazes de estimular novos projetos, fortalecer
                relações e contribuir para o desenvolvimento de negócios.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HUB_PILLARS.map((p) => (
              <article key={p.n} className="surface-card p-7">
                <span className="text-[13px] font-medium text-[#2bb3d6]">Pilar {p.n}</span>
                <h3 className="mt-5 text-[19px] font-medium tracking-[-0.02em] text-[#f2f5f7]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#94a0ad]">
                  {p.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FORMATS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface-card p-7">
                  <div className="flex size-11 items-center justify-center rounded-full bg-[#0a2431] text-[#84daf2]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-[18px] font-medium text-[#f2f5f7]">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#94a0ad]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <Eyebrow className="mb-4">Participe</Eyebrow>
            <MaskText
              lines={["Quer fazer parte", "dos próximos", "encontros?"]}
              accentFrom={2}
              className="section-display"
            />
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#94a0ad]">
              Deixe seus dados para receber a agenda dos próximos encontros, temas em discussão e
              convites para iniciativas colaborativas do Hub IA.
            </p>
          </div>
          <div className="md:col-span-7">
            <InterestForm
              subjects={[
                "Participar dos próximos encontros do Hub IA",
                "Propor tema ou palestra colaborativa",
                "Parceria institucional ou empresarial",
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
