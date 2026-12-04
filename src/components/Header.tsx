import { useEffect, useState } from "react";
import { site } from "../content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="header" data-scrolled={scrolled}>
      <div className="shell header-row">
        <a href="#inicio" className="brand" aria-label="Início">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3D5AFE" />
                <stop offset="1" stopColor="#00c6e6" />
              </linearGradient>
            </defs>
            <path d="M16 3 28 9.5v13L16 29 4 22.5v-13Z" fill="none" stroke="url(#lg)" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M16 16 28 9.5M16 16v13M16 16 4 9.5" stroke="url(#lg)" strokeWidth="2.4" strokeLinejoin="round" opacity=".7" />
          </svg>
          {site.handle}
        </a>
        <nav className="nav" aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#stack">Stack</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#contato" className="btn btn-ghost" style={{ height: 40, padding: "0 16px", fontSize: 14 }}>
          Contato
        </a>
      </div>
    </header>
  );
}
