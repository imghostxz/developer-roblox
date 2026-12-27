import { useEffect, useRef, useState } from "react";
import { projects, site } from "../content";
import { asset, prefersReducedMotion, stillOf, thumbOf, type OpenViewer } from "../lib/media";
import { Icon } from "./Icon";

const scenes = projects.filter((p) => p.featured && p.preview);

/** Moving scenes are off by default for reduced motion and data saver; the button still plays them. */
function autoplayAllowed() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !prefersReducedMotion() && !saveData;
}

/** The first screen is the work itself: a cinematic behind the title, with the other maps one tap away. */
export function Hero({ onOpen, paused }: { onOpen: OpenViewer; paused: boolean }) {
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [playing, setPlaying] = useState(autoplayAllowed);
  const [ready, setReady] = useState(false); // page loaded: only now the video may use the network
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const scene = scenes[current];

  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => {
      window.removeEventListener("load", go);
      io.disconnect();
    };
  }, []);

  const run = playing && visible && !paused;
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (run) v.play().catch(() => {});
    else v.pause();
  }, [run, ready, current]);

  function pick(i: number) {
    setCurrent(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  }

  return (
    <section id="inicio" ref={root} className="hero">
      <div className="hero-media" aria-hidden>
        {scenes.map(
          (s, i) =>
            seen.includes(i) && (
              <div key={s.id} className="hero-scene" data-on={i === current}>
                <img src={stillOf(s)} alt="" width={1280} height={720} fetchPriority={i === 0 ? "high" : undefined} />
                {i === current && ready && (
                  <video
                    ref={video}
                    src={asset(s.preview)}
                    muted
                    loop
                    playsInline
                    preload={playing ? "auto" : "none"}
                    onPlaying={(e) => e.currentTarget.setAttribute("data-live", "")}
                  />
                )}
              </div>
            ),
        )}
      </div>

      <div className="shell hero-body">
        <div className="profile enter">
          <img src={asset(site.avatar)} alt="" width={44} height={44} />
          <span>
            <span className="profile-name">@{site.handle}</span>
            <span className="profile-role">{site.role}</span>
          </span>
        </div>
        <h1 className="h1 enter enter-lead">
          Developer <span className="accent">Roblox</span>
        </h1>
        <p className="lead enter enter-2">{site.tagline}</p>
        <div className="hero-actions enter enter-3">
          <a href="#projetos" className="btn btn-primary">Ver projetos</a>
          <a href="#contato" className="btn btn-ghost">Vamos conversar</a>
        </div>

        {scene && (
          <div className="scenes enter enter-4">
            <div className="scenes-head">
              <p>
                Na tela: <strong>{scene.title}</strong>
              </p>
              <div className="scenes-tools">
                <button type="button" className="icon-btn" aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"} onClick={() => setPlaying((p) => !p)}>
                  <Icon name={playing ? "pause" : "play"} size={18} />
                </button>
                <button type="button" className="icon-btn" aria-label={`Assistir ${scene.title} em tela cheia`} onClick={() => onOpen(scenes, scene.id)}>
                  <Icon name="expand" size={18} />
                </button>
              </div>
            </div>
            <div className="scenes-list" role="group" aria-label="Escolher a cena de fundo">
              {scenes.map((s, i) => (
                <button key={s.id} type="button" aria-pressed={i === current} onClick={() => pick(i)}>
                  <img src={thumbOf(s)} alt="" width={96} height={54} />
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
