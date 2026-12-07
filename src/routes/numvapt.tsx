import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useScrollFx } from "@/components/site/fx";
import { PageHero } from "@/components/site/PageHero";
import { Cta, Eyebrow, MaskText } from "@/components/site/Text";
import { BRAND, EXTERNAL, NUMVAPT } from "@/lib/site";

export const Route = createFileRoute("/numvapt")({
  head: () => ({
    meta: [
      { title: `${NUMVAPT.name} — ${BRAND.name}` },
      { name: "description", content: NUMVAPT.shortDescription },
    ],
  }),
  component: NumVaptPage,
});

function NumVaptPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollFx(root);

  return (
    <div ref={root} className="bg-[#030608] text-[#f2f5f7]">
      <PageHero
        eyebrow={NUMVAPT.badge}
        lines={["Tecnologia para", "quem empreende."]}
        accentFrom={1}
        intro={NUMVAPT.cardHeadline}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-6">
            <div className="inline-flex rounded-xl bg-[#f2f5f7] px-5 py-3">
              <img
                src={NUMVAPT.logo}
                alt="Logo NumVapt"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </div>

            <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-[#94a0ad]">
              {NUMVAPT.longParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Cta href={EXTERNAL.numvaptSite} variant="solid">
                Acesse o NumVapt
              </Cta>
              <Cta to="/contato" variant="glass">
                Falar com o G3MB
              </Cta>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <a
              href={EXTERNAL.numvaptSite}
              target="_blank"
              rel="noreferrer"
              className="surface-card group block overflow-hidden p-3"
            >
              <div className="overflow-hidden rounded-[18px] bg-white">
                <div className="flex items-center justify-between border-b border-black/10 bg-[#f6f7f9] px-4 py-2 text-[12px] text-[#546278]">
                  <span className="font-medium">numvapt.com</span>
                  <ArrowUpRight className="size-3.5" />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/numvapt-site-preview.png"
                    alt="Prévia do site oficial do NumVapt"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </a>

            <div className="surface-card p-8">
              <Eyebrow className="mb-4">Para quem é</Eyebrow>
              <h2 className="text-[22px] font-medium text-[#f2f5f7]">
                Feito para a rotina de micro e pequenos negócios.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {NUMVAPT.audience.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#f2f5f7]/80">
                    <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-[#2bb3d6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <Eyebrow className="mb-4">Principais benefícios</Eyebrow>
          <MaskText
            lines={["Marketing digital", "mais acessível,", "ágil e prático."]}
            accentFrom={2}
            className="section-display"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NUMVAPT.benefits.map((b) => (
              <div key={b.n} className="surface-card p-7">
                <span className="text-[13px] font-medium text-[#2bb3d6]">{b.n}</span>
                <h3 className="mt-5 text-[19px] font-medium text-[#f2f5f7]">{b.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#94a0ad]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
