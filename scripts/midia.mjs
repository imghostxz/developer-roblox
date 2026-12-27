// Gera as versões leves da mídia (precisa do ffmpeg instalado):
//   public/media/thumbs/<id>.webp    miniatura de 640 px (prints e capas)
//   public/media/previews/<id>.mp4   prévia muda de 7 s (vídeos)
// Só cria o que ainda não existe. Uso: node scripts/midia.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { parse } from "node:path";

const dir = "public/media";
mkdirSync(`${dir}/thumbs`, { recursive: true });
mkdirSync(`${dir}/previews`, { recursive: true });

function ffmpeg(input, out, args) {
  if (existsSync(out)) return;
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", input, ...args, out], { stdio: "inherit" });
  if (r.error) throw r.error;
  console.log(r.status === 0 ? `ok    ${out}` : `falha ${out}`);
}

for (const folder of [dir, `${dir}/posters`]) {
  for (const f of readdirSync(folder).filter((f) => /\.(webp|jpe?g|png)$/i.test(f))) {
    ffmpeg(`${folder}/${f}`, `${dir}/thumbs/${parse(f).name}.webp`, ["-vf", "scale=640:-2", "-quality", "74"]);
  }
}
for (const f of readdirSync(dir).filter((f) => f.endsWith(".mp4"))) {
  ffmpeg(`${dir}/${f}`, `${dir}/previews/${f}`, [
    "-t", "7", "-an", "-vf", "fps=30,scale=960:-2", "-c:v", "libx264", "-preset", "slow", "-crf", "29",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart",
  ]);
}
