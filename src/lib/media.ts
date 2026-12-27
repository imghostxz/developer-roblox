import type { Project } from "../content";

export const asset = (p?: string) => (p ? `${import.meta.env.BASE_URL}${p}` : undefined);

const ytThumb = (id?: string) => (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined);

/** Small image for grids; falls back to the full one when no thumbnail was generated. */
export const thumbOf = (p: Project) => asset(p.thumb ?? p.poster ?? p.image) ?? ytThumb(p.youtube);
/** Large still image. */
export const stillOf = (p: Project) => asset(p.poster ?? p.image) ?? ytThumb(p.youtube);

export const isVideo = (p: Project) => Boolean(p.video ?? p.youtube);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Opens the viewer on `items`, starting at the item with this id. */
export type OpenViewer = (items: Project[], id: string) => void;
