import { Eyebrow, MaskText } from "./Text";

export function PageHero({
  eyebrow,
  lines,
  accentFrom,
  intro,
}: {
  eyebrow: string;
  lines: string[];
  accentFrom?: number;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(0,121,161,0.22),transparent_70%)] pb-20 pt-36 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <MaskText
          as="h1"
          lines={lines}
          accentFrom={accentFrom}
          className="hero-display max-w-[16ch]"
        />
        {intro && (
          <p data-fade className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#94a0ad]">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
