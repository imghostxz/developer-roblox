import { useEffect, useRef, useState } from "react";
import { site } from "../content";
import { Icon } from "./Icon";

const links = [
  ["projetos", "Projetos"],
  ["sobre", "Sobre"],
  ["servicos", "Serviços"],
  ["stack", "Stack"],
  ["faq", "FAQ"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Marks the section crossing the middle of the screen in the navigation.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  return (
    <header ref={root} className="header" data-scrolled={scrolled || menu}>
      <div className="shell header-row">
        <a href="#inicio" className="brand" aria-label={`${site.handle}, início`}>
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6f86ff" />
                <stop offset="1" stopColor="#00c6e6" />
              </linearGradient>
            </defs>
            <path d="M16 3 28 9.5v13L16 29 4 22.5v-13Z" fill="none" stroke="url(#lg)" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M16 16 28 9.5M16 16v13M16 16 4 9.5" stroke="url(#lg)" strokeWidth="2.4" strokeLinejoin="round" opacity=".7" />
          </svg>
          {site.handle}
        </a>
        <nav id="menu" className="nav" data-open={menu} aria-label="Navegação principal">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href="#contato" className="btn btn-ghost btn-sm">Contato</a>
          <button
            ref={toggle}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={menu}
            aria-controls="menu"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu((m) => !m)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
