import { cn } from "@/lib/utils";

type VisualVariant = "respira" | "muran" | "home-produtora" | "tecnologia" | "hub-ia" | "numvapt";

interface EditorialVisualProps {
  variant: VisualVariant;
  className?: string;
}

/**
 * Art-directed architectural visuals for each G3MB unit, Hub IA, and NumVapt.
 * 100% vector + CSS lighting so every panel renders crisp at any resolution locally
 * and can later be swapped with studio photography seamlessly.
 */
export function EditorialVisual({ variant, className }: EditorialVisualProps) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#06111a] select-none",
        className,
      )}
    >
      {/* Shared architectural grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {variant === "respira" && (
        <>
          <div className="absolute -right-20 -top-20 size-96 rounded-full bg-[#0079A1]/40 blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-[#38C6E8]/25 blur-3xl" />
          <svg viewBox="0 0 640 420" className="relative h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="respira-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38C6E8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0079A1" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx="320"
                cy="210"
                r={58 + i * 36}
                fill="none"
                stroke="url(#respira-g)"
                strokeWidth={i === 2 ? 2.2 : 1}
                strokeDasharray={i % 2 ? "6 8" : undefined}
                opacity={0.85 - i * 0.13}
              />
            ))}
            <path
              d="M90 310 C 200 100, 440 320, 550 110"
              fill="none"
              stroke="#F4F5F2"
              strokeWidth="2"
              opacity="0.7"
            />
            <circle cx="320" cy="210" r="14" fill="#38C6E8" />
          </svg>
        </>
      )}

      {variant === "muran" && (
        <>
          <div className="absolute left-1/4 top-1/4 size-80 rounded-full bg-[#0079A1]/45 blur-3xl animate-pulse-slow" />
          <svg viewBox="0 0 640 420" className="relative h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="muran-bar" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#0079A1" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#38C6E8" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {[80, 130, 165, 220, 260, 310].map((h, i) => (
              <rect
                key={i}
                x={110 + i * 74}
                y={370 - h}
                width="44"
                height={h}
                rx="4"
                fill="url(#muran-bar)"
                opacity={0.45 + i * 0.1}
              />
            ))}
            <polyline
              points="132,290 206,238 280,205 354,152 428,112 502,62"
              fill="none"
              stroke="#F4F5F2"
              strokeWidth="2.4"
            />
            {[
              [132, 290],
              [280, 205],
              [428, 112],
              [502, 62],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5.5" fill="#38C6E8" stroke="#F4F5F2" strokeWidth="1.5" />
            ))}
          </svg>
        </>
      )}

      {variant === "home-produtora" && (
        <>
          <div className="absolute right-10 top-12 size-80 rounded-full bg-[#38C6E8]/30 blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-10 left-12 size-64 rounded-full bg-[#546278]/35 blur-3xl" />
          <svg viewBox="0 0 640 420" className="relative h-full w-full" aria-hidden>
            {/* Anamorphic cinema aperture */}
            <circle cx="320" cy="210" r="138" fill="none" stroke="#546278" strokeWidth="1.5" opacity="0.6" />
            <circle cx="320" cy="210" r="98" fill="none" stroke="#38C6E8" strokeWidth="2" opacity="0.85" />
            <circle cx="320" cy="210" r="56" fill="rgba(0,121,161,0.22)" stroke="#F4F5F2" strokeWidth="1.2" />
            {/* Anamorphic horizontal lens flare */}
            <line x1="40" y1="210" x2="600" y2="210" stroke="#38C6E8" strokeWidth="2" opacity="0.65" />
            <polygon points="306,188 346,210 306,232" fill="#F4F5F2" opacity="0.92" />
            {/* Cinema crop brackets */}
            <path d="M70 70 H110 M70 70 V110 M570 70 H530 M570 70 V110 M70 350 H110 M70 350 V310 M570 350 H530 M570 350 V310" stroke="#94A0B2" strokeWidth="1.5" opacity="0.6" />
          </svg>
        </>
      )}

      {variant === "tecnologia" && (
        <>
          <div className="absolute left-1/3 top-1/3 size-96 rounded-full bg-[#0079A1]/35 blur-3xl animate-pulse-slow" />
          <svg viewBox="0 0 640 420" className="relative h-full w-full" aria-hidden>
            {/* Isometric modular architecture cubes */}
            {[
              [320, 125, "#38C6E8"],
              [220, 185, "#0079A1"],
              [420, 185, "#546278"],
              [320, 245, "#0079A1"],
            ].map(([cx, cy, stroke], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy})`}>
                <polygon
                  points="0,-54 78,-14 0,26 -78,-14"
                  fill="rgba(0,121,161,0.16)"
                  stroke={String(stroke)}
                  strokeWidth="1.8"
                />
                <polygon
                  points="-78,-14 0,26 0,88 -78,48"
                  fill="rgba(7,19,28,0.65)"
                  stroke={String(stroke)}
                  strokeWidth="1.2"
                />
                <polygon
                  points="78,-14 0,26 0,88 78,48"
                  fill="rgba(56,198,232,0.1)"
                  stroke={String(stroke)}
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </svg>
        </>
      )}

      {variant === "hub-ia" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(56,198,232,0.28),transparent_60%)]" />
          <svg viewBox="0 0 800 500" className="relative h-full w-full" aria-hidden>
            {[
              [160, 160],
              [340, 110],
              [540, 145],
              [650, 270],
              [480, 360],
              [260, 340],
              [400, 235],
            ].map(([x, y], i, arr) => (
              <g key={i}>
                {arr.slice(i + 1).map(([x2, y2], j) => (
                  <line
                    key={j}
                    x1={x}
                    y1={y}
                    x2={x2}
                    y2={y2}
                    stroke="#38C6E8"
                    strokeWidth="1"
                    opacity="0.22"
                  />
                ))}
                <circle cx={x} cy={y} r={i === 6 ? 16 : 7} fill={i === 6 ? "#38C6E8" : "#F4F5F2"} opacity={i === 6 ? 0.95 : 0.75} />
                {i === 6 && <circle cx={x} cy={y} r="46" fill="none" stroke="#38C6E8" strokeWidth="1.2" strokeDasharray="4 6" />}
              </g>
            ))}
          </svg>
        </>
      )}

      {variant === "numvapt" && (
        <div className="relative flex h-full w-full items-center justify-center p-6 md:p-10">
          <div className="absolute -right-12 -top-12 size-72 rounded-full bg-[#38C6E8]/30 blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-16 -left-12 size-72 rounded-full bg-[#0079A1]/35 blur-3xl" />

          {/* Interactive Dark-Glass Platform UI Preview */}
          <div className="relative grid w-full max-w-xl gap-4 rounded-xl border border-paper/15 bg-[#081520]/90 p-5 shadow-[0_30px_90px_-20px_rgba(0,121,161,0.55)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-paper/10 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex rounded-md bg-paper px-2.5 py-1">
                  <img
                    src="/brand/numvapt-logo.png"
                    alt="NumVapt"
                    className="h-4 w-auto object-contain"
                  />
                </span>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-mist">
                  Studio
                </span>
              </div>
              <span className="rounded-full bg-brand/30 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-widest text-glow">
                IA Ativa
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {["Carrossel IA", "Reels Script", "Legenda & CTA"].map((label, i) => (
                <div
                  key={label}
                  className="rounded-lg border border-paper/10 bg-abyss/75 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] text-glow">0{i + 1}</span>
                    <span className="size-1.5 rounded-full bg-glow/80" />
                  </div>
                  <p className="text-xs font-medium text-paper">{label}</p>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-paper/15" />
                    <div className="h-1.5 w-2/3 rounded bg-brand/50" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-glow/25 bg-brand/15 px-4 py-3">
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-widest text-glow">
                  Calendário semanal gerado
                </p>
                <p className="mt-0.5 text-xs text-paper/85">
                  Conteúdos prontos para Instagram, LinkedIn e WhatsApp
                </p>
              </div>
              <span className="font-display text-lg font-semibold text-paper">100%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
