import { useEffect, useRef, useState } from "react";
import type { Project } from "../content";
import { asset, isVideo, prefersReducedMotion, stillOf, thumbOf } from "../lib/media";
import { Icon } from "./Icon";

const FLICK = 0.11; // px/ms
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

/** Image that follows the finger. Buttons and arrow keys swap it instantly; only a swipe animates. */
function SwipeImage({ p, from, onSwipe, onClose }: { p: Project; from: number; onSwipe: (dir: number) => void; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; dx: number; last: number; t: number; v: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    if (!from) return;
    const still = prefersReducedMotion();
    box.current?.animate([{ opacity: 0, transform: still ? "none" : `translateX(${from * 56}px)` }, { opacity: 1, transform: "none" }], {
      duration: 220,
      easing: EASE,
    });
  }, [from]);

  function down(e: React.PointerEvent) {
    if (drag.current) {
      // A second finger means pinch: put the image back and leave the gesture to the browser.
      rest();
      return;
    }
    if (e.button !== 0 || (window.visualViewport?.scale ?? 1) > 1.01) return;
    drag.current = { id: e.pointerId, x: e.clientX, dx: 0, last: e.clientX, t: e.timeStamp, v: 0, moved: false };
    suppressClick.current = false;
  }
  function move(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x;
    if (!d.moved && Math.abs(d.dx) > 6) {
      d.moved = true;
      suppressClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const now = e.timeStamp;
    d.v = (e.clientX - d.last) / Math.max(now - d.t, 8);
    d.last = e.clientX;
    d.t = now;
    if (d.moved && box.current) box.current.style.transform = `translateX(${d.dx}px)`;
  }
  function rest() {
    const el = box.current;
    const dx = drag.current?.dx ?? 0;
    drag.current = null;
    if (!el) return;
    el.style.transform = "";
    if (dx) el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 220, easing: EASE });
  }
  function up(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const v = e.timeStamp - d.t < 50 ? d.v : 0;
    const same = Math.sign(v) === Math.sign(d.dx);
    const flick = Math.abs(v) > FLICK;
    const far = Math.abs(d.dx) > Math.min(window.innerWidth * 0.3, 220);
    if (d.moved && (flick ? same : far)) {
      drag.current = null;
      onSwipe(d.dx < 0 ? 1 : -1);
    } else rest();
  }

  /** The image is letterboxed inside its box: a click outside the picture closes. */
  function click(e: React.MouseEvent) {
    if (suppressClick.current) return;
    const img = box.current?.querySelector("img");
    if (!img?.naturalWidth) return;
    const r = img.getBoundingClientRect();
    const k = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
    const outX = Math.abs(e.clientX - (r.left + r.width / 2)) > (img.naturalWidth * k) / 2;
    const outY = Math.abs(e.clientY - (r.top + r.height / 2)) > (img.naturalHeight * k) / 2;
    if (outX || outY) onClose();
  }

  return (
    <div className="lb-swipe" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={rest} onClick={click}>
      <div ref={box} className="lb-image">
        {/* The thumbnail is already cached: it fills the frame while the full image loads. */}
        <img src={thumbOf(p)} alt="" aria-hidden draggable={false} />
        <img src={asset(p.image)} alt={p.title} draggable={false} />
      </div>
    </div>
  );
}

export function Lightbox({
  items,
  index,
  open,
  onStep,
  onClose,
}: {
  items: Project[];
  index: number;
  open: boolean;
  onStep: (by: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [from, setFrom] = useState(0); // direction of the last swipe; 0 = no entrance
  const p = items[index];
  const many = items.length > 1;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Next and previous images are fetched ahead, one step only.
  useEffect(() => {
    if (!open || items.length < 2) return;
    for (const by of [1, -1]) {
      const n = items[(index + by + items.length) % items.length];
      if (n.image) new Image().src = asset(n.image)!;
    }
  }, [open, index, items]);

  function go(by: number, swipe = false) {
    setFrom(swipe ? by : 0);
    onStep(by);
  }

  function onKey(e: React.KeyboardEvent) {
    // On a focused video the arrows seek, as the browser does.
    if (!many || (e.target as HTMLElement).tagName === "VIDEO" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else return;
    e.preventDefault();
  }

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-labelledby="lb-title"
      onClose={() => {
        setFrom(0);
        onClose();
      }}
      onKeyDown={onKey}
    >
      {p && (
        <>
          <div className="lb-bar">
            <p id="lb-title" className="lb-title" aria-live="polite">
              <strong>{p.title}</strong>
              <span>
                {p.category}
                {many && (
                  <>
                    {" · "}
                    <span className="num">
                      {index + 1} de {items.length}
                    </span>
                  </>
                )}
              </span>
            </p>
            <button type="button" className="icon-btn" aria-label="Fechar" onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>
          <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
            {!isVideo(p) ? (
              <SwipeImage key={p.id} p={p} from={from} onSwipe={(dir) => (many ? go(dir, true) : onClose())} onClose={onClose} />
            ) : !open ? (
              <img className="lb-still" src={stillOf(p)} alt="" />
            ) : p.video ? (
              <video key={p.id} data-square={p.square || undefined} src={asset(p.video)} poster={asset(p.poster)} controls autoPlay playsInline aria-label={p.title} />
            ) : (
              <iframe
                key={p.id}
                src={`https://www.youtube-nocookie.com/embed/${p.youtube}?autoplay=1&rel=0`}
                title={p.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
          </div>
          {many && (
            <>
              <button type="button" className="icon-btn lb-nav lb-prev" aria-label="Anterior" onClick={() => go(-1)}>
                <Icon name="prev" />
              </button>
              <button type="button" className="icon-btn lb-nav lb-next" aria-label="Próximo" onClick={() => go(1)}>
                <Icon name="next" />
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
