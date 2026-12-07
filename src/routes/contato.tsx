import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useScrollFx } from "@/components/site/fx";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow } from "@/components/site/Text";
import { BRAND, COMPANIES, EXTERNAL, TEXT } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: `Contato — ${BRAND.name}` },
      { name: "description", content: TEXT.contato },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollFx(root);

  return (
    <div ref={root} className="bg-[#030608] text-[#f2f5f7]">
      <PageHero
        eyebrow="Contato"
        lines={["Novas oportunidades", "começam com", "boas conexões."]}
        accentFrom={2}
        intro={TEXT.contato}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <div className="surface-card p-8">
              <Eyebrow className="mb-4">Ecossistema G3MB</Eyebrow>
              <p className="text-[14.5px] leading-relaxed text-[#94a0ad]">
                Envie sua mensagem para o grupo ou acesse diretamente cada empresa e solução:
              </p>
              <ul className="mt-6 space-y-3.5 border-t border-white/[0.08] pt-6 text-[14px]">
                {COMPANIES.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#f2f5f7]">{c.name}</span>
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] text-[#84daf2] hover:underline"
                      >
                        Visitar <ArrowUpRight className="size-3.5" />
                      </a>
                    ) : (
                      <span className="text-[12px] text-[#94a0ad]/60">{c.area}</span>
                    )}
                  </li>
                ))}
                <li className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                  <span className="font-medium text-[#f2f5f7]">NumVapt</span>
                  <a
                    href={EXTERNAL.numvaptSite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] text-[#84daf2] hover:underline"
                  >
                    numvapt.com <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-8">
            <InterestForm
              subjects={[
                "Desenvolver um projeto integrado com o G3MB",
                "Conhecer ou participar do Hub IA",
                "Saber mais sobre o NumVapt e Soluções",
                "Parcerias e novas conexões empresariais",
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
