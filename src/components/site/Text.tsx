import { type ElementType, type ReactNode, useRef, type PointerEvent } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Splits lines into masked words for the [data-reveal] scroll effect. Each string = one line. */
export function MaskText({ lines, as: Tag = "h2", className, accentFrom }: { lines: string[]; as?: ElementType; className?: string; accentFrom?: number }) {
  return (
    <Tag data-reveal className={className}>
      {lines.map((line, li) => (
        <span key={li} className={cn("block", accentFrom !== undefined && li >= accentFrom && "text-glow")}>
          {line.split(" ").map((w, wi) => (
            <span key={wi} className="mask-line">
              <span>{w}&nbsp;</span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-4", className)}>
      <span className="h-px w-10 bg-current opacity-60" />
      {children}
    </p>
  );
}

type CtaProps = { children: ReactNode; to?: LinkProps["to"]; href?: string | null; variant?: "solid" | "line"; className?: string; pendingLabel?: string };

/** Magnetic CTA. `to` = internal route; `href` external; href === null renders an explicit "pendente" state. */
export function Cta({ children, to, href, variant = "solid", className, pendingLabel = "Link pendente de configuração" }: CtaProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !ref.current) return;
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  };
  const leave = () => ref.current && (ref.current.style.transform = "");
  const base = cn(
    "group inline-flex items-center gap-3 text-sm font-medium transition-[transform,background-color,color] duration-300 ease-out",
    variant === "solid" ? "rounded-full border border-current px-7 py-3.5 hover:bg-brand hover:border-brand hover:text-primary-foreground" : "border-b border-current pb-1.5",
    className,
  );
  const inner = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  const body = to ? (
    <Link to={to} className={base}>{inner}</Link>
  ) : href ? (
    <a href={href} target="_blank" rel="noreferrer" className={base}>{inner}</a>
  ) : (
    <span className={cn(base, "cursor-not-allowed opacity-70")} aria-disabled title={pendingLabel}>
      {children} <span className="text-[0.65rem] uppercase tracking-widest opacity-70">· em breve</span>
    </span>
  );
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={leave} className="inline-block transition-transform duration-300 ease-out">
      {body}
    </span>
  );
}
