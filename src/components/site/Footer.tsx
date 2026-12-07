import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BRAND, COMPANIES, EXTERNAL, NAV } from "@/lib/site";

/**
 * Architectural footer inspired by rbp-genai-template:
 * Clean 4-column sitemap + giant cropped "G3MB" typographic watermark at bottom.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#030608] text-[#f2f5f7]">
      <div className="mx-auto max-w-[1200px] px-6 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <img src={BRAND.logoWhite} alt="Grupo G3MB" loading="lazy" className="h-9 w-auto" />
            <p className="mt-5 text-[15px] font-medium text-[#f2f5f7]">{BRAND.tagline}</p>
            <p className="mt-2.5 max-w-xs text-[14px] leading-relaxed text-[#94a0ad]">
              {BRAND.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h4 className="text-[13px] font-medium text-[#f2f5f7]">Navegação</h4>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#94a0ad]">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="transition-colors hover:text-white">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-medium text-[#f2f5f7]">Empresas</h4>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#94a0ad]">
                {COMPANIES.map((c) => (
                  <li key={c.id}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-white"
                      >
                        {c.name}
                        <ArrowUpRight className="size-3.5 opacity-60" />
                      </a>
                    ) : (
                      <span className="text-[#94a0ad]/60">{c.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-medium text-[#f2f5f7]">Ecossistema</h4>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#94a0ad]">
                <li>
                  <Link to="/hub-ia" className="transition-colors hover:text-white">
                    Hub IA
                  </Link>
                </li>
                <li>
                  <Link to="/numvapt" className="transition-colors hover:text-white">
                    NumVapt
                  </Link>
                </li>
                <li>
                  <a
                    href={EXTERNAL.numvaptSite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    numvapt.com
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-[13px] text-[#94a0ad]">
          <span>© {new Date().getFullYear()} Grupo G3MB</span>
          <span>{BRAND.altTagline}</span>
        </div>
      </div>

      {/* Giant Cropped Typographic Watermark bleeding off the bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden pt-6 text-center leading-[0.78]"
      >
        <span className="block bg-gradient-to-b from-[#0079a1]/22 via-[#546278]/10 to-transparent bg-clip-text text-[clamp(6.5rem,23vw,22rem)] font-semibold tracking-[-0.06em] text-transparent">
          G3MB
        </span>
      </div>
    </footer>
  );
}
