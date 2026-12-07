import { Eyebrow, MaskText } from "./Text";

export function PageHero({ eyebrow, lines, accentFrom, intro }: { eyebrow: string; lines: string[]; accentFrom?: number; intro?: string }) {
  return (
    <section data-theme="dark" className="relative flex min-h-[85svh] items-end pb-20 pt-40">
      <div className="relative z-[2] mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <Eyebrow className="mb-8 text-mist">{eyebrow}</Eyebrow>
        <MaskText as="h1" lines={lines} accentFrom={accentFrom} className="display-xl max-w-[14ch]" />
        {intro && <p data-fade className="mt-10 max-w-xl text-lg text-mist">{intro}</p>}
      </div>
    </section>
  );
}

export function Pending({ children }: { children: string }) {
  return (
    <div className="border border-dashed border-current/30 p-8 text-sm opacity-70">
      <span className="eyebrow mb-2 block">Conteúdo pendente</span>
      {children}
    </div>
  );
}
