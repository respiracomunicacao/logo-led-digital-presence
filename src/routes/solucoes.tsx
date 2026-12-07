import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Layers, PlusCircle } from "lucide-react";
import { useScrollFx } from "@/components/site/fx";
import { PageHero } from "@/components/site/PageHero";
import { Cta, Eyebrow } from "@/components/site/Text";
import { BRAND, EXTERNAL, NUMVAPT, TEXT } from "@/lib/site";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title: `Soluções — ${BRAND.name}` },
      { name: "description", content: TEXT.solucoes },
    ],
  }),
  component: SolucoesPage,
});

function SolucoesPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollFx(root);

  return (
    <div ref={root} className="bg-[#030608] text-[#f2f5f7]">
      <PageHero
        eyebrow="Soluções"
        lines={["Da troca de ideias", "à criação de", "novas soluções."]}
        accentFrom={2}
        intro={TEXT.solucoes}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <article className="surface-card overflow-hidden p-6 md:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Eyebrow>{NUMVAPT.badge}</Eyebrow>
                <div className="mt-5 inline-flex rounded-xl bg-[#f2f5f7] px-4 py-2">
                  <img
                    src={NUMVAPT.logo}
                    alt="Logo NumVapt"
                    loading="lazy"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <h2 className="card-display mt-6 text-[#f2f5f7]">{NUMVAPT.cardHeadline}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#94a0ad]">
                  {NUMVAPT.shortDescription}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Cta to="/numvapt" variant="solid">
                    Conheça o NumVapt
                  </Cta>
                  <Cta href={EXTERNAL.numvaptSite} variant="glass">
                    Acessar numvapt.com
                  </Cta>
                </div>
              </div>

              <a
                href={EXTERNAL.numvaptSite}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-[20px] border border-white/[0.09] bg-white lg:col-span-6"
              >
                <div className="flex items-center justify-between border-b border-black/10 bg-[#f6f7f9] px-4 py-2.5 text-[12px] text-[#546278]">
                  <span className="font-medium">numvapt.com</span>
                  <ArrowUpRight className="size-3.5" />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/numvapt-site-preview.png"
                    alt="Amostra real do site NumVapt"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </a>
            </div>
          </article>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="surface-card p-8 md:p-10">
              <div className="flex size-11 items-center justify-center rounded-full bg-[#0a2431] text-[#84daf2]">
                <Layers className="size-5" />
              </div>
              <Eyebrow className="mt-6">Em incubação</Eyebrow>
              <h3 className="mt-3 text-[22px] font-medium text-[#f2f5f7]">
                Novas soluções em desenvolvimento
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#94a0ad]">
                A partir dos desafios reais identificados entre clientes, empresas do grupo e
                conversas no Hub IA, prototipamos e validamos novas ferramentas digitais com foco
                em produtividade, comunicação e inteligência de negócios.
              </p>
            </div>

            <div className="surface-card flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="flex size-11 items-center justify-center rounded-full bg-[#0a2431] text-[#84daf2]">
                  <PlusCircle className="size-5" />
                </div>
                <Eyebrow className="mt-6">Co-criação</Eyebrow>
                <h3 className="mt-3 text-[22px] font-medium text-[#f2f5f7]">
                  Tem um desafio ou oportunidade de produto?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#94a0ad]">
                  Unimos estratégia de marketing, dados, audiovisual e engenharia de software para
                  transformar ideias em produtos aplicáveis ao mercado.
                </p>
              </div>
              <div className="mt-8">
                <Cta to="/contato" variant="line">
                  Conversar sobre um projeto
                </Cta>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
