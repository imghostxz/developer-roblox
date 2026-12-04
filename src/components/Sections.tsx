import { useState } from "react";
import { about, codeExamples, faq, serviceGroups, site, stack } from "../content";
import { BrandGlyph, BrandTile } from "./Brand";
import { highlight } from "./Code";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" style={{ marginTop: 16 }}>{title}</h2>
      </div>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/** Tabbed code panel: a summary table on top, the commented code below. */
function CodeShowcase() {
  const [active, setActive] = useState(codeExamples[0].id);
  const ex = codeExamples.find((c) => c.id === active) ?? codeExamples[0];

  function onKey(e: React.KeyboardEvent) {
    const i = codeExamples.findIndex((c) => c.id === active);
    const n = codeExamples.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(codeExamples[next].id);
    (e.currentTarget.querySelectorAll("button")[next] as HTMLButtonElement | undefined)?.focus();
  }

  return (
    <Reveal className="showcase">
      <div className="showcase-tabs" role="tablist" aria-label="Exemplos de código" onKeyDown={onKey}>
        {codeExamples.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === active}
            tabIndex={c.id === active ? 0 : -1}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="showcase-body" role="tabpanel" aria-label={ex.label}>
        <div className="code-bar">
          <span className="code-dots">
            <i />
            <i />
            <i />
          </span>
          <span>{ex.file}</span>
          <span>{ex.lang === "sql" ? "SQL" : "Luau"}</span>
        </div>
        {/* key: the content re-mounts on tab change and fades in */}
        <div key={ex.id} className="tab-swap">
          <table className="spec">
            <tbody>
              {ex.summary.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <pre className="showcase-code">
            <code>{highlight(ex.code, ex.lang)}</code>
          </pre>
        </div>
      </div>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="shell">
        <div className="about">
          <div>
            <p className="eyebrow">Sobre</p>
            <h2 className="h2" style={{ marginTop: 16 }}>{about.title}</h2>
            <div style={{ marginTop: 26 }}>
              {about.paragraphs.map((p) => (
                <p key={p} className="lead">{p}</p>
              ))}
            </div>
          </div>
          <CodeShowcase />
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicos" className="section section-band">
      <div className="shell">
        <Head
          eyebrow="Serviços"
          title="O que eu desenvolvo"
          lead="Sistemas novos ou a revisão do que já existe no seu jogo, com escopo e prazo combinados antes de começar."
        />
        <div className="svc-groups">
          {serviceGroups.map((g) => (
            <article key={g.title} className="card svc">
              <div className="svc-head">
                <span className="icon">
                  <Icon name={g.icon} />
                </span>
                <h3 className="h3">{g.title}</h3>
              </div>
              <ul>
                {g.items.map(([t, b]) => (
                  <li key={t}>
                    <strong>{t}</strong>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="section">
      <div className="shell">
        <Head eyebrow="Stack" title="Ferramentas do dia a dia" />
        <div className="stack">
          {stack.map((g) => (
            <div key={g.group} className="card">
              <h3 className="h3">{g.group}</h3>
              <ul className="tech">
                {g.items.map((it) => (
                  <li key={it.name}>
                    <BrandTile slug={it.icon} size={30} />
                    {it.name}
                  </li>
                ))}
              </ul>
              {g.apis && (
                <div className="pills">
                  {g.apis.map((a) => (
                    <span key={a}>{a}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="shell">
        <Head eyebrow="FAQ" title="Antes de começarmos" lead="Prazos, pagamento e acompanhamento." />
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q} className="card">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.discord);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the handle stays visible on the button */
    }
  }
  return (
    <section id="contato" className="section">
      <div className="shell">
        <Reveal className="card contact">
          <p className="eyebrow eyebrow-center">Contato</p>
          <h2 className="h2" style={{ marginTop: 16 }}>
            Qual é o seu <span className="accent">próximo projeto?</span>
          </h2>
          <p className="lead">Conte a sua ideia. Eu respondo com o escopo, o prazo e os próximos passos.</p>

          <div className="contact-grid">
            <button type="button" className="contact-item" onClick={copy} title="Copiar usuário">
              <BrandTile slug="discord" size={44} />
              <span className="contact-value">{copied ? "Copiado!" : site.discord}</span>
            </button>
            <a className="contact-item" href={`mailto:${site.email}`}>
              <BrandTile slug="gmail" size={44} />
              <span className="contact-value">{site.email}</span>
            </a>
            <a className="contact-item" href={site.roblox} target="_blank" rel="noopener noreferrer">
              <BrandTile slug="roblox" size={44} />
              <span className="contact-value">Perfil no Roblox ↗</span>
            </a>
            <div className="contact-item">
              <BrandTile slug="roblox" size={44} />
              <span>
                <span className="contact-label">Comunidades</span>
                <span className="contact-links">
                  {site.communities.map((c) => (
                    <a key={c.url} href={c.url} target="_blank" rel="noopener noreferrer">
                      {c.name} ↗
                    </a>
                  ))}
                </span>
              </span>
            </div>
          </div>
          <span className="sr-only" aria-live="polite">{copied ? "Usuário do Discord copiado" : ""}</span>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <span className="footer-brand">
          <BrandGlyph slug="roblox" size={14} color="#8a93ab" />
          {site.handle}
        </span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
