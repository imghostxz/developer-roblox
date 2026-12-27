import { useState } from "react";
import { categories, maps, projects, type Category, type Project } from "../content";
import { asset, isVideo, prefersReducedMotion, thumbOf, type OpenViewer } from "../lib/media";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

const plural = new Intl.PluralRules("pt-BR");
const count = (n: number, one: string, many: string) => `${n} ${plural.select(n) === "one" ? one : many}`;

function summary(items: Project[]) {
  const videos = items.filter(isVideo).length;
  const images = items.length - videos;
  return [images && count(images, "imagem", "imagens"), videos && count(videos, "vídeo", "vídeos")].filter(Boolean).join(" · ");
}

const albums = maps
  .map((m) => {
    const all = projects.filter((p) => p.map === m.id);
    // Prints first, so the album opens on its cover; the video closes it.
    return { ...m, items: [...all.filter((p) => !isVideo(p)), ...all.filter(isVideo)] };
  })
  .filter((m) => m.items.length > 0);
/** Map images that belong to no album still get a tile. */
const looseMaps = projects.filter((p) => p.category === "Mapas" && !p.map);

function Card({ p, onOpen, wide }: { p: Project; onOpen: () => void; wide?: boolean }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      className="pcard"
      data-wide={wide || undefined}
      onClick={onOpen}
      onPointerEnter={(e) => e.pointerType === "mouse" && !prefersReducedMotion() && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <span className="thumb">
        <img src={wide ? asset(p.poster) ?? thumbOf(p) : thumbOf(p)} alt="" loading="lazy" decoding="async" />
        {/* Mounted only while the mouse is over the card: nothing is downloaded before that. */}
        {hover && p.preview && <video src={asset(p.preview)} muted loop playsInline autoPlay aria-hidden />}
        {isVideo(p) && (
          <span className="play">
            <Icon name="play" size={16} />
          </span>
        )}
      </span>
      <span className="pcard-text">
        <span className="pcard-title">{p.title}</span>
        <span className="sr-only">, </span>
        <span className="tag">{isVideo(p) ? "Vídeo" : p.category}</span>
      </span>
    </button>
  );
}

/** `lead`: items marked `wide` come first, at full width. */
function Grid({ items: source, onOpen, lead }: { items: Project[]; onOpen: OpenViewer; lead?: boolean }) {
  const items = lead ? [...source.filter((p) => p.wide), ...source.filter((p) => !p.wide)] : source;
  return (
    <div className="grid">
      {items.map((p) => (
        <Card key={p.id} p={p} wide={lead && p.wide} onOpen={() => onOpen(items, p.id)} />
      ))}
    </div>
  );
}

/** A map as a stack of prints; the back ones fan out on hover. */
function Album({ album, onOpen }: { album: (typeof albums)[number]; onOpen: OpenViewer }) {
  const covers = album.covers.map((id) => album.items.find((p) => p.id === id)).filter((p): p is Project => Boolean(p));
  const stack = covers.length ? covers : album.items.slice(0, 3);
  return (
    <button type="button" className="album" onClick={() => onOpen(album.items, stack[0].id)}>
      <span className="album-stack">
        {stack.toReversed().map((p) => (
          <img key={p.id} src={thumbOf(p)} alt="" loading="lazy" decoding="async" />
        ))}
      </span>
      <span className="album-title">{album.title}</span>
      <span className="album-text">{album.text}</span>
      <span className="tag">{summary(album.items)}</span>
    </button>
  );
}

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <div className="block-head">
        <h3 className="h3">{title}</h3>
        {note && <span className="tag">{note}</span>}
      </div>
      {children}
    </div>
  );
}

export function Projects({ onOpen }: { onOpen: OpenViewer }) {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const by = (...c: Category[]) => projects.filter((p) => c.includes(p.category));
  const used = categories.filter((c) => by(c).length > 0);
  const films = by("Cinemáticas");
  const rest = by("Sistemas", "Interfaces", "Studio");

  return (
    <section id="projetos" className="section">
      <div className="shell">
        <div className="section-head">
          <h2 className="h2">Mapas, cinemáticas e sistemas</h2>
          <p className="lead">Prints e gravações dos mapas, sistemas e telas. Toque em qualquer item para ampliar.</p>
        </div>

        {projects.length === 0 ? (
          <div className="card empty">
            <h3 className="h3">Demonstrações a caminho</h3>
            <p>Os vídeos dos sistemas estão sendo preparados. Enquanto isso, me chame para conversar sobre o seu projeto.</p>
            <a href="#contato" className="btn btn-ghost">Falar sobre um projeto</a>
          </div>
        ) : (
          <>
            {used.length > 1 && (
              <div className="filters" role="group" aria-label="Filtrar projetos">
                {(["Todos", ...used] as const).map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                    {c}
                    <span className="num">{c === "Todos" ? projects.length : by(c).length}</span>
                  </button>
                ))}
              </div>
            )}

            {/* key: the new view fades in as one piece */}
            <div key={filter} className="view">
              {filter === "Todos" ? (
                <>
                  {albums.length > 0 && (
                    <Block title="Mapas">
                      <Reveal className="albums">
                        {albums.map((a) => (
                          <Album key={a.id} album={a} onOpen={onOpen} />
                        ))}
                      </Reveal>
                    </Block>
                  )}
                  {looseMaps.length > 0 && <Grid items={looseMaps} onOpen={onOpen} />}
                  {films.length > 0 && (
                    <Block title="Cinemáticas" note={summary(films)}>
                      <Grid items={films} onOpen={onOpen} lead />
                    </Block>
                  )}
                  {rest.length > 0 && (
                    <Block title="Sistemas e interfaces" note={summary(rest)}>
                      <Grid items={rest} onOpen={onOpen} />
                    </Block>
                  )}
                </>
              ) : filter === "Mapas" ? (
                <>
                  {albums.map((a) => {
                    const prints = a.items.filter((p) => p.category === "Mapas");
                    return (
                      <Block key={a.id} title={a.title} note={summary(prints)}>
                        <Grid items={prints} onOpen={onOpen} />
                      </Block>
                    );
                  })}
                  {looseMaps.length > 0 && <Grid items={looseMaps} onOpen={onOpen} />}
                </>
              ) : (
                <Grid items={by(filter)} onOpen={onOpen} lead={filter === "Cinemáticas"} />
              )}
            </div>
            <p className="sr-only" aria-live="polite">
              {filter === "Todos" ? "" : `${filter}: ${summary(by(filter))}`}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
