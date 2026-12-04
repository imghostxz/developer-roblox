import { brandPaths } from "../lib/brand-paths";

const LAYERS = 14;

/**
 * The Roblox mark as a solid 3D object: the same glyph stacked in depth
 * (back layers darker), turning slowly and floating. Pure CSS transforms.
 */
export function RobloxLogo3D() {
  const d = brandPaths.roblox.path;
  return (
    <div className="rbx-wrap" aria-hidden>
      <div className="rbx-tilt">
      <div className="rbx">
        {Array.from({ length: LAYERS }, (_, i) => {
          const front = i === LAYERS - 1;
          const z = i - (LAYERS - 1) / 2;
          return (
            <svg key={i} viewBox="0 0 24 24" className="rbx-layer" style={{ transform: `translateZ(${z * 1.6}px)` }}>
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
      <div className="rbx-glow" />
    </div>
  );
}
