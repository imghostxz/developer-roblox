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
   Adicione um item por vídeo. O arquivo vai em public/media/ (ex.: public/media/pesca.mp4)
   e a capa em public/media/posters/ (ex.: pesca.webp). Também aceita YouTube.

   Exemplo:
   {
     id: "pesca",
     title: "Sistema de pesca",
     category: "Gameplay",
     description: "Progressão de níveis, peixes raros e varas com atributos diferentes.",
     video: "media/pesca.mp4",
     poster: "media/posters/pesca.webp",
     featured: true,
   },
   { id: "loja", title: "Loja e inventário", category: "Interfaces",
     description: "...", youtube: "ID_DO_VIDEO" },
*/
export type Project = {
  id: string;
  category: Category;
  video?: string;
  youtube?: string;
  image?: string; // print estático (sem vídeo)
  poster?: string;
  featured?: boolean;
};

export const categories = ["Cinemáticas", "Mapas", "Sistemas", "Interfaces", "Studio"] as const;
export type Category = (typeof categories)[number];

const m = (id: string) => ({ video: `media/${id}.mp4`, poster: `media/posters/${id}.webp` });

export const projects: Project[] = [
  { id: "cine-noturno", ...m("cine-noturno"), category: "Cinemáticas", featured: true },
  { id: "cine-rua", ...m("cine-rua"), category: "Cinemáticas", featured: true },
  { id: "cine-gotico", ...m("cine-gotico"), category: "Cinemáticas", featured: true },
  { id: "cine-memes", ...m("cine-memes"), category: "Cinemáticas", featured: true },
  { id: "cine-pretobranco", ...m("cine-pretobranco"), category: "Cinemáticas" },
  { id: "cine-qcore", ...m("cine-qcore"), category: "Cinemáticas" },
  { id: "cine-femininas", ...m("cine-femininas"), category: "Cinemáticas" },
  { id: "mapa-02", image: "media/mapa-02.webp", category: "Mapas" },
  { id: "mapa-03", image: "media/mapa-03.webp", category: "Mapas" },
  { id: "mapa-06", image: "media/mapa-06.webp", category: "Mapas" },
  { id: "mapa-07", image: "media/mapa-07.webp", category: "Mapas" },
  { id: "mapa-08", image: "media/mapa-08.webp", category: "Mapas" },
  { id: "mapa-09", image: "media/mapa-09.webp", category: "Mapas" },
  { id: "mapa-10", image: "media/mapa-10.webp", category: "Mapas" },
  { id: "mapa-12", image: "media/mapa-12.webp", category: "Mapas" },
  { id: "mapa-13", image: "media/mapa-13.webp", category: "Mapas" },
  { id: "mapa-14", image: "media/mapa-14.webp", category: "Mapas" },
  { id: "mapa-15", image: "media/mapa-15.webp", category: "Mapas" },
  { id: "mapa-16", image: "media/mapa-16.webp", category: "Mapas" },
  { id: "mapa-17", image: "media/mapa-17.webp", category: "Mapas" },
  { id: "mapa-18", image: "media/mapa-18.webp", category: "Mapas" },
  { id: "mapa-19", image: "media/mapa-19.webp", category: "Mapas" },
  { id: "mapa-20", image: "media/mapa-20.webp", category: "Mapas" },
  { id: "mapa-21", image: "media/mapa-21.webp", category: "Mapas" },
  { id: "mapa-22", image: "media/mapa-22.webp", category: "Mapas" },
  { id: "mapa-23", image: "media/mapa-23.webp", category: "Mapas" },
  { id: "sistema-skin", ...m("sistema-skin"), category: "Sistemas", featured: true },
  { id: "sistema-loja", ...m("sistema-loja"), category: "Sistemas" },
  { id: "ui-view-skin", image: "media/ui-view-skin.webp", category: "Interfaces" },
  { id: "ui-loja", image: "media/ui-loja.webp", category: "Interfaces" },
  { id: "ui-editor-cores", image: "media/ui-editor-cores.webp", category: "Interfaces" },
  { id: "ui-editor-escalas", image: "media/ui-editor-escalas.webp", category: "Interfaces" },
  { id: "ui-editor-itens", image: "media/ui-editor-itens.webp", category: "Interfaces" },
  { id: "studio-rua", image: "media/studio-rua.webp", category: "Studio" },
  { id: "sistema-vermelho", image: "media/sistema-vermelho.webp", category: "Interfaces" },
  { id: "sistema-pink", image: "media/sistema-pink.webp", category: "Interfaces" },
  { id: "qcore-interface", image: "media/qcore-interface.webp", category: "Interfaces" },
  { id: "memes-interface", image: "media/memes-interface.webp", category: "Sistemas" },
];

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
