import { useEffect, useMemo, useRef, useState } from "react";
import { categories, projects, type Category, type Project } from "../content";
import { Reveal } from "./Reveal";

const asset = (p?: string) => (p ? `${import.meta.env.BASE_URL}${p}` : undefined);
const thumbOf = (p: Project) =>
  asset(p.poster) ?? asset(p.image) ?? (p.youtube ? `https://i.ytimg.com/vi/${p.youtube}/hqdefault.jpg` : undefined);

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

/** Muted preview that plays only while visible. */
function Preview({ p }: { p: Project }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.4,
    });
    io.observe(v);
    return () => io.disconnect();
  }, [p.id]);
  if (!p.video) return thumbOf(p) ? <img src={thumbOf(p)} alt="" /> : null;
  return <video ref={ref} key={p.id} src={asset(p.video)} poster={asset(p.poster)} muted loop playsInline preload="metadata" />;
}

function Player({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);
  return (
    <dialog ref={ref} className="dialog" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={p?.title}>
      {p && (
        <>
          <div className="dialog-media">
            {p.video ? (
              <video src={asset(p.video)} poster={asset(p.poster)} controls autoPlay playsInline />
            ) : p.youtube ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${p.youtube}?autoplay=1&rel=0`}
                title={p.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : p.image ? (
              <img src={asset(p.image)} alt={p.title} className="dialog-image" />
            ) : null}
          </div>
          <div className="dialog-body">
            <div>
              <p className="tag">{p.category}</p>
              <h3 className="h3" style={{ marginTop: 6 }}>{p.title}</h3>
              <p style={{ marginTop: 8, maxWidth: "42rem", fontSize: 15 }}>{p.description}</p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={onClose} style={{ height: 42 }}>
              Fechar
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

function Empty() {
  return (
    <Reveal className="card empty">
      <svg className="mini-part" viewBox="0 0 64 64" aria-hidden>
        <defs>
          <linearGradient id="ep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3D5AFE" />
            <stop offset="1" stopColor="#00c6e6" />
          </linearGradient>
        </defs>
        <path d="M32 6 54 18v28L32 58 10 46V18Z" fill="none" stroke="url(#ep)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M32 30 54 18M32 30v28M32 30 10 18" stroke="url(#ep)" strokeWidth="3" strokeLinejoin="round" opacity=".6" />
      </svg>
      <h3 className="h3">Demonstrações a caminho</h3>
      <p>Os vídeos dos sistemas estão sendo preparados e vão aparecer aqui em breve. Enquanto isso, me chame para conversar sobre o seu projeto.</p>
      <a href="#contato" className="btn btn-ghost">Falar sobre um projeto</a>
    </Reveal>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const [open, setOpen] = useState<Project | null>(null);
  const featured = useMemo(() => {
    const f = projects.filter((p) => p.featured);
    return f.length ? f : projects.slice(0, 1);
  }, []);
  const [current, setCurrent] = useState(0);
  const feat = featured[current];

  const used = categories.filter((c) => projects.some((p) => p.category === c));
  const shown = filter === "Todos" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projetos" className="section">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Portfólio</p>
            <h2 className="h2" style={{ marginTop: 16 }}>
              Sistemas em funcionamento
            </h2>
          </div>
        </div>

        {projects.length === 0 ? (
          <Empty />
        ) : (
          <>
            {feat && (
              <Reveal className="card featured">
                <button type="button" className="thumb" onClick={() => setOpen(feat)} aria-label={`Assistir ${feat.title}`}>
                  <Preview p={feat} />
                  <span className="play"><PlayIcon /></span>
                </button>
                <div className="featured-side">
                  <p className="tag">Em destaque · {feat.category}</p>
                  <h3 className="h2" style={{ fontSize: 30 }}>{feat.title}</h3>
                  <p style={{ fontSize: 15 }}>{feat.description}</p>
                  {featured.length > 1 && (
                    <div className="featured-list" role="group" aria-label="Escolher projeto em destaque">
                      {featured.map((p, i) => (
                        <button key={p.id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
                          {p.title}
                          <span aria-hidden>↗</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            )}

            {used.length > 1 && (
              <div className="filters" role="group" aria-label="Filtrar projetos">
                {(["Todos", ...used] as const).map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                    {c}
                    {c === "Todos" && <sup>{projects.length}</sup>}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-3">
              {shown.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="card card-hover pcard"
                  onClick={() => setOpen(p)}
                  aria-label={`${p.image ? "Ver" : "Assistir"} ${p.title}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    e.currentTarget.querySelector("video")?.play().catch(() => {});
                  }}
                  onPointerLeave={(e) => {
                    const v = e.currentTarget.querySelector("video");
                    if (v) {
                      v.pause();
                      v.currentTime = 0;
                    }
                  }}
                >
                  <div className="thumb">
                    {thumbOf(p) && <img src={thumbOf(p)} alt="" loading="lazy" />}
                    {/* Hover preview (mouse only): muted, loads nothing until hovered */}
                    {p.video && <video className="hover-preview" src={asset(p.video)} muted loop playsInline preload="none" aria-hidden />}
                    <span className="play">{p.image ? <ExpandIcon /> : <PlayIcon />}</span>
                  </div>
                  <div className="pcard-body">
                    <p className="tag">{p.category}</p>
                    <h3 className="h3" style={{ marginTop: 6 }}>{p.title}</h3>
                    <p style={{ marginTop: 8, fontSize: 14 }}>{p.description}</p>
                  </div>
                </button>
              ))}
            </div>
            <Player p={open} onClose={() => setOpen(null)} />
          </>
        )}
      </div>
    </section>
  );
}
