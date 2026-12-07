import { Link } from "@tanstack/react-router";
import logoWhite from "@/assets/g3mb-logo-white.svg.asset.json";
import { NAV } from "@/lib/site";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative z-[2] border-t bg-ink text-paper">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:px-12">
        <div>
          <img src={logoWhite.url} alt="Grupo G3MB" loading="lazy" className="h-12 w-auto" />
          <p className="mt-6 max-w-sm text-sm text-mist">O potencial de cada um. A força de todos.</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-mist transition-colors hover:text-paper">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-[1600px] px-6 pb-8 text-xs text-mist md:px-12">© Grupo G3MB</div>
    </footer>
  );
}
