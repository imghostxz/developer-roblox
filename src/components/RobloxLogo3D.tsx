import { useEffect, useRef } from "react";
import { brandPaths } from "../lib/brand-paths";

const LAYERS = 12;

/** The Roblox mark as a solid 3D object: the same glyph stacked in depth. Turns only while on screen. */
export function RobloxLogo3D() {
  const ref = useRef<HTMLDivElement>(null);
  const d = brandPaths.roblox.path;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-run", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rbx-wrap" aria-hidden>
      <div className="rbx">
        {Array.from({ length: LAYERS }, (_, i) => {
          const front = i === LAYERS - 1;
          return (
            <svg key={i} viewBox="0 0 24 24" className="rbx-layer" style={{ transform: `translateZ(${(i - (LAYERS - 1) / 2) * 1.4}px)` }}>
              {front && (
                <defs>
                  <linearGradient id="rbx-face" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#7fd3ff" />
                    <stop offset="0.45" stopColor="#00A2FF" />
                    <stop offset="1" stopColor="#3D5AFE" />
                  </linearGradient>
                </defs>
              )}
              <path d={d} fill={front ? "url(#rbx-face)" : i === 0 ? "#0a2a7a" : "#0d47c9"} />
            </svg>
          );
        })}
      </div>
    </div>
  );
}
