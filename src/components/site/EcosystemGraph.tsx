import { useState } from "react";
import { BrainCircuit, Code2, Film, Layers, Megaphone, TrendingUp, Users } from "lucide-react";
import { BRAND, EXTERNAL } from "@/lib/site";
import { Cta } from "./Text";

interface NodeSpec {
  id: string;
  label: string;
  subtitle?: string;
  x: number;
  y: number;
  logo?: string;
  logoLightBg?: boolean;
  logoClass?: string;
  icon?: typeof Code2;
  href?: string;
  highlight?: boolean;
  isBrand?: boolean;
}

const NODES: NodeSpec[] = [
  {
    id: "respira",
    label: "Respira",
    subtitle: "Marketing e comunicação",
    x: 205,
    y: 66,
    logo: "/brand/respira-logo-white.png",
    logoClass: "h-6 max-w-[54px]",
    href: "https://respiracomunicacao.com.br/",
    highlight: true,
    isBrand: true,
  },
  {
    id: "branding",
    label: "Branding",
    x: 355,
    y: 132,
    icon: Megaphone,
  },
  {
    id: "muran",
    label: "Muran",
    subtitle: "Performance digital",
    x: 72,
    y: 200,
    logo: "/brand/muran-logo-white.svg",
    logoClass: "h-4 max-w-[56px]",
    href: "https://muranmarketing.com.br/",
    highlight: true,
    isBrand: true,
  },
  {
    id: "performance",
    label: "Performance",
    x: 215,
    y: 200,
    icon: TrendingUp,
    highlight: true,
  },
  {
    id: "home-produtora",
    label: "Home Produtora",
    subtitle: "Produção audiovisual",
    x: 205,
    y: 334,
    logo: "/brand/home-produtora-logo.svg",
    logoClass: "h-9 max-w-[54px]",
    href: "https://vivid-story-collective.lovable.app/",
    highlight: true,
    isBrand: true,
  },
  {
    id: "audiovisual",
    label: "Audiovisual",
    x: 355,
    y: 268,
    icon: Film,
  },
  {
    id: "tecnologia",
    label: "Tecnologia",
    subtitle: "Sistemas e apps",
    x: 645,
    y: 132,
    icon: Code2,
    highlight: true,
    isBrand: true,
  },
  {
    id: "sistemas",
    label: "Apps & Sistemas",
    x: 795,
    y: 66,
    icon: Layers,
  },
  {
    id: "hub-ia",
    label: "Hub IA",
    subtitle: "Conexões & inovação",
    x: 785,
    y: 200,
    icon: BrainCircuit,
    highlight: true,
    isBrand: true,
  },
  {
    id: "conexoes",
    label: "Conexões",
    x: 928,
    y: 200,
    icon: Users,
  },
  {
    id: "numvapt",
    label: "NumVapt",
    subtitle: "Marketing com IA",
    x: 645,
    y: 268,
    logo: "/brand/numvapt-logo.png",
    logoLightBg: true,
    logoClass: "h-6 max-w-[52px]",
    href: EXTERNAL.numvaptSite,
    highlight: true,
    isBrand: true,
  },
  {
    id: "solucoes",
    label: "Soluções IA",
    x: 795,
    y: 334,
    icon: BrainCircuit,
  },
];

const PATHS = [
  { d: "M 205 66 C 280 66, 305 132, 355 132 C 402 132, 412 184, 448 184", delay: "0s" },
  { d: "M 72 200 L 215 200 L 448 200", delay: "0.7s" },
  { d: "M 205 334 C 280 334, 305 268, 355 268 C 402 268, 412 216, 448 216", delay: "1.4s" },
  { d: "M 795 66 C 720 66, 695 132, 645 132 C 598 132, 588 184, 552 184", delay: "0.35s" },
  { d: "M 928 200 L 785 200 L 552 200", delay: "1.05s" },
  { d: "M 795 334 C 720 334, 695 268, 645 268 C 598 268, 588 216, 552 216", delay: "1.75s" },
];

const MOBILE_BRANDS = NODES.filter((n) => n.isBrand);

export function EcosystemGraph() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="mt-14">
      <div className="relative mx-auto hidden aspect-[1000/400] w-full max-w-[1060px] md:block">
        <svg
          viewBox="0 0 1000 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          {PATHS.map((p, idx) => (
            <g key={idx}>
              <path d={p.d} fill="none" stroke="rgba(242,245,247,0.12)" strokeWidth="1.25" />
              <path
                d={p.d}
                fill="none"
                stroke="#2bb3d6"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="bezier-pulse"
                style={{ animationDelay: p.delay }}
              />
            </g>
          ))}

          {[184, 200, 216].map((py) => (
            <g key={py}>
              <circle cx="448" cy={py} r="3.2" fill="#2bb3d6" />
              <circle cx="552" cy={py} r="3.2" fill="#2bb3d6" />
            </g>
          ))}
        </svg>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <div className="absolute left-1/2 top-1/2 size-[196px] -translate-x-1/2 -translate-y-1/2 rounded-[42px] border border-[#2bb3d6]/12" />
          <div className="absolute left-1/2 top-1/2 size-[162px] -translate-x-1/2 -translate-y-1/2 rounded-[35px] border border-[#2bb3d6]/22" />
          <div className="absolute left-1/2 top-1/2 size-[130px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-[#2bb3d6]/38" />
        </div>

        {/* Central Grupo G3MB Hub with smooth hover zoom */}
        <div
          onMouseEnter={() => setHoveredId("g3mb-hub")}
          onMouseLeave={() => setHoveredId(null)}
          className={`absolute left-1/2 top-1/2 flex size-[106px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[24px] border bg-[radial-gradient(circle_at_50%_65%,rgba(0,121,161,0.45),#071219_78%)] transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${
            hoveredId === "g3mb-hub"
              ? "z-30 scale-[1.2] border-[#84daf2] shadow-[0_0_95px_-8px_rgba(43,179,214,0.95)]"
              : "z-10 border-[#2bb3d6]/55 shadow-[0_0_75px_-12px_rgba(43,179,214,0.7)]"
          }`}
        >
          <img src={BRAND.logoWhite} alt="Grupo G3MB" className="h-8 w-auto object-contain" />
        </div>

        {NODES.map((node) => {
          const Icon = node.icon;
          const isHovered = hoveredId === node.id;
          const isDimmed = hoveredId !== null && !isHovered && hoveredId !== "g3mb-hub";

          const tileInner = (
            <div
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group flex flex-col items-center transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${
                isHovered
                  ? node.isBrand
                    ? "scale-[1.35]"
                    : "scale-[1.18]"
                  : isDimmed
                    ? "scale-95 opacity-45"
                    : "scale-100 opacity-100"
              }`}
            >
              <div
                className={`flex size-[72px] items-center justify-center rounded-[20px] border transition-all duration-300 ${
                  isHovered
                    ? "border-[#84daf2] bg-[#0e1e28] shadow-[0_0_52px_-6px_rgba(43,179,214,0.9)]"
                    : node.highlight
                      ? "border-[#2bb3d6]/45 bg-[#0c161d] shadow-[0_0_32px_-10px_rgba(43,179,214,0.55)]"
                      : "border-white/[0.11] bg-[#0b1015]"
                }`}
              >
                {node.logo ? (
                  <div
                    className={
                      node.logoLightBg
                        ? "flex items-center justify-center rounded-lg bg-[#f2f5f7] px-1.5 py-1"
                        : "flex items-center justify-center"
                    }
                  >
                    <img
                      src={node.logo}
                      alt={node.label}
                      loading="lazy"
                      className={`w-auto object-contain transition-transform duration-300 ${
                        node.logoClass ?? "h-6 max-w-[54px]"
                      }`}
                    />
                  </div>
                ) : Icon ? (
                  <Icon className="size-6 text-[#84daf2]" />
                ) : null}
              </div>

              <span
                className={`mt-2 whitespace-nowrap text-[12px] font-medium transition-colors duration-200 ${
                  isHovered ? "text-white" : "text-[#94a0ad]"
                }`}
              >
                {node.label}
              </span>

              {node.subtitle && (
                <span
                  className={`mt-0.5 whitespace-nowrap text-[10px] text-[#84daf2] transition-all duration-200 ${
                    isHovered ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  {node.subtitle}
                </span>
              )}
            </div>
          );

          return (
            <div
              key={node.id}
              style={{ left: `${node.x / 10}%`, top: `${node.y / 4}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-[z-index] ${
                isHovered ? "z-30" : "z-10"
              }`}
            >
              {node.href ? (
                <a href={node.href} target="_blank" rel="noreferrer" className="block">
                  {tileInner}
                </a>
              ) : (
                tileInner
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Ecosystem Grid: all 6 core brands/pillars with clean touch zoom feedback */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
        {MOBILE_BRANDS.map((node) => {
          const Icon = node.icon;
          const card = (
            <div className="flex h-full flex-col items-center justify-center rounded-[18px] border border-white/[0.1] bg-[#0c1217] p-4 text-center transition-transform duration-200 active:scale-[1.04]">
              <div className="flex h-10 items-center justify-center">
                {node.logo ? (
                  <div
                    className={
                      node.logoLightBg
                        ? "flex items-center justify-center rounded-lg bg-[#f2f5f7] px-2 py-1"
                        : "flex items-center justify-center"
                    }
                  >
                    <img
                      src={node.logo}
                      alt={node.label}
                      className={`w-auto object-contain ${node.logoClass ?? "h-6 max-w-[60px]"}`}
                    />
                  </div>
                ) : Icon ? (
                  <Icon className="size-6 text-[#84daf2]" />
                ) : null}
              </div>
              <span className="mt-2.5 text-[13px] font-medium text-[#f2f5f7]">{node.label}</span>
              {node.subtitle && (
                <span className="mt-0.5 text-[11px] text-[#94a0ad]">{node.subtitle}</span>
              )}
            </div>
          );

          return node.href ? (
            <a key={node.id} href={node.href} target="_blank" rel="noreferrer" className="block">
              {card}
            </a>
          ) : (
            <div key={node.id}>{card}</div>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Cta to="/o-grupo" variant="solid">
          Conheça as empresas do grupo
        </Cta>
      </div>
    </div>
  );
}
