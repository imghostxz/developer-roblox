import { useRef } from "react";
import { ghostly } from "../content";
import { asset, prefersReducedMotion } from "../lib/media";

/** The owner's own product. The phone leans toward the mouse; touch and reduced motion keep the resting pose. */
export function Ghostly() {
  const phone = useRef<HTMLDivElement>(null);

  function tilt(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || prefersReducedMotion() || !phone.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phone.current.style.transform = `rotateX(${(6 - y * 12).toFixed(2)}deg) rotateY(${(-14 + x * 22).toFixed(2)}deg)`;
  }
  function rest() {
    if (phone.current) phone.current.style.transform = "";
  }

  return (
    <section id="ghostly" className="section ghostly" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="shell ghostly-row">
        <div className="ghostly-text">
          <h2 className="h2">{ghostly.title}</h2>
          <p className="lead">{ghostly.text}</p>
          <ul>
            {ghostly.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="btn btn-primary" href={ghostly.url} target="_blank" rel="noopener">
              Conhecer o Ghostly<span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a className="btn btn-ghost" href={ghostly.profile} target="_blank" rel="noopener">
              Ver meu perfil<span className="sr-only"> no Ghostly (abre em nova aba)</span>
            </a>
          </div>
        </div>
        <div className="phone-stage">
          <div ref={phone} className="phone">
            <img src={asset(ghostly.image)} alt="Página inicial do Ghostly no celular" width={600} height={1170} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
