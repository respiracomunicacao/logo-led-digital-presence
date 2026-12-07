import { useCallback, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import hub1 from "@/assets/hub1.webp.asset.json";
import hub2 from "@/assets/hub2.webp.asset.json";
import { useScrollFx } from "@/components/site/fx";
import { Cta, Eyebrow, MaskText } from "@/components/site/Text";
import { COMPANIES, FRONTS, HUB_PILLARS, TEXT } from "@/lib/site";
import { sceneStore } from "@/lib/scene-store";

const DESC = "Conectamos empresas, pessoas e conhecimentos para desenvolver soluções, impulsionar negócios e criar novas oportunidades.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grupo G3MB — O potencial de cada um. A força de todos." },
      { name: "description", content: DESC },
      { property: "og:title", content: "Grupo G3MB — The Power of Connection" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const CHAPTERS = ["Início", "O Grupo", "Empresas", "Hub IA", "Soluções", "Contato"];

function Home() {
  const root = useRef<HTMLDivElement>(null);

  const timelines = useCallback((reduced: boolean) => {
    const el = root.current;
    if (!el) return;
    // Chapter progress drives the WebGL ribbon states.
    el.querySelectorAll<HTMLElement>("[data-chapter]").forEach((sec) => {
      const i = Number(sec.dataset["chapter"]);
      ScrollTrigger.create({
        trigger: sec,
        start: i === 0 ? "top top" : "top 70%",
        end: "bottom 70%",
        onUpdate: (st) => (sceneStore.chapter = i + st.progress * (i === 5 ? 0 : 0.999)),
        onToggle: (st) => {
          if (st.isActive) el.querySelectorAll("[data-dot]").forEach((d, di) => d.toggleAttribute("data-active", di === i));
        },
      });
    });
    if (reduced) return;
    // Hero entrance + scroll-out.
    gsap.from(".hero-word", { yPercent: 115, duration: 1.3, ease: "power4.out", stagger: 0.06, delay: 0.2 });
    gsap.from(".hero-sub", { opacity: 0, y: 24, duration: 1.2, delay: 0.9, ease: "power3.out" });
    gsap.to(".hero-title", { scale: 0.72, yPercent: -18, opacity: 0.25, transformOrigin: "left top", ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    // Three fronts: lines draw as the section passes.
    gsap.utils.toArray<SVGPathElement>(".front-path").forEach((p) => {
      const len = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 50%", scrub: true } });
    });
    // Horizontal companies track (desktop).
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = el.querySelector<HTMLElement>(".h-track");
      const pin = el.querySelector<HTMLElement>(".h-pin");
      if (!track || !pin) return;
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      track.querySelectorAll<HTMLElement>(".panel-img").forEach((img) => {
        gsap.fromTo(img, { xPercent: -12 }, { xPercent: 12, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      track.querySelectorAll<HTMLElement>(".panel-clip").forEach((c) => {
        gsap.fromTo(c, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: c, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true } });
      });
    });
    // Hub kinetic words.
    gsap.fromTo(".kinetic", { xPercent: 10 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: ".hub", start: "top bottom", end: "bottom top", scrub: true } });
    // Device mockups enter with scroll.
    gsap.fromTo(".device-a", { y: 160, rotate: -8, opacity: 0 }, { y: 0, rotate: -4, opacity: 1, ease: "none", scrollTrigger: { trigger: ".devices", start: "top 90%", end: "center 55%", scrub: true } });
    gsap.fromTo(".device-b", { y: 260, rotate: 10, opacity: 0 }, { y: 0, rotate: 5, opacity: 1, ease: "none", scrollTrigger: { trigger: ".devices", start: "top 90%", end: "center 45%", scrub: true } });
    // Final convergence type.
    gsap.fromTo(".final-type", { letterSpacing: "0.2em", opacity: 0.2 }, { letterSpacing: "-0.04em", opacity: 1, ease: "none", scrollTrigger: { trigger: ".final", start: "top 85%", end: "center center", scrub: true } });
    return () => mm.revert();
  }, []);

  useScrollFx(root, timelines);

  return (
    <div ref={root}>
      {/* Chapter index */}
      <ol aria-hidden className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 text-[0.65rem] text-mist mix-blend-difference xl:flex">
        {CHAPTERS.map((c, i) => (
          <li key={c} data-dot data-active={i === 0 ? "" : undefined} className="flex items-center justify-end gap-3 transition-colors data-[active]:text-paper">
            <span className="h-px w-3 bg-current transition-all [li[data-active]_&]:w-8" />0{i + 1}
          </li>
        ))}
      </ol>

      {/* 01 HERO */}
      <section data-chapter="0" data-theme="dark" className="hero relative flex min-h-svh items-center overflow-hidden grain">
        <div className="relative z-[2] mx-auto w-full max-w-[1600px] px-6 pt-24 md:px-12">
          <Eyebrow className="hero-sub mb-10 text-mist">Grupo G3MB</Eyebrow>
          <h1 className="hero-title display-xl max-w-[11ch]">
            {["O potencial", "de cada um."].map((l) => (
              <span key={l} className="block">{l.split(" ").map((w) => <span key={w} className="mask-line"><span className="hero-word">{w}&nbsp;</span></span>)}</span>
            ))}
            {["A força", "de todos."].map((l) => (
              <span key={l} className="block text-glow">{l.split(" ").map((w) => <span key={w} className="mask-line"><span className="hero-word">{w}&nbsp;</span></span>)}</span>
            ))}
          </h1>
          <div className="hero-sub mt-12 flex max-w-md flex-col gap-10">
            <p className="text-lg leading-relaxed text-paper/80">{DESC}</p>
            <div><Cta to="/o-grupo">Conheça o G3MB</Cta></div>
          </div>
        </div>
        <div aria-hidden className="absolute bottom-8 left-1/2 z-[2] -translate-x-1/2 text-[0.65rem] tracking-[0.3em] text-mist">ROLE</div>
      </section>

      {/* 02 O GRUPO */}
      <section data-chapter="1" data-theme="light" className="relative section-light py-32 md:py-48">
        <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-12">
          <div className="md:col-span-7">
            <Eyebrow className="mb-10 text-slate">O Grupo</Eyebrow>
            <MaskText lines={["Diferentes expertises.", "Uma visão em comum."]} accentFrom={1} className="display-lg [&_.text-glow]:text-brand" />
          </div>
          <div data-fade className="space-y-6 text-lg leading-relaxed text-slate md:col-span-4 md:col-start-9 md:pt-32">
            <p>{TEXT.grupo1}</p>
            <p>{TEXT.grupo2}</p>
            <Cta to="/o-grupo" variant="line" className="text-abyss">Conheça nossa atuação</Cta>
          </div>
        </div>
        <div className="relative z-[2] mx-auto mt-32 grid max-w-[1600px] gap-px px-6 md:grid-cols-3 md:px-12">
          {FRONTS.map((f, i) => (
            <div key={f.n} data-fade className="relative border-t border-abyss/20 pt-8 pb-16 md:pr-10">
              <svg viewBox="0 0 300 80" className="mb-8 h-16 w-full" aria-hidden>
                <path className="front-path" d={["M0 60 C 80 0, 160 80, 300 20", "M0 20 C 100 80, 200 0, 300 60", "M0 40 C 60 0, 120 80, 180 40 S 260 0, 300 40"][i]} fill="none" stroke="var(--brand)" strokeWidth="2" />
              </svg>
              <span className="font-display text-sm text-brand">{f.n}</span>
              <h3 className="mt-3 text-3xl font-medium">{f.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 03 EMPRESAS */}
      <section data-chapter="2" data-theme="dark" className="relative bg-abyss">
        <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-10 px-6 pt-32 pb-16 md:grid-cols-12 md:px-12">
          <div className="md:col-span-8">
            <Eyebrow className="mb-10 text-mist">Nossas empresas</Eyebrow>
            <MaskText lines={["Especialistas em suas áreas.", "Parceiros na construção de soluções."]} accentFrom={1} className="display-md" />
          </div>
          <p data-fade className="self-end text-mist md:col-span-4">{TEXT.empresas}</p>
        </div>
        <div className="h-pin relative z-[2] overflow-hidden lg:h-svh">
          <div className="h-track flex flex-col gap-6 px-6 pb-24 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-12 lg:pb-0">
            {COMPANIES.map((c) => (
              <article key={c.n} className="panel group relative grid min-h-[78svh] overflow-hidden bg-card lg:h-[78svh] lg:w-[min(78vw,1100px)] lg:grid-cols-[1.1fr_1fr]">
                <div className="panel-clip relative min-h-[45svh] overflow-hidden">
                  <img src={c.img} alt={`${c.name} — ${c.area}`} loading="lazy" className="panel-img absolute inset-0 h-full w-[124%] -translate-x-[12%] object-cover lg:w-[124%]" />
                </div>
                <div className="flex flex-col justify-between p-8 lg:p-14">
                  <span className="font-display text-[clamp(4rem,10vw,9rem)] leading-none text-paper/10">{c.n}</span>
                  <div>
                    <p className="eyebrow text-glow">{c.area}</p>
                    <h3 className="display-md mt-4">{c.name}</h3>
                    <div className="mt-10"><Cta href={c.href} variant="line">Conheça a {c.name}</Cta></div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 HUB IA */}
      <section data-chapter="3" data-theme="dark" className="hub relative overflow-hidden bg-ink py-32 md:py-48">
        <div aria-hidden className="kinetic relative z-[2] whitespace-nowrap font-display text-[clamp(4rem,13vw,13rem)] leading-none text-paper/90">
          {HUB_PILLARS.map((w, i) => (
            <span key={w} className={i % 2 ? "text-transparent [-webkit-text-stroke:1px_var(--mist)]" : ""}>{w}. </span>
          ))}
        </div>
        <div className="relative z-[2] mx-auto mt-24 grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:px-12">
          <div data-clip className="relative aspect-[16/10] overflow-hidden md:col-span-7">
            <img data-parallax src={hub1.url} alt="Público acompanhando palestra em encontro empresarial" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-end md:col-span-5">
            <Eyebrow className="mb-8 text-mist">Hub IA</Eyebrow>
            <MaskText lines={["Um espaço para pensar", "o presente e construir", "o futuro."]} accentFrom={2} className="display-md" />
            <p data-fade className="mt-8 text-mist">{TEXT.hub}</p>
            <div className="mt-10"><Cta to="/hub-ia">Conheça o Hub IA</Cta></div>
          </div>
          <div data-clip className="relative aspect-[16/9] overflow-hidden md:col-span-5 md:col-start-8 md:-mt-10">
            <img data-parallax src={hub2.url} alt="Executivos em discussão colaborativa" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 05 SOLUÇÕES */}
      <section data-chapter="4" data-theme="dark" className="relative overflow-hidden bg-abyss py-32 md:py-48">
        <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-12">
          <div className="md:col-span-6">
            <Eyebrow className="mb-10 text-mist">Soluções</Eyebrow>
            <MaskText lines={["Da troca de ideias", "à criação de", "novas soluções."]} accentFrom={2} className="display-md" />
            <p data-fade className="mt-8 max-w-md text-mist">{TEXT.solucoes}</p>
            <div className="mt-16 border-t pt-10">
              <p className="font-display text-4xl font-semibold italic">Num<span className="text-glow">Vapt</span></p>
              <h3 className="mt-4 max-w-md text-2xl">Inteligência artificial para simplificar o marketing de pequenos negócios.</h3>
              <p className="mt-4 max-w-md text-mist">{TEXT.numvapt}</p>
              <div className="mt-10 flex flex-wrap gap-6">
                <Cta to="/numvapt">Conheça o NumVapt</Cta>
                <Cta to="/solucoes" variant="line">Explore nossas soluções</Cta>
              </div>
            </div>
          </div>
          <div className="devices relative min-h-[520px] md:col-span-6">
            <DeviceFrame className="device-a absolute left-0 top-10 w-[78%] aspect-[16/10]" label="Captura da plataforma (desktop)" />
            <DeviceFrame className="device-b absolute bottom-0 right-4 w-[34%] aspect-[9/19] rounded-[1.6rem]" label="Captura (mobile)" />
          </div>
        </div>
      </section>

      {/* 06 CONTATO */}
      <section data-chapter="5" data-theme="dark" className="final relative flex min-h-svh items-center justify-center overflow-hidden py-32 text-center grain">
        <div className="relative z-[2] mx-auto max-w-[1400px] px-6">
          <Eyebrow className="mb-10 justify-center text-mist">Contato</Eyebrow>
          <h2 className="final-type display-lg">
            Novas oportunidades começam com <span className="text-glow">boas conexões.</span>
          </h2>
          <div className="mt-14"><Cta to="/contato">Conecte-se com o G3MB</Cta></div>
        </div>
      </section>
    </div>
  );
}

/** Replaceable slot for real NumVapt screenshots — no invented UI. */
function DeviceFrame({ className, label }: { className: string; label: string }) {
  return (
    <div className={`${className} overflow-hidden rounded-lg border border-paper/20 bg-card/70 p-2 shadow-[0_40px_80px_-30px_var(--brand)] backdrop-blur-md`}>
      <div className="flex h-full items-center justify-center rounded-md border border-dashed border-paper/20 bg-abyss/60 p-4 text-center text-xs text-mist">
        {label}
        <br />— espaço reservado
      </div>
    </div>
  );
}
