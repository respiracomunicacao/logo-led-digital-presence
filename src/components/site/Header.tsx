import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BRAND, NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Floating glassmorphic pill navigation bar inspired by rbp-genai-template,
 * with full G3MB navigation menu (Home, O Grupo, Hub IA, Soluções, NumVapt, Contato).
 */
export function Header() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4 md:px-8">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
          {/* Left Brand Pill */}
          <Link
            to="/"
            aria-label="Grupo G3MB — Home"
            className="flex h-[48px] shrink-0 items-center gap-3 rounded-full border border-white/[0.1] bg-[#060c11]/70 px-4 backdrop-blur-xl transition-colors hover:border-white/20"
          >
            <img src={BRAND.logoWhite} alt="Grupo G3MB" className="h-6 w-auto" />
            <span
              className={cn(
                "hidden overflow-hidden whitespace-nowrap border-l border-white/15 pl-3 text-[13px] text-[#94a0ad] transition-all duration-500 xl:inline-block",
                scrolled ? "max-w-0 border-l-0 pl-0 opacity-0" : "max-w-[260px] opacity-100",
              )}
            >
              O potencial de cada um.
            </span>
          </Link>

          {/* Center Navigation Pill (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden h-[48px] items-center rounded-full border border-white/[0.1] bg-[#060c11]/70 px-2 backdrop-blur-xl lg:flex"
          >
            <ul className="flex items-center gap-1 text-[14px] font-medium">
              {NAV.map((n) => {
                const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
                return (
                  <li key={n.to}>
                    <Link
                      to={n.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex h-9 items-center rounded-full px-4 transition-colors duration-200",
                        active
                          ? "bg-white/[0.12] text-white"
                          : "text-[#f2f5f7]/70 hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <Link
              to="/contato"
              className="hidden h-[48px] items-center rounded-full bg-[#f2f5f7] px-5 text-[14px] font-medium text-[#030608] transition-colors hover:bg-white sm:inline-flex"
            >
              Conecte-se
            </Link>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav-popover"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex h-[48px] w-[54px] flex-col items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-[#060c11]/75 text-white backdrop-blur-xl lg:hidden"
            >
              <span
                className={cn(
                  "h-[1.5px] w-5 bg-current transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-[1.5px] w-5 bg-current transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Rounded Popover Menu */}
      {open && (
        <div
          id="mobile-nav-popover"
          className="fixed inset-x-4 top-[74px] z-40 rounded-[24px] border border-white/[0.12] bg-[#080f15]/95 p-4 backdrop-blur-2xl lg:hidden"
        >
          <ul className="space-y-1">
            {NAV.map((n) => {
              const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
              return (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                      active ? "bg-white/[0.1] text-white" : "text-[#f2f5f7]/75 hover:bg-white/[0.05]",
                    )}
                  >
                    <span>{n.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
