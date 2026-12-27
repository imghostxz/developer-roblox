# Developer Roblox — portfólio

Site estático em Vite + React + TypeScript, com a paleta azul (Electric Cobalt `#3D5AFE`, ciano `#00c6e6`, navy `#191e2b`).

## Rodar

```powershell
npm install
npm run dev
```

## Editar

Todo o conteúdo fica em `src/content.ts`: título, descrição, Discord/e-mail/links, projetos, sobre, serviços, stack e FAQ.

### Adicionar vídeos e prints

1. Vídeo: `public/media/<id>.mp4` e a capa em `public/media/posters/<id>.webp`. Print: `public/media/<id>.webp`.
2. Rode `node scripts/midia.mjs` (precisa do ffmpeg). Ele cria a miniatura e a prévia leve que faltarem.
3. Adicione uma linha na lista `projects` de `src/content.ts` (há exemplos comentados).
   - `featured: true`: aparece na abertura do site (só vídeos).
   - `wide: true`: abre a seção em largura total.
   - `map: "floresta"`: entra no álbum desse mapa; os álbuns ficam na lista `maps`.
   - YouTube também funciona: `youtube: "ID"`.

## Segurança

`public/_headers` define os cabeçalhos usados pela Cloudflare, incluindo uma Content-Security-Policy restrita.
Para usar um script, fonte ou imagem de outro domínio, é preciso liberar o domínio ali.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. No repositório: **Settings → Pages → Source: GitHub Actions**.
3. A cada push, o workflow `.github/workflows/deploy.yml` gera e publica o site.
Site publicado: https://imghostxz.github.io/developer-roblox/

A imagem de prévia é gerada a partir de `scripts/og.html` (abra no Chrome e tire um print de 1200×630).
