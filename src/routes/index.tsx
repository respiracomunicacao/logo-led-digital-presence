import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BrainCircuit, Compass, Network, Users } from "lucide-react";
import { Cta, Eyebrow } from "@/components/site/Text";
import { EcosystemGraph } from "@/components/site/EcosystemGraph";
import { InteractiveFaq } from "@/components/site/InteractiveFaq";
import { BRAND, COMPANIES, EXTERNAL, FRONTS, HUB_PILLARS, NUMVAPT, TEXT } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/scene-store";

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
  const empresasTrackRef = useRef<HTMLDivElement>(null);
  const grupoTrackRef = useRef<HTMLDivElement>(null);

  const [activeCompany, setActiveCompany] = useState(0);
  const [drumTurn, setDrumTurn] = useState(0); // continuous 0..3 for smooth 3D cylindrical rotation
  const [activeFront, setActiveFront] = useState(0);
  const [stackLift, setStackLift] = useState(0); // 0..1 isometric stack separation

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) {
      setStackLift(1);
      return;
    }

    const triggers: ScrollTrigger[] = [];

    // Smooth 3D Cylindrical Drum synced to scroll (#empresas)
    if (empresasTrackRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: empresasTrackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const val = self.progress * (COMPANIES.length - 1);
            setDrumTurn(val);
            setActiveCompany(Math.round(val));
          },
        }),
      );
    }

    // Isometric Exploded 3D Card Stack for O Grupo (#o-grupo)
    if (grupoTrackRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: grupoTrackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            setStackLift(Math.min(1, p * 1.45));
            const idx = Math.min(FRONTS.length - 1, Math.floor(p * FRONTS.length));
            setActiveFront(idx);
          },
        }),
      );
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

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

        {/* 03 | NOSSAS EMPRESAS — EXACT 3D CYLINDRICAL DRUM CAROUSEL */}
        <section
          id="empresas"
          ref={empresasTrackRef}
          className="relative border-t border-white/[0.07] lg:h-[280svh]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-20 lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:py-0">
            <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              {/* Left: Clean Borderless Numbered List matching reference */}
              <div>
                <h2 className="section-display max-w-[13ch]">
                  Especialistas em suas áreas. Parceiros na construção.
                </h2>

                <div className="mt-10 space-y-5">
                  {COMPANIES.map((c, idx) => {
                    const isActive = idx === activeCompany;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setActiveCompany(idx);
                          setDrumTurn(idx);
                        }}
                        className="w-full text-left transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span
                            className={`w-4 text-[13px] font-medium tabular-nums transition-colors ${
                              isActive ? "text-[#2bb3d6]" : "text-[#94a0ad]/45"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <h3
                              className={`text-[21px] font-normal tracking-[-0.025em] transition-colors md:text-[23px] ${
                                isActive ? "text-[#f2f5f7]" : "text-[#94a0ad]/55 hover:text-[#94a0ad]"
                              }`}
                            >
                              {c.name}
                            </h3>
                            <div
                              className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                              style={{
                                gridTemplateRows: isActive ? "1fr" : "0fr",
                                opacity: isActive ? 1 : 0,
                              }}
                            >
                              <div className="overflow-hidden">
                                <p className="max-w-md pb-1 pt-2.5 text-[15px] leading-relaxed text-[#94a0ad]">
                                  {c.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: 3D Cylindrical Drum with top/bottom tilted neighbors faded via vertical mask */}
              <div
                className="relative flex h-[600px] w-full items-center justify-center sm:h-[660px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                }}
              >
                <div className="relative h-[400px] w-full [perspective:1100px] sm:h-[420px]">
                  <div className="relative h-full w-full [transform-style:preserve-3d]">
                    {COMPANIES.map((c, idx) => {
                      const delta = idx - drumTurn; // 0 = center, -1 = top neighbor, +1 = bottom neighbor
                      const absDelta = Math.abs(delta);
                      const angle = delta * 54; // steep 3D drum tilt showing previous above & next below
                      const visible = absDelta < 1.55;
                      const opacity = absDelta < 0.35 ? 1 : Math.max(0, 0.38 - (absDelta - 0.35) * 0.3);

                      return (
                        <article
                          key={c.id}
                          style={{
                            transform: `translate3d(0, 0, -430px) rotateX(${-angle}deg) translate3d(0, 0, 430px)`,
                            opacity: visible ? opacity : 0,
                            pointerEvents: absDelta < 0.4 ? "auto" : "none",
                            zIndex: Math.round(20 - absDelta * 10),
                            transition: "opacity 220ms ease",
                          }}
                          className="surface-card absolute inset-0 flex flex-col justify-between bg-[#0a1014] p-7 md:p-9"
                        >
                          {/* Minimal macOS-style window header matching reference */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-white/15" />
                                <span className="size-2.5 rounded-full bg-white/15" />
                                <span className="size-2.5 rounded-full bg-white/15" />
                              </div>
                              <span className="text-[13px] font-medium text-[#94a0ad]">
                                {c.area}
                              </span>
                            </div>
                            <span className="text-[12px] text-[#94a0ad]/60">G3MB</span>
                          </div>

                          <div className="my-5">
                            <div className="flex h-16 items-center">
                              {c.logo ? (
                                <img
                                  src={c.logo}
                                  alt={`Logo ${c.name}`}
                                  loading="lazy"
                                  className={`w-auto object-contain object-left ${c.logoClass ?? "h-11 max-w-[170px]"}`}
                                />
                              ) : (
                                <h3 className="text-3xl font-medium tracking-[-0.03em] text-[#f2f5f7]">
                                  {c.name}
                                </h3>
                              )}
                            </div>

                            <div className="mt-5 rounded-[18px] border border-white/[0.07] bg-[#060a0d] p-5">
                              <p className="text-[15px] leading-relaxed text-[#f2f5f7]/85">
                                {c.description}
                              </p>
                              <div className="mt-4 flex flex-wrap gap-2">
                                {c.capabilities.map((cap, ci) => (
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

                          <div className="flex items-center justify-between pt-2">
                            <Cta href={c.href} variant={c.href ? "solid" : "glass"}>
                              Conheça a {c.name}
                            </Cta>
                            <Cta to="/o-grupo" variant="line">
                              Ver todas
                            </Cta>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 | O GRUPO — ISOMETRIC EXPLODED 3D CARD STACK */}
        <section
          id="o-grupo"
          ref={grupoTrackRef}
          className="relative border-t border-white/[0.07] lg:h-[220svh]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-24 lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:py-0">
            <div className="grid w-full items-center gap-14 lg:grid-cols-2">
              {/* Left: Isometric Exploded 3D Card Stack */}
              <div className="relative flex h-[380px] items-center justify-center [perspective:1200px] sm:h-[440px]">
                <div
                  className="relative h-[240px] w-[300px] [transform-style:preserve-3d] sm:h-[270px] sm:w-[390px]"
                  style={{
                    transform: `rotateX(56deg) rotateZ(${-38 + stackLift * 10}deg)`,
                  }}
                >
                  {FRONTS.map((front, idx) => {
                    const zOffset = idx * 105 * stackLift;
                    const isActive = idx === activeFront;
                    return (
                      <div
                        key={front.n}
                        style={{
                          transform: `translateZ(${zOffset}px)`,
                        }}
                        className={`absolute inset-0 flex flex-col justify-between rounded-[26px] border p-6 transition-all duration-500 ${
                          isActive
                            ? "border-[#2bb3d6]/65 bg-[#0a1a24]/95 shadow-[0_0_65px_-16px_rgba(43,179,214,0.6)]"
                            : "border-white/[0.12] bg-[#080e13]/90"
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
                        onClick={() => {
                          setActiveFront(idx);
                          setStackLift(1);
                        }}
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
