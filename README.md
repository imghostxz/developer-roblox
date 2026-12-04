# Developer Roblox — portfólio

Site estático em Vite + React + TypeScript, com a paleta azul (Electric Cobalt `#3D5AFE`, ciano `#00c6e6`, navy `#191e2b`).

## Rodar

```powershell
npm install
npm run dev
```

## Editar

Todo o conteúdo fica em `src/content.ts`: título, descrição, Discord/e-mail/links, projetos, sobre, serviços, stack e FAQ.

### Adicionar vídeos

1. Coloque o vídeo em `public/media/` e a capa em `public/media/posters/`.
2. Adicione o projeto na lista `projects` de `src/content.ts` (há exemplos comentados).
   Use `featured: true` nos que devem aparecer no destaque. YouTube também funciona (`youtube: "ID"`).

Enquanto a lista estiver vazia, a seção mostra "Demonstrações a caminho".

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. No repositório: **Settings → Pages → Source: GitHub Actions**.
3. A cada push, o workflow `.github/workflows/deploy.yml` gera e publica o site.
4. Depois de publicado, troque `./og.png` em `index.html` pelo endereço completo
   (ex.: `https://SEU-USUARIO.github.io/developer-roblox/og.png`) para a prévia do link aparecer no Discord.

A imagem de prévia é gerada a partir de `scripts/og.html` (abra no Chrome e tire um print de 1200×630, ou peça para regenerar).
