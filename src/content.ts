// ─────────────────────────────────────────────────────────────────────────────
// Todo o conteúdo do site fica aqui.
// ─────────────────────────────────────────────────────────────────────────────
import type { BrandSlug } from "./lib/brand-paths";

export const site = {
  title: "Developer Roblox",
  handle: "imghostxz",
  role: "Luau · Roblox Studio",
  tagline:
    "Sistemas de gameplay, interfaces e ferramentas para experiências no Roblox, escritos em Luau com foco em desempenho e segurança no servidor.",
  avatar: "avatar.webp",
  discord: "imghostxz",
  email: "devgamesghost@gmail.com",
  roblox: "https://www.roblox.com/pt/users/4964270925/profile",
  communities: [
    { name: "OGASHxADAM", url: "https://www.roblox.com/pt/communities/33531403/OGASHxADAM#!/about" },
    { name: "G Studio Labs", url: "https://www.roblox.com/pt/communities/35931389/G-Studio-Labs#!/about" },
  ],
};

/* ─────────────── Projetos ───────────────
   Uma linha por item. Arquivos em public/media/:
     vídeo  → public/media/pesca.mp4 + capa em public/media/posters/pesca.webp
     print  → public/media/loja.webp
   Depois rode `node scripts/midia.mjs` para gerar a miniatura e a prévia leve.

   Exemplos:
   { id: "pesca", title: "Sistema de pesca", ...video("pesca"), category: "Sistemas" },
   { id: "loja", title: "Loja", ...print("loja"), category: "Interfaces" },
   { id: "demo", title: "Demonstração", youtube: "ID_DO_VIDEO", category: "Sistemas" },

   featured: true → aparece na abertura do site (só vídeos).
   wide: true     → abre a seção dele em largura total.
   map: "id"      → entra no álbum desse mapa (lista `maps`, logo abaixo).
*/
export type Project = {
  id: string;
  title: string;
  category: Category;
  video?: string;
  youtube?: string;
  image?: string; // print estático (sem vídeo)
  poster?: string; // capa do vídeo
  thumb?: string; // miniatura leve; sem ela, usa a capa ou o print
  preview?: string; // prévia curta e muda; sem ela, não há prévia
  featured?: boolean;
  wide?: boolean;
  map?: MapId;
  square?: boolean; // vídeo 1:1
};

export const categories = ["Cinemáticas", "Mapas", "Sistemas", "Interfaces", "Studio"] as const;
export type Category = (typeof categories)[number];

const video = (id: string) => ({
  video: `media/${id}.mp4`,
  poster: `media/posters/${id}.webp`,
  thumb: `media/thumbs/${id}.webp`,
  preview: `media/previews/${id}.mp4`,
});
const print = (id: string) => ({ image: `media/${id}.webp`, thumb: `media/thumbs/${id}.webp` });

/* Álbuns de mapas. `covers`: três ids, da frente para o fundo. */
export type MapId = "castelo" | "estacao" | "pecas" | "floresta" | "gotico" | "pastel";
export const maps: { id: MapId; title: string; text: string; covers: string[] }[] = [
  {
    id: "castelo",
    title: "Castelo gótico",
    text: "Noite com neblina: anjo no cemitério, ponte sobre o lago e um salão com trono.",
    covers: ["castelo-06", "castelo-10", "castelo-02"],
  },
  {
    id: "estacao",
    title: "Estação abandonada",
    text: "Metrô subterrâneo com chuva, poças, vagão aberto e luz quente nos cantos.",
    covers: ["estacao-07", "estacao-03", "estacao-01"],
  },
  {
    id: "pecas",
    title: "Peças da estação",
    text: "Modelos 3D feitos no Blender: vagões, escada, cartazes, vegetação e entulho.",
    covers: ["peca-43", "peca-07", "peca-03"],
  },
  {
    id: "floresta",
    title: "Floresta à noite",
    text: "Rua, praça e coreto entre pinheiros, com neblina e luz de postes.",
    covers: ["mapa-08", "mapa-02", "mapa-09"],
  },
  {
    id: "gotico",
    title: "Gótico vermelho",
    text: "Arcos, piso treliçado e árvores claras sob um céu vermelho.",
    covers: ["mapa-14", "mapa-15", "mapa-17"],
  },
  {
    id: "pastel",
    title: "Rosa pastel",
    text: "Palco, colunas e caminho iluminado em tons de rosa e lilás.",
    covers: ["mapa-22", "mapa-19", "mapa-20"],
  },
];

export const projects: Project[] = [
  { id: "cine-castelo", title: "Castelo gótico", ...video("cine-castelo"), category: "Cinemáticas", map: "castelo" },
  { id: "castelo-01", title: "Entrada com o anjo", ...print("castelo-01"), category: "Mapas", map: "castelo" },
  { id: "castelo-02", title: "Anjo de perto", ...print("castelo-02"), category: "Mapas", map: "castelo" },
  { id: "castelo-03", title: "Praça redonda", ...print("castelo-03"), category: "Mapas", map: "castelo" },
  { id: "castelo-04", title: "Portão", ...print("castelo-04"), category: "Mapas", map: "castelo" },
  { id: "castelo-05", title: "Ponte com arcos", ...print("castelo-05"), category: "Mapas", map: "castelo" },
  { id: "castelo-06", title: "Fachada do castelo", ...print("castelo-06"), category: "Mapas", map: "castelo" },
  { id: "castelo-07", title: "Vista aérea", ...print("castelo-07"), category: "Mapas", map: "castelo" },
  { id: "castelo-08", title: "Salão principal", ...print("castelo-08"), category: "Mapas", map: "castelo" },
  { id: "castelo-09", title: "Salão e escadaria", ...print("castelo-09"), category: "Mapas", map: "castelo" },
  { id: "castelo-10", title: "Trono e cavaleiros", ...print("castelo-10"), category: "Mapas", map: "castelo" },
  { id: "castelo-11", title: "Quadro no salão", ...print("castelo-11"), category: "Mapas", map: "castelo" },
  { id: "castelo-12", title: "Corredor", ...print("castelo-12"), category: "Mapas", map: "castelo" },
  { id: "castelo-13", title: "Fim do corredor", ...print("castelo-13"), category: "Mapas", map: "castelo" },
  { id: "cine-estacao", title: "Estação abandonada", video: "media/cine-estacao.mp4", poster: "media/posters/cine-estacao.webp", thumb: "media/thumbs/cine-estacao.webp", preview: "media/previews/cine-estacao.mp4", category: "Cinemáticas", map: "estacao", square: true },
  { id: "estacao-01", title: "Saguão", ...print("estacao-01"), category: "Mapas", map: "estacao" },
  { id: "estacao-02", title: "Chuva na claraboia", ...print("estacao-02"), category: "Mapas", map: "estacao" },
  { id: "estacao-03", title: "Relâmpago", ...print("estacao-03"), category: "Mapas", map: "estacao" },
  { id: "estacao-04", title: "Poça com onda", ...print("estacao-04"), category: "Mapas", map: "estacao" },
  { id: "estacao-05", title: "Vagão na plataforma", ...print("estacao-05"), category: "Mapas", map: "estacao" },
  { id: "estacao-06", title: "Janelas do vagão", ...print("estacao-06"), category: "Mapas", map: "estacao" },
  { id: "estacao-07", title: "Dentro do vagão", ...print("estacao-07"), category: "Mapas", map: "estacao" },
  { id: "estacao-08", title: "Parede central", ...print("estacao-08"), category: "Mapas", map: "estacao" },
  { id: "estacao-09", title: "Cartaz e heras", ...print("estacao-09"), category: "Mapas", map: "estacao" },
  { id: "estacao-10", title: "Banco", ...print("estacao-10"), category: "Mapas", map: "estacao" },
  { id: "estacao-11", title: "Trilhos alagados", ...print("estacao-11"), category: "Mapas", map: "estacao" },
  { id: "estacao-12", title: "Grade do túnel", ...print("estacao-12"), category: "Mapas", map: "estacao" },
  { id: "estacao-13", title: "Passagem", ...print("estacao-13"), category: "Mapas", map: "estacao" },
  { id: "estacao-14", title: "Escada", ...print("estacao-14"), category: "Mapas", map: "estacao" },
  { id: "estacao-15", title: "Chuva no saguão", ...print("estacao-15"), category: "Mapas", map: "estacao" },
  { id: "peca-01", title: "Abóbada", ...print("peca-01"), category: "Mapas", map: "pecas" },
  { id: "peca-02", title: "Arandela", ...print("peca-02"), category: "Mapas", map: "pecas" },
  { id: "peca-03", title: "Banco", ...print("peca-03"), category: "Mapas", map: "pecas" },
  { id: "peca-04", title: "Batente", ...print("peca-04"), category: "Mapas", map: "pecas" },
  { id: "peca-05", title: "Cartaz: costa", ...print("peca-05"), category: "Mapas", map: "pecas" },
  { id: "peca-06", title: "Cartaz: café", ...print("peca-06"), category: "Mapas", map: "pecas" },
  { id: "peca-07", title: "Cartaz: expresso", ...print("peca-07"), category: "Mapas", map: "pecas" },
  { id: "peca-08", title: "Cartaz: teatro", ...print("peca-08"), category: "Mapas", map: "pecas" },
  { id: "peca-09", title: "Claraboia", ...print("peca-09"), category: "Mapas", map: "pecas" },
  { id: "peca-10", title: "Entulho", ...print("peca-10"), category: "Mapas", map: "pecas" },
  { id: "peca-11", title: "Entulho com tábuas", ...print("peca-11"), category: "Mapas", map: "pecas" },
  { id: "peca-12", title: "Escada", ...print("peca-12"), category: "Mapas", map: "pecas" },
  { id: "peca-13", title: "Luminária fluorescente", ...print("peca-13"), category: "Mapas", map: "pecas" },
  { id: "peca-14", title: "Parede do fundo norte", ...print("peca-14"), category: "Mapas", map: "pecas" },
  { id: "peca-15", title: "Parede do fundo sul", ...print("peca-15"), category: "Mapas", map: "pecas" },
  { id: "peca-16", title: "Grade do túnel", ...print("peca-16"), category: "Mapas", map: "pecas" },
  { id: "peca-17", title: "Hera pendente", ...print("peca-17"), category: "Mapas", map: "pecas" },
  { id: "peca-18", title: "Hera fina", ...print("peca-18"), category: "Mapas", map: "pecas" },
  { id: "peca-19", title: "Hera densa", ...print("peca-19"), category: "Mapas", map: "pecas" },
  { id: "peca-20", title: "Hera larga", ...print("peca-20"), category: "Mapas", map: "pecas" },
  { id: "peca-21", title: "Lampião lateral", ...print("peca-21"), category: "Mapas", map: "pecas" },
  { id: "peca-22", title: "Lampião central", ...print("peca-22"), category: "Mapas", map: "pecas" },
  { id: "peca-23", title: "Parede lateral", ...print("peca-23"), category: "Mapas", map: "pecas" },
  { id: "peca-24", title: "Lixo espalhado", ...print("peca-24"), category: "Mapas", map: "pecas" },
  { id: "peca-25", title: "Sacos de lixo", ...print("peca-25"), category: "Mapas", map: "pecas" },
  { id: "peca-26", title: "Caixotes quebrados", ...print("peca-26"), category: "Mapas", map: "pecas" },
  { id: "peca-27", title: "Saguão", ...print("peca-27"), category: "Mapas", map: "pecas" },
  { id: "peca-28", title: "Mato", ...print("peca-28"), category: "Mapas", map: "pecas" },
  { id: "peca-29", title: "Parede central", ...print("peca-29"), category: "Mapas", map: "pecas" },
  { id: "peca-30", title: "Passagem em arco", ...print("peca-30"), category: "Mapas", map: "pecas" },
  { id: "peca-31", title: "Piso central", ...print("peca-31"), category: "Mapas", map: "pecas" },
  { id: "peca-32", title: "Piso central, início", ...print("peca-32"), category: "Mapas", map: "pecas" },
  { id: "peca-33", title: "Piso lateral", ...print("peca-33"), category: "Mapas", map: "pecas" },
  { id: "peca-34", title: "Piso lateral, início", ...print("peca-34"), category: "Mapas", map: "pecas" },
  { id: "peca-35", title: "Poça d'água", ...print("peca-35"), category: "Mapas", map: "pecas" },
  { id: "peca-36", title: "Soleira", ...print("peca-36"), category: "Mapas", map: "pecas" },
  { id: "peca-37", title: "Travessia direita", ...print("peca-37"), category: "Mapas", map: "pecas" },
  { id: "peca-38", title: "Travessia esquerda", ...print("peca-38"), category: "Mapas", map: "pecas" },
  { id: "peca-39", title: "Vagão antigo", ...print("peca-39"), category: "Mapas", map: "pecas" },
  { id: "peca-40", title: "Trilho", ...print("peca-40"), category: "Mapas", map: "pecas" },
  { id: "peca-41", title: "Túnel direito", ...print("peca-41"), category: "Mapas", map: "pecas" },
  { id: "peca-42", title: "Túnel esquerdo", ...print("peca-42"), category: "Mapas", map: "pecas" },
  { id: "peca-43", title: "Vagão de metrô", ...print("peca-43"), category: "Mapas", map: "pecas" },
  { id: "peca-44", title: "Interior do vagão", ...print("peca-44"), category: "Mapas", map: "pecas" },
  { id: "cine-rua", title: "Cidade à noite", ...video("cine-rua"), category: "Cinemáticas", featured: true },
  { id: "cine-gotico", title: "Gótico vermelho", ...video("cine-gotico"), category: "Cinemáticas", featured: true, wide: true, map: "gotico" },
  { id: "cine-noturno", title: "Floresta à noite", ...video("cine-noturno"), category: "Cinemáticas", featured: true, map: "floresta" },
  { id: "cine-memes", title: "Avenida dourada", ...video("cine-memes"), category: "Cinemáticas", featured: true },
  { id: "cine-pretobranco", title: "Preto e branco", ...video("cine-pretobranco"), category: "Cinemáticas" },
  { id: "cine-qcore", title: "Garagem amarela", ...video("cine-qcore"), category: "Cinemáticas" },
  { id: "cine-femininas", title: "Garagem neon", ...video("cine-femininas"), category: "Cinemáticas" },
  { id: "mapa-08", title: "Rua até o coreto", ...print("mapa-08"), category: "Mapas", map: "floresta" },
  { id: "mapa-02", title: "Praça com a árvore", ...print("mapa-02"), category: "Mapas", map: "floresta" },
  { id: "mapa-09", title: "Cruzamento", ...print("mapa-09"), category: "Mapas", map: "floresta" },
  { id: "mapa-03", title: "Carro antigo na praça", ...print("mapa-03"), category: "Mapas", map: "floresta" },
  { id: "mapa-06", title: "Faixas de pedestre", ...print("mapa-06"), category: "Mapas", map: "floresta" },
  { id: "mapa-10", title: "Coreto de pedra", ...print("mapa-10"), category: "Mapas", map: "floresta" },
  { id: "mapa-07", title: "Rua na neblina", ...print("mapa-07"), category: "Mapas", map: "floresta" },
  { id: "mapa-12", title: "Vista aérea", ...print("mapa-12"), category: "Mapas", map: "floresta" },
  { id: "mapa-13", title: "Planta do mapa", ...print("mapa-13"), category: "Mapas", map: "floresta" },
  { id: "mapa-14", title: "Caminho central", ...print("mapa-14"), category: "Mapas", map: "gotico" },
  { id: "mapa-15", title: "Vista aérea", ...print("mapa-15"), category: "Mapas", map: "gotico" },
  { id: "mapa-17", title: "Postes e arcos", ...print("mapa-17"), category: "Mapas", map: "gotico" },
  { id: "mapa-16", title: "Avenida de árvores", ...print("mapa-16"), category: "Mapas", map: "gotico" },
  { id: "mapa-18", title: "Caminho com a interface", ...print("mapa-18"), category: "Mapas", map: "gotico" },
  { id: "mapa-22", title: "Entrada entre colunas", ...print("mapa-22"), category: "Mapas", map: "pastel" },
  { id: "mapa-19", title: "Palco central", ...print("mapa-19"), category: "Mapas", map: "pastel" },
  { id: "mapa-20", title: "Avenida de colunas", ...print("mapa-20"), category: "Mapas", map: "pastel" },
  { id: "mapa-23", title: "Vista frontal", ...print("mapa-23"), category: "Mapas", map: "pastel" },
  { id: "mapa-21", title: "Vista aérea", ...print("mapa-21"), category: "Mapas", map: "pastel" },
  { id: "sistema-skin", title: "Visualizador de skins", ...video("sistema-skin"), category: "Sistemas" },
  { id: "sistema-loja", title: "Loja e editor de avatar", ...video("sistema-loja"), category: "Sistemas" },
  { id: "memes-interface", title: "Placares e menu dourado", ...print("memes-interface"), category: "Sistemas" },
  { id: "ui-view-skin", title: "Detalhes da skin", ...print("ui-view-skin"), category: "Interfaces" },
  { id: "ui-loja", title: "Loja de roupas", ...print("ui-loja"), category: "Interfaces" },
  { id: "ui-editor-cores", title: "Editor de avatar: cores", ...print("ui-editor-cores"), category: "Interfaces" },
  { id: "ui-editor-escalas", title: "Editor de avatar: escalas", ...print("ui-editor-escalas"), category: "Interfaces" },
  { id: "ui-editor-itens", title: "Editor de avatar: itens", ...print("ui-editor-itens"), category: "Interfaces" },
  { id: "qcore-interface", title: "Menu escuro", ...print("qcore-interface"), category: "Interfaces" },
  { id: "sistema-vermelho", title: "Menu vermelho", ...print("sistema-vermelho"), category: "Interfaces" },
  { id: "sistema-pink", title: "Menu rosa", ...print("sistema-pink"), category: "Interfaces" },
  { id: "studio-rua", title: "Cena no Roblox Studio", ...print("studio-rua"), category: "Studio" },
];

/* ─────────────── Ghostly (produto próprio) ─────────────── */
export const ghostly = {
  title: "Produto\u00a0próprio: Ghostly",
  text: "Seu avatar do Roblox, seus links e sua música em uma página só, com um endereço seu.",
  facts: ["Endereço próprio: myghostly.com/seunome", "Entrada com o Discord", "Grátis, sem cartão"],
  url: "https://myghostly.com/",
  profile: "https://myghostly.com/ghostdev/solo",
  image: "media/ghostly.webp",
};

/* ─────────────── Sobre ─────────────── */
export const about = {
  title: "Da ideia ao sistema funcionando dentro do jogo.",
  paragraphs: [
    "Sou desenvolvedor Roblox há quase 2 anos, com experiência em desenvolvimento de sistemas, mecânicas de gameplay e interfaces utilizando Luau.",
    "Minha trajetória com programação e engenharia de software começou há quase 6 anos.",
  ],
};

/* ─────────────── Exemplos de código (ilustrativos) ─────────────── */
export type CodeExample = {
  id: string;
  label: string;
  file: string;
  lang: "luau" | "sql";
  summary: [string, string][]; // linhas da tabela: [campo, valor]
  code: string;
};

export const codeExamples: CodeExample[] = [
  {
    id: "data",
    label: "Dados do jogador",
    file: "PlayerData.server.luau",
    lang: "luau",
    summary: [
      ["Sistema", "Salvar e carregar progresso"],
      ["Roda em", "Servidor"],
      ["Destaque", "Retentativas e valores padrão"],
    ],
    code: `--!strict
local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("PlayerData_v1")

local DEFAULT = { coins = 0, level = 1, inventory = {} }

-- Tenta até 3 vezes antes de desistir
local function load(userId: number)
  for attempt = 1, 3 do
    local ok, data = pcall(store.GetAsync, store, tostring(userId))
    if ok then
      return data or table.clone(DEFAULT)
    end
    task.wait(attempt) -- espera um pouco mais a cada falha
  end
  return nil -- quem chamou decide: kick ou modo offline
end`,
  },
  {
    id: "remote",
    label: "Remote seguro",
    file: "Shop.server.luau",
    lang: "luau",
    summary: [
      ["Sistema", "Compra pela loja do jogo"],
      ["Roda em", "Servidor"],
      ["Destaque", "Anti-spam e validação de tipos"],
    ],
    code: `--!strict
local COOLDOWN = 0.5
local lastCall: { [Player]: number } = {}

BuyItem.OnServerEvent:Connect(function(player, itemId)
  -- 1. Tipo errado = cliente modificado, ignora
  if typeof(itemId) ~= "string" then return end

  -- 2. Limita chamadas para evitar spam
  local now = os.clock()
  if now - (lastCall[player] or 0) < COOLDOWN then return end
  lastCall[player] = now

  -- 3. O preço vem do servidor, nunca do cliente
  local item = Catalog[itemId]
  if item and Wallet.spend(player, item.price) then
    Inventory.add(player, itemId)
  end
end)`,
  },
  {
    id: "inventory",
    label: "Inventário",
    file: "Inventory.luau",
    lang: "luau",
    summary: [
      ["Sistema", "Inventário com limite de espaço"],
      ["Roda em", "Módulo compartilhado"],
      ["Destaque", "Orientado a objetos e tipado"],
    ],
    code: `--!strict
local Inventory = {}
Inventory.__index = Inventory

export type Inventory = typeof(setmetatable({} :: {
  items: { [string]: number },
  capacity: number,
}, Inventory))

function Inventory.new(capacity: number): Inventory
  return setmetatable({ items = {}, capacity = capacity }, Inventory)
end

-- Retorna false quando não há espaço
function Inventory.add(self: Inventory, id: string, amount: number): boolean
  local count = 0
  for _, n in self.items do count += n end
  if count + amount > self.capacity then return false end
  self.items[id] = (self.items[id] or 0) + amount
  return true
end

return Inventory`,
  },
  {
    id: "sql",
    label: "Banco de dados",
    file: "schema.sql",
    lang: "sql",
    summary: [
      ["Sistema", "Registro de compras do jogo"],
      ["Roda em", "Backend / bot"],
      ["Destaque", "Recibos sem duplicidade"],
    ],
    code: `-- Jogadores que já compraram algo
CREATE TABLE players (
  user_id    BIGINT PRIMARY KEY,
  username   TEXT   NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cada compra uma vez só (recibo único)
CREATE TABLE purchases (
  id         INTEGER PRIMARY KEY,
  user_id    BIGINT  NOT NULL REFERENCES players (user_id),
  receipt_id TEXT    NOT NULL UNIQUE,
  robux      INTEGER NOT NULL CHECK (robux > 0)
);

-- Busca rápida do histórico por jogador
CREATE INDEX idx_purchases_user ON purchases (user_id);`,
  },
];

/* ─────────────── Serviços (3 blocos) ─────────────── */
export const serviceGroups = [
  {
    icon: "game",
    title: "Gameplay e sistemas",
    items: [
      ["Mecânicas de jogo", "Combate, missões, progressão e o loop principal."],
      ["NPCs e inimigos", "Navegação, estados e reações ao jogador."],
      ["Animações e efeitos", "Tweens, partículas e câmera com impacto."],
      ["Rankings e eventos", "Leaderboards, recompensas diárias e eventos temporários."],
    ],
  },
  {
    icon: "ui",
    title: "Interfaces e economia",
    items: [
      ["Interfaces", "Menus, HUD, lojas e inventários responsivos."],
      ["Dados e progressão", "DataStore e sessões seguras para salvar tudo."],
      ["Economia e monetização", "Moedas, Game Passes e Developer Products validados."],
      ["Painéis de admin", "Comandos e moderação com níveis de permissão."],
    ],
  },
  {
    icon: "shield",
    title: "Segurança e manutenção",
    items: [
      ["Anti-exploit", "Validação no servidor e revisão de RemoteEvents."],
      ["Otimização", "Menos lag: gargalos, memória e scripts pesados."],
      ["Correção de bugs", "Diagnóstico de erros difíceis de reproduzir."],
      ["Integrações externas", "HttpService, webhooks e APIs de terceiros."],
    ],
  },
] as const;

/* ─────────────── Stack ─────────────── */
export type StackItem = { name: string; icon?: BrandSlug };
// items: ferramentas com logo próprio. apis: recursos sem logo, listados como texto.
export const stack: { group: string; items: StackItem[]; apis?: string[] }[] = [
  {
    group: "Linguagens",
    items: [
      { name: "Luau", icon: "luau" },
      { name: "Lua", icon: "lua" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sqlite" },
    ],
  },
  {
    group: "Roblox",
    items: [{ name: "Roblox Studio", icon: "robloxstudio" }],
    apis: ["DataStoreService", "MemoryStoreService", "RemoteEvents", "TweenService", "MarketplaceService", "HttpService"],
  },
  {
    group: "Ferramentas",
    items: [
      { name: "Claude Code", icon: "claude" },
      { name: "Rojo" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Node.js", icon: "nodejs" },
    ],
  },
];

/* ─────────────── FAQ ─────────────── */
export const faq = [
  {
    q: "Quanto tempo leva um projeto?",
    a: "Depende do escopo. Um sistema pequeno pode ficar pronto em poucos dias; sistemas maiores são divididos em etapas com entregas parciais.",
  },
  {
    q: "Quais formas de pagamento você aceita?",
    a: "Real, dólar ou Robux. O valor é combinado antes de começar, de acordo com o escopo.",
  },
  {
    q: "Faz manutenção depois da entrega?",
    a: "Sim. Correções de problemas ligados ao que foi entregue estão incluídas por um período combinado; mudanças novas são orçadas à parte.",
  },
  {
    q: "Como funciona o processo?",
    a: "Você descreve a ideia, eu proponho o escopo e o prazo, e acompanho o desenvolvimento com prévias até a entrega no seu place.",
  },
  {
    q: "Trabalha com jogos já em andamento?",
    a: "Sim. Posso entrar em um projeto existente, entender a estrutura atual e evoluir ou corrigir os sistemas.",
  },
];
