import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useScrollFx } from "@/components/site/fx";
import { PageHero } from "@/components/site/PageHero";
import { Cta, Eyebrow, MaskText } from "@/components/site/Text";
import { BRAND, COMPANIES, FRONTS, TEXT } from "@/lib/site";

export const Route = createFileRoute("/o-grupo")({
  head: () => ({
    meta: [
      { title: `O Grupo — ${BRAND.name}` },
      { name: "description", content: TEXT.grupo2 },
    ],
  }),
  component: OGrupoPage,
});

function OGrupoPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollFx(root);

  return (
    <div ref={root} className="bg-[#030608] text-[#f2f5f7]">
      <PageHero
        eyebrow="O Grupo"
        lines={["Diferentes expertises.", "Uma visão em comum."]}
        accentFrom={1}
        intro={TEXT.grupo1}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-4">Posicionamento</Eyebrow>
              <h2 className="section-display">Construção coletiva como vantagem estratégica.</h2>
            </div>
            <div className="space-y-5 text-[16px] leading-relaxed text-[#94a0ad] lg:col-span-7">
              <p className="text-[#f2f5f7]">{TEXT.grupo2}</p>
              <p>{TEXT.grupo3}</p>
              <p>{TEXT.grupo4}</p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {FRONTS.map((f) => (
              <div key={f.n} className="surface-card p-8">
                <span className="text-[13px] font-medium text-[#2bb3d6]">Frente {f.n}</span>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[#f2f5f7]">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#94a0ad]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <Eyebrow className="mb-4">Empresas integrantes</Eyebrow>
            <MaskText
              lines={["Especialistas em suas áreas.", "Parceiros na construção."]}
              accentFrom={1}
              className="section-display"
            />
            <p className="mt-4 text-[16px] leading-relaxed text-[#94a0ad]">{TEXT.empresas}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {COMPANIES.map((c) => (
              <article key={c.id} className="surface-card flex flex-col justify-between p-8 md:p-10">
                <div>
                  <p className="text-[13px] font-medium text-[#94a0ad]">
                    <span className="text-[#2bb3d6]">{c.n}</span> — {c.area}
                  </p>

                  <div className="mt-6 flex h-16 items-center">
                    {c.logo ? (
                      <img
                        src={c.logo}
                        alt={`Logo ${c.name}`}
                        loading="lazy"
                        className={`w-auto object-contain object-left ${c.logoClass ?? "h-11 max-w-[170px]"}`}
                      />
                    ) : (
                      <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#f2f5f7]">
                        {c.name}
                      </h2>
                    )}
                  </div>

                  <p className="mt-5 text-[15.5px] leading-relaxed text-[#94a0ad]">
                    {c.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[12.5px] text-[#f2f5f7]/80"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <Cta href={c.href} variant={c.href ? "solid" : "glass"}>
                    Conheça a {c.name}
                  </Cta>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
