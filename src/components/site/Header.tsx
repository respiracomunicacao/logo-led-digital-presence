import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import logoWhite from "@/assets/g3mb-logo-white.svg.asset.json";
import logoColor from "@/assets/g3mb-logo-color.svg.asset.json";
import { NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Header adapts to the [data-theme] of whatever section sits beneath it. */
export function Header() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      setScrolled(window.scrollY > 40);
      let isLight = false;
      document.querySelectorAll<HTMLElement>("[data-theme]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) isLight = s.dataset["theme"] === "light";
      });
      setLight(isLight);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);
  useEffect(() => setOpen(false), [path]);

  const onLight = light && !open;
  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500",
          onLight ? "text-abyss" : "text-paper",
          scrolled && !open && (onLight ? "bg-paper/75 backdrop-blur-md" : "bg-abyss/60 backdrop-blur-md"),
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
          <Link to="/" aria-label="Grupo G3MB — Home" className="relative z-10 shrink-0">
            <img src={onLight ? logoColor.url : logoWhite.url} alt="Grupo G3MB" className="h-9 w-auto md:h-10" />
          </Link>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.8rem]">
              {NAV.map((n) => {
                const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
                return (
                  <li key={n.to}>
                    <Link to={n.to} className="group relative inline-block overflow-hidden py-1" aria-current={active ? "page" : undefined}>
                      <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">{n.label}</span>
                      <span aria-hidden className="absolute inset-x-0 top-full block text-glow transition-transform duration-500 ease-out group-hover:-translate-y-full">{n.label}</span>
                      <span className={cn("absolute bottom-0 left-0 h-px bg-glow transition-all duration-500", active ? "w-full" : "w-0")} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link to="/contato" className="hidden rounded-full border border-current px-5 py-2 text-[0.8rem] transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground lg:inline-block">
            Fale com a gente →
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative z-10 flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={cn("h-px w-7 bg-current transition-transform duration-500", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px w-7 bg-current transition-transform duration-500", open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </div>
      </header>
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-end bg-abyss px-6 pb-14 pt-28 text-paper transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        aria-hidden={!open}
      >
        <ul className="space-y-2">
          {NAV.map((n, i) => (
            <li key={n.to} className="overflow-hidden">
              <Link
                to={n.to}
                tabIndex={open ? 0 : -1}
                className={cn("display-md flex items-baseline gap-4 transition-transform duration-700", open ? "translate-y-0" : "translate-y-full")}
                style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              >
                <span className="font-sans text-xs text-mist">0{i + 1}</span>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
