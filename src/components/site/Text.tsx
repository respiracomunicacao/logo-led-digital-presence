import { type ElementType, type ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Clean Geist masked heading reveal with optional G3MB horizontal gradient on accent lines. */
export function MaskText({
  lines,
  as: Tag = "h2",
  className,
  accentFrom,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  accentFrom?: number;
}) {
  return (
    <Tag data-reveal className={className}>
      {lines.map((line, li) => {
        const isAccent = accentFrom !== undefined && li >= accentFrom;
        return (
          <span key={li} className="block">
            {line.split(" ").map((w, wi) => (
              <span key={wi} className="mask-line">
                <span className={isAccent ? "stage-gradient-text" : undefined}>{w}&nbsp;</span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

/** Word-by-word scroll-scrubbed statement. */
export function ScrubStatement({ text, className }: { text: string; className?: string }) {
  return (
    <h2 data-scrub-words className={cn("section-display text-[#f2f5f7]", className)}>
      {text.split(" ").map((word, idx) => (
        <span key={idx} className="scrub-word inline-block opacity-[0.22]">
          {word}&nbsp;
        </span>
      ))}
    </h2>
  );
}

/** Clean editorial eyebrow without decorative dots or pills. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

type CtaProps = {
  children: ReactNode;
  to?: LinkProps["to"];
  href?: string | null;
  variant?: "solid" | "glass" | "line";
  className?: string;
  pendingLabel?: string;
};

/** Clean rbp-genai-template pill CTA: solid light, dark glass, or editorial underline. */
export function Cta({
  children,
  to,
  href,
  variant = "solid",
  className,
  pendingLabel = "Link pendente de configuração",
}: CtaProps) {
  const base = cn(
    "group transition-all duration-250",
    variant === "solid" && "btn-primary",
    variant === "glass" && "btn-ghost",
    variant === "line" &&
      "inline-flex items-center gap-2 border-b border-white/25 pb-1 text-[15px] font-medium text-[#f2f5f7] hover:border-[#2bb3d6] hover:text-white",
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 transition-transform duration-250 group-hover:translate-x-1" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={base}>
        {inner}
      </a>
    );
  }
  return (
    <span className={cn(base, "cursor-not-allowed opacity-50")} aria-disabled title={pendingLabel}>
      {children}
      <span className="text-[11px] uppercase tracking-[0.14em] opacity-75">· em breve</span>
    </span>
  );
}
