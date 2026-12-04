const paths: Record<string, string> = {
  game: "M6 9h4M8 7v4M15 10h.01M18 8h.01M7 4h10a5 5 0 0 1 5 5v4a5 5 0 0 1-8.6 3.5L12 15l-1.4 1.5A5 5 0 0 1 2 13V9a5 5 0 0 1 5-5Z",
  ui: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 9h18M9 21V9",
  data: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  shield: "M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6Zm-3 9 2 2 4-4",
  speed: "M12 14l4-4M3.5 17a9 9 0 1 1 17 0",
  bug: "M8 8V6a4 4 0 0 1 8 0v2M6 12H2M22 12h-4M6 17l-3 2M18 17l3 2M6 7 3 5M18 7l3-2M7 9h10v5a5 5 0 0 1-10 0Z",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6.5v1.5M12 16v1.5",
  admin: "M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6ZM12 8a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm-4 9c.8-1.6 2.3-2.5 4-2.5s3.2.9 4 2.5",
  npc: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M10 7h.01M14 7h.01",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8",
  trophy: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3",
  plug: "M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0ZM12 17v5",
};

export function Icon({ name }: { name: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name] ?? paths.game} />
    </svg>
  );
}
