import { useEffect, useRef, useState } from "react";
import { site } from "../content";
import { highlight } from "./Code";
import { RobloxLogo3D } from "./RobloxLogo3D";

const CODE = `--!strict
local Players = game:GetService("Players")

local Developer = {
  role = "Roblox Programmer",
  stack = { "Luau", "Rojo", "TypeScript" },
  focus = { "gameplay", "UI", "server" },
}

function Developer.build(idea: string)
  return Studio:ship(idea, { secure = true })
end`;

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [typed, setTyped] = useState(0);

  // Typing effect (once). Reduced motion shows the full snippet immediately.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(CODE.length);
      return;
    }
    let i = 0;
    let id = 0;
    const start = window.setTimeout(function tick() {
      i += CODE[i] === " " ? 2 : 1;
      setTyped(Math.min(i, CODE.length));
      if (i < CODE.length) id = window.setTimeout(tick, CODE[i - 1] === "\n" ? 90 : 22);
    }, 700);
    return () => {
      clearTimeout(start);
      clearTimeout(id);
    };
  }, []);

  // Depth: tilt the stage and move the spotlight with the pointer (mouse only).
  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const h = hero.current;
    if (!h) return;
    const r = h.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    h.style.setProperty("--mx", `${x * 100}%`);
    h.style.setProperty("--my", `${y * 100}%`);
    stage.current?.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    stage.current?.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
  }

  return (
    <section id="inicio" ref={hero} className="hero" onPointerMove={onMove}>
      <div className="hero-bg" aria-hidden />
      <div className="hero-grid" aria-hidden />
      <div className="hero-spot" aria-hidden />

      <div className="shell hero-row">
        <div>
          <div className="profile enter" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="avatar">
              <img src={`${import.meta.env.BASE_URL}${site.avatar}`} alt={`Foto de perfil de ${site.handle}`} width={76} height={76} />
            </span>
            <span>
              <span className="profile-name">@{site.handle}</span>
              <span className="profile-role">{site.role}</span>
            </span>
          </div>
          <h1 className="h1 enter" style={{ "--d": "90ms", marginTop: 28 } as React.CSSProperties}>
            Developer <span className="accent">Roblox</span>
          </h1>
          <p className="lead enter" style={{ "--d": "200ms", marginTop: 24 } as React.CSSProperties}>
            {site.tagline}
          </p>
          <div className="hero-actions enter" style={{ "--d": "280ms" } as React.CSSProperties}>
            <a
              href="#projetos"
              className="btn btn-primary"
              onPointerEnter={() => hero.current?.setAttribute("data-boost", "")}
              onPointerLeave={() => hero.current?.removeAttribute("data-boost")}
              onFocus={() => hero.current?.setAttribute("data-boost", "")}
              onBlur={() => hero.current?.removeAttribute("data-boost")}
            >
              Ver projetos
            </a>
            <a href="#contato" className="btn btn-ghost">
              Vamos conversar
            </a>
          </div>
        </div>

        <div className="stage enter" style={{ "--d": "250ms" } as React.CSSProperties} aria-hidden>
          <div className="stage-inner" ref={stage}>
            <RobloxLogo3D />
            <div className="code">
              <div className="code-bar">
                <span className="code-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Developer.luau</span>
                <span>Luau</span>
              </div>
              <pre>
                <code>
                  {highlight(CODE.slice(0, typed))}
                  <span className="caret" />
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
