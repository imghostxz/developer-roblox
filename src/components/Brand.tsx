import { brandPaths, type BrandSlug } from "../lib/brand-paths";

/** App-icon look: squircle with the brand colour, glyph in the brand's contrast colour. */
const tiles: Record<BrandSlug, { bg: string; fg: string; full?: boolean }> = {
  roblox: { bg: "#ffffff", fg: "#111111" },
  robloxstudio: { bg: "#00A2FF", fg: "#ffffff" },
  luau: { bg: "#0c63b8", fg: "#ffffff" },
  lua: { bg: "#2c2cc9", fg: "#ffffff" },
  discord: { bg: "#5865F2", fg: "#ffffff" },
  discordjs: { bg: "#3d44a8", fg: "#ffffff" },
  java: { bg: "#e76f00", fg: "#ffffff" },
  python: { bg: "#3776AB", fg: "#FFD43B" },
  javascript: { bg: "#111111", fg: "#F7DF1E", full: true },
  typescript: { bg: "#ffffff", fg: "#3178C6", full: true },
  html: { bg: "#E34F26", fg: "#ffffff" },
  css: { bg: "#663399", fg: "#ffffff" },
  mysql: { bg: "#4479A1", fg: "#ffffff" },
  postgresql: { bg: "#336791", fg: "#ffffff" },
  sqlite: { bg: "#0f80cc", fg: "#ffffff" },
  mongodb: { bg: "#3f9a41", fg: "#ffffff" },
  nodejs: { bg: "#4f9a3e", fg: "#ffffff" },
  git: { bg: "#F03C2E", fg: "#ffffff" },
  github: { bg: "#ffffff", fg: "#181717" },
  claude: { bg: "#f4efe6", fg: "#D97757" },
  linux: { bg: "#FCC624", fg: "#111111" },
  bash: { bg: "#2e3a2a", fg: "#7be04a" },
  gmail: { bg: "#ffffff", fg: "#EA4335" },
  mcp: { bg: "#ffffff", fg: "#111111" },
  vscode: { bg: "#007ACC", fg: "#ffffff" },
};

export function BrandGlyph({ slug, size = 16, color }: { slug: BrandSlug; size?: number | string; color?: string }) {
  if (slug === "vscode") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
        <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" fill="none" stroke={color ?? "#007ACC"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  const b = brandPaths[slug];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d={b.path} fill={color ?? b.hex} />
    </svg>
  );
}

export function BrandTile({ slug, size = 30 }: { slug?: BrandSlug; size?: number }) {
  const radius = Math.round(size * 0.28);
  if (!slug) {
    // No public logo available (e.g. Rojo): a neutral tile keeps the row aligned.
    return (
      <span className="tile tile-plain" style={{ width: size, height: size, borderRadius: radius }} aria-hidden>
        <svg viewBox="0 0 24 24" width={size * 0.55} height={size * 0.55}>
          <path d="M12 3 21 8v8l-9 5-9-5V8Z" fill="none" stroke="#8fa2ff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  const t = tiles[slug];
  return (
    <span
      className="tile"
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: `linear-gradient(160deg, color-mix(in srgb, ${t.bg} 80%, white), ${t.bg} 55%, color-mix(in srgb, ${t.bg} 85%, black))`,
      }}
    >
      <BrandGlyph slug={slug} size={t.full ? size : Math.round(size * 0.54)} color={t.fg} />
    </span>
  );
}
