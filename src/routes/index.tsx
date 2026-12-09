import { lazy, Suspense, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BrainCircuit, ChevronLeft, ChevronRight, Compass, Network, Users } from "lucide-react";
import { Cta, Eyebrow } from "@/components/site/Text";
import { EcosystemGraph } from "@/components/site/EcosystemGraph";
import { InteractiveFaq } from "@/components/site/InteractiveFaq";
import { BRAND, COMPANIES, EXTERNAL, FRONTS, HUB_PILLARS, NUMVAPT, TEXT } from "@/lib/site";

const LaptopStage3D = lazy(() =>
  import("@/components/site/LaptopStage3D").then((m) => ({ default: m.LaptopStage3D })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND.name} — ${BRAND.tagline}` },
      { name: "description", content: BRAND.description },
      { property: "og:title", content: `${BRAND.name} — ${BRAND.tagline}` },
      { property: "og:description", content: BRAND.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const MARQUEE_LOGOS = [
  { name: "Respira", src: "/brand/respira-logo-white.png", cls: "h-14 max-w-[210px]" },
  { name: "Muran", src: "/brand/muran-logo-white.svg", cls: "h-11 max-w-[220px]" },
  { name: "Home Produtora", src: "/brand/home-produtora-logo.svg", cls: "h-16 max-w-[190px]" },
  { name: "NumVapt", src: "/brand/numvapt-logo.png", cls: "h-14 max-w-[185px] brightness-0 invert" },
];

const HUB_ICONS = [Users, BrainCircuit, Compass, Network] as const;

function Home() {
  const [activeCompany, setActiveCompany] = useState(0);
  const [activeFront, setActiveFront] = useState(0);
  const currentCompany = COMPANIES[activeCompany] ?? COMPANIES[0];

  const handlePrevCompany = () =>
    setActiveCompany((i) => (i - 1 + COMPANIES.length) % COMPANIES.length);
  const handleNextCompany = () =>
    setActiveCompany((i) => (i + 1) % COMPANIES.length);

  return (
    <div className="bg-[#030608] text-[#f2f5f7]">
      {/* 01 | HERO 3D LAPTOP STAGE (Logo G3MB emerges on the laptop screen on scroll) */}
      <Suspense fallback={<div className="h-svh bg-[#02070b]" />}>
        <LaptopStage3D mode="hero" />
      </Suspense>

      {/* ROUNDED CONTENT SHEET overlapping the bottom of the 3D Laptop Stage */}
      <div className="relative z-10 -mt-10 rounded-t-[40px] border-t border-white/[0.08] bg-[#030608] pb-24">
        {/* 02 | ECOSYSTEM LOGO MARQUEE */}
        <section id="ecossistema" className="mx-auto max-w-[1120px] px-6 pb-20 pt-16 text-center">
          <p className="text-[14px] text-[#94a0ad]">
            Empresas e soluções que integram o Grupo G3MB
          </p>
          <div className="logo-marquee-mask mt-10 overflow-hidden">
            <div className="logo-marquee items-center gap-20 md:gap-28">
              {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((item, i) => (
                <div
                  key={i}
                  className="flex h-20 shrink-0 items-center justify-center opacity-80 transition-opacity duration-300 hover:opacity-100"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    loading="lazy"
                    className={`w-auto object-contain ${item.cls}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 | NOSSAS EMPRESAS — STABLE, READABLE INTERACTIVE SHOWCASE */}
        <section id="empresas" className="relative border-t border-white/[0.07] py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
              {/* Left: Clean Interactive Numbered List */}
              <div>
                <Eyebrow className="mb-4">Nossas empresas</Eyebrow>
                <h2 className="section-display max-w-[13ch]">
                  Especialistas em suas áreas. Parceiros na construção.
                </h2>

                <div className="mt-8 space-y-3">
                  {COMPANIES.map((c, idx) => {
                    const isActive = idx === activeCompany;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setActiveCompany(idx)}
                        onMouseEnter={() => setActiveCompany(idx)}
                        className={`w-full rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                          isActive
                            ? "border-[#2bb3d6]/40 bg-[#0b151c]"
                            : "border-transparent bg-transparent hover:border-white/[0.08] hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`w-4 text-[13px] font-medium tabular-nums transition-colors ${
                              isActive ? "text-[#2bb3d6]" : "text-[#94a0ad]/50"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3
                                className={`text-[20px] font-normal tracking-[-0.025em] transition-colors md:text-[22px] ${
                                  isActive ? "text-[#f2f5f7]" : "text-[#94a0ad]/70"
                                }`}
                              >
                                {c.name}
                              </h3>
                              <span className="text-[12px] text-[#94a0ad]/65">{c.area}</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Stationary, Front-Facing, Crisp & Readable Card */}
              <div>
                <article
                  key={currentCompany.id}
                  className="surface-card flex flex-col justify-between bg-[#0a1014] p-6 sm:p-8 md:p-10"
                >
                  {/* Window Header + Manual Prev/Next Navigation */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-full bg-white/15" />
                        <span className="size-2.5 rounded-full bg-white/15" />
                        <span className="size-2.5 rounded-full bg-white/15" />
                      </div>
                      <span className="text-[13px] font-medium text-[#84daf2]">
                        {currentCompany.n} — {currentCompany.area}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevCompany}
                        aria-label="Empresa anterior"
                        className="flex size-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#f2f5f7]/80 transition-colors hover:border-[#2bb3d6]/50 hover:text-white"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextCompany}
                        aria-label="Próxima empresa"
                        className="flex size-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#f2f5f7]/80 transition-colors hover:border-[#2bb3d6]/50 hover:text-white"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </div>
                  </div>

                  <div className="my-6">
                    <div className="flex h-16 items-center">
                      {currentCompany.logo ? (
                        <img
                          src={currentCompany.logo}
                          alt={`Logo ${currentCompany.name}`}
                          className={`w-auto object-contain object-left ${currentCompany.logoClass ?? "h-11 max-w-[170px]"}`}
                        />
                      ) : (
                        <h3 className="text-3xl font-medium tracking-[-0.03em] text-[#f2f5f7]">
                          {currentCompany.name}
                        </h3>
                      )}
                    </div>

                    <div className="mt-5 rounded-[18px] border border-white/[0.07] bg-[#060a0d] p-5">
                      <p className="text-[15px] leading-relaxed text-[#f2f5f7]/90 md:text-[16px]">
                        {currentCompany.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {currentCompany.capabilities.map((cap, ci) => (
                          <span
                            key={cap}
                            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[12px] text-[#94a0ad]"
                          >
                            <span className="flex size-4 items-center justify-center rounded-full bg-[#0a2431] text-[10px] font-medium text-[#84daf2]">
                              {ci + 1}
                            </span>
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Cta href={currentCompany.href} variant={currentCompany.href ? "solid" : "glass"}>
                      Conheça a {currentCompany.name}
                    </Cta>
                    <Cta to="/o-grupo" variant="line">
                      Ver todas
                    </Cta>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 04 | O GRUPO — ISOMETRIC 3D CARD STACK (INTERACTIVE, ZERO SCROLL-JANK) */}
        <section id="o-grupo" className="relative border-t border-white/[0.07] py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-14">
              {/* Left: Isometric Exploded 3D Card Stack */}
              <div className="relative flex h-[320px] items-center justify-center overflow-hidden [perspective:1200px] sm:h-[420px]">
                <div
                  className="relative h-[220px] w-[260px] scale-[0.82] [transform-style:preserve-3d] sm:h-[260px] sm:w-[370px] sm:scale-100"
                  style={{
                    transform: "rotateX(56deg) rotateZ(-30deg)",
                  }}
                >
                  {FRONTS.map((front, idx) => {
                    const zOffset = idx * 84;
                    const isActive = idx === activeFront;
                    return (
                      <div
                        key={front.n}
                        onClick={() => setActiveFront(idx)}
                        style={{
                          transform: `translateZ(${zOffset + (isActive ? 14 : 0)}px)`,
                        }}
                        className={`absolute inset-0 flex cursor-pointer flex-col justify-between rounded-[26px] border p-5 transition-all duration-300 sm:p-6 ${
                          isActive
                            ? "border-[#2bb3d6]/65 bg-[#0a1a24]/95 shadow-[0_0_55px_-16px_rgba(43,179,214,0.6)]"
                            : "border-white/[0.12] bg-[#080e13]/90 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#84daf2]">
                          <span>{front.n} · {front.title}</span>
                          <span className="text-[#94a0ad]">G3MB</span>
                        </div>

                        {idx === 0 && (
                          <div className="grid grid-cols-2 gap-3 pt-4">
                            {["Respira", "Muran", "Home", "Tech"].map((u) => (
                              <div
                                key={u}
                                className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-3 text-[13px] font-medium text-[#f2f5f7]/85"
                              >
                                {u}
                              </div>
                            ))}
                          </div>
                        )}

                        {idx === 1 && (
                          <div className="grid grid-cols-6 gap-2.5 pt-4">
                            {Array.from({ length: 18 }, (_, i) => (
                              <span
                                key={i}
                                className={`h-3.5 rounded-full ${
                                  i % 5 === 0 || i === 8
                                    ? "bg-[#2bb3d6] shadow-[0_0_12px_#2bb3d6]"
                                    : "bg-white/[0.12]"
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        {idx === 2 && (
                          <div className="space-y-2.5 pt-4">
                            <div className="h-3 w-2/5 rounded-full bg-[#2bb3d6]/70" />
                            <div className="h-2.5 w-full rounded-full bg-white/[0.12]" />
                            <div className="h-2.5 w-4/5 rounded-full bg-white/[0.1]" />
                            <div className="mt-3 flex gap-2">
                              <div className="h-8 flex-1 rounded-lg border border-white/[0.1] bg-white/[0.04]" />
                              <div className="h-8 flex-1 rounded-lg border border-[#2bb3d6]/30 bg-[#0079a1]/20" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: 3 Numbered Steps synced with the Isometric Stack */}
              <div>
                <Eyebrow className="mb-4">O Grupo</Eyebrow>
                <h2 className="section-display">
                  Três frentes entre uma ideia e novos negócios
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-[#94a0ad]">
                  {TEXT.grupo1} {TEXT.grupo2}
                </p>

                <div className="mt-9 space-y-6">
                  {FRONTS.map((front, idx) => {
                    const isActive = idx === activeFront;
                    return (
                      <button
                        key={front.n}
                        type="button"
                        onClick={() => setActiveFront(idx)}
                        onMouseEnter={() => setActiveFront(idx)}
                        className="flex w-full items-start gap-4 text-left"
                      >
                        <span
                          className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-medium transition-colors duration-300 ${
                            isActive
                              ? "bg-[#2bb3d6] text-[#030608]"
                              : "border border-white/[0.14] text-[#94a0ad]"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <h3
                            className={`text-[19px] font-medium tracking-[-0.02em] transition-colors ${
                              isActive ? "text-[#f2f5f7]" : "text-[#94a0ad]"
                            }`}
                          >
                            {front.title}
                          </h3>
                          <p className="mt-1 text-[15px] leading-relaxed text-[#94a0ad]">
                            {front.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-9">
                  <Cta to="/o-grupo" variant="solid">
                    Conheça nossa atuação
                  </Cta>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 | ECOSSISTEMA CONECTADO — SVG BEZIER NODE GRAPH */}
        <section id="conexoes" className="border-t border-white/[0.07] py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <Eyebrow className="mb-4">Atuação integrada</Eyebrow>
                <h2 className="section-display">
                  Diferentes competências conectadas em um só ecossistema.
                </h2>
              </div>
              <p className="text-[16px] leading-relaxed text-[#94a0ad]">
                Unimos estratégia, mídia, audiovisual, tecnologia e conhecimento compartilhado para
                responder de forma completa aos desafios dos negócios.
              </p>
            </div>
            <EcosystemGraph />
          </div>
        </section>

        {/* 06 | HUB IA — 4-COLUMN ARCHITECTURAL SQUIRCLE CARDS */}
        <section id="hub-ia" className="border-t border-white/[0.07] py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <Eyebrow className="mb-4">Hub IA</Eyebrow>
                <h2 className="section-display">
                  Um espaço para pensar o presente e construir o futuro.
                </h2>
              </div>
              <div className="space-y-4">
                <p className="text-[16px] leading-relaxed text-[#94a0ad]">{TEXT.hub2}</p>
                <Cta to="/hub-ia" variant="line">
                  Conheça o Hub IA
                </Cta>
              </div>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HUB_PILLARS.map((pillar, idx) => {
                const Icon = HUB_ICONS[idx] ?? Users;
                return (
                  <article
                    key={pillar.n}
                    className="surface-card flex flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-[#0a2431] text-[#84daf2]">
                      <Icon className="size-5" />
                    </div>
                    <div className="mt-10">
                      <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#f2f5f7]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#94a0ad]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 07 | SOLUÇÕES & NUMVAPT — REAL WEBSITE SHOWCASE */}
        <section id="solucoes" className="border-t border-white/[0.07] pt-24 md:pt-32">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <Eyebrow className="mb-4">Soluções próprias</Eyebrow>
                <h2 className="section-display">
                  Da troca de ideias à criação de novas soluções.
                </h2>
              </div>
              <p className="text-[16px] leading-relaxed text-[#94a0ad]">{TEXT.solucoes}</p>
            </div>

            <div className="surface-card mt-14 overflow-hidden p-4 md:p-6">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <a
                  href={EXTERNAL.numvaptSite}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-[20px] border border-white/[0.09] bg-white lg:col-span-7"
                >
                  <div className="flex items-center justify-between border-b border-black/10 bg-[#f6f7f9] px-4 py-2.5 text-[12px] text-[#546278]">
                    <span className="font-medium">numvapt.com</span>
                    <ArrowUpRight className="size-3.5" />
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/numvapt-site-preview.png"
                      alt="Amostra real do site oficial do NumVapt"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </a>

                <div className="p-2 lg:col-span-5 lg:p-4">
                  <div className="inline-flex rounded-xl bg-[#f2f5f7] px-4 py-2">
                    <img
                      src={NUMVAPT.logo}
                      alt="Logo NumVapt"
                      loading="lazy"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <h3 className="card-display mt-6 text-[#f2f5f7]">{NUMVAPT.cardHeadline}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#94a0ad]">
                    {NUMVAPT.shortDescription}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Cta to="/numvapt" variant="solid">
                      Conheça o NumVapt
                    </Cta>
                    <Cta href={EXTERNAL.numvaptSite} variant="glass">
                      Acessar site
                    </Cta>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 08 | PERGUNTAS FREQUENTES INTERATIVAS */}
        <section id="perguntas" className="border-t border-white/[0.07] pt-24 md:pt-32">
          <div className="mx-auto max-w-[1200px] px-6">
            <InteractiveFaq />
          </div>
        </section>
      </div>

      {/* 09 | CLOSING 3D LAPTOP STAGE (Reverse closing animation into Contact CTA) */}
      <Suspense fallback={<div className="h-[70svh] bg-[#02070b]" />}>
        <LaptopStage3D mode="closing" />
      </Suspense>
    </div>
  );
}
