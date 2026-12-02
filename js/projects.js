/**
 * Configuração do site + cadastro de projetos.
 *
 * Para adicionar um novo vídeo:
 * 1. Salve a thumbnail em assets/images/ (preferencialmente .webp)
 * 2. Copie um objeto do array `projects` e preencha os campos
 * 3. Use o ID do YouTube (a parte depois de v= ou youtu.be/)
 * 4. Defina formato: "Vertical" | "Horizontal"
 * 5. Defina `ordem` (menor = aparece primeiro na home / listagens)
 * 6. Defina `destaque: true` para aparecer na home (máx. 4)
 * 7. Se o vídeo ainda não existir, use placeholder: true e videoId: null
 * 8. Preencha descricao/prazo e, se houver, reviewId (js/reviews.js)
 */

const siteConfig = {
  name: "Gabriel",
  brand: "Gabriel.Edit",
  /** Substitua pelo domínio real após publicar (também em index.html, robots.txt e sitemap.xml) */
  canonicalUrl: "https://gabrieleditorvideo.vercel.app/",
  /** Atualize quando chegar uma nova avaliação publicada no site */
  reviewedProjectsCount: 5,
  /**
   * Contato — edite só estes valores (número, e-mail e URL).
   * O restante do site monta os links a partir daqui.
   */
  contact: {
    /** Só dígitos, com DDI (ex.: 5561999999999) */
    whatsappNumber: "5561995815904",
    email: "gabriel8webprogrammer@gmail.com",
    freelas99Url: "https://www.99freelas.com.br/user/Gabriel-programmer",
    whatsappQuoteMessage:
      "Olá Gabriel, vi seu portfólio e quero orçar uma edição de vídeo",
    /** Preencha quando tiver o perfil */
    workanaUrl: "",
  },
  /**
   * Constantes da seção "Como funciona" — edite aqui.
   * firstVersionDeadline → [PRAZO]
   * includedRevisions → [N]
   */
  process: {
    firstVersionDeadline: "48h",
    includedRevisions: 2,
  },
  /**
   * Constantes da seção Sobre — edite aqui.
   * projectsDelivered → [N] projetos entregues
   * rating → nota exibida
   * deliveryDeadline → Entrega em até [PRAZO]
   */
  about: {
    projectsDelivered: 8,
    rating: "5.0",
    deliveryDeadline: "48h",
  },
};

/**
 * @typedef {Object} Project
 * @property {number|string} id
 * @property {string} titulo
 * @property {"Anúncio"|"Reels"|"YouTube"|"Podcast"|string} categoria
 * @property {"Vertical"|"Horizontal"} formato
 * @property {number} ordem - menor número aparece primeiro
 * @property {boolean} destaque - aparece na home (máx. 4)
 * @property {string} descricao  - objetivo do vídeo (quebra de linha natural no card)
 * @property {string|null} [prazo] - ex. "Entregue em 24h"
 * @property {number|string|null} [reviewId] - id em js/reviews.js
 * @property {string} thumbnail
 * @property {"youtube"|"vimeo"|"file"} videoType
 * @property {string|null} videoId
 * @property {string[]} [tools]
 * @property {string} [client]
 * @property {boolean} [placeholder]
 */

/** @type {Project[]} */
const projects = [
  {
    id: 1,
    titulo: "Apenas Comece",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 8,
    destaque: false,
    descricao: "Reel motivacional com B-rolls e trilha cativante.",
    prazo: null, // TODO: ex. "Entregue em 24h"
    reviewId: null,
    thumbnail: "/assets/images/apenas-comece.webp",
    videoType: "youtube",
    videoId: "IJM13g-7gwo",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 2,
    titulo: "Como Vender um Infoproduto",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 9,
    destaque: false,
    descricao: "Corte dinâmico de podcast sobre vendas de infoproduto.",
    prazo: null, // TODO: ex. "Entregue em 24h"
    reviewId: null,
    thumbnail: "/assets/images/motivacional-corte.webp",
    videoType: "youtube",
    videoId: "y9C8157rPwA",
    tools: ["CapCut", "Legendas animadas"],
  },
  {
    id: 3,
    titulo: "Comercial Zynov Lab",
    categoria: "Anúncio",
    formato: "Horizontal",
    ordem: 7,
    destaque: false,
    descricao: "Anúncio para a conta TikTok @zynovlab.",
    prazo: null, // TODO: ex. "Entregue em 24h"
    reviewId: null,
    thumbnail: "/assets/images/comercial-zynov-lab.webp",
    videoType: "youtube",
    videoId: "IoAEBwfWg74",
    tools: ["CapCut", "Inteligência Artificial"],
  },
  {
    id: 5,
    titulo: "Continue",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 10,
    destaque: false,
    descricao: "Reel motivacional com B-rolls e trilha cativante.",
    prazo: null, // TODO: ex. "Entregue em 24h"
    reviewId: null,
    thumbnail: "/assets/images/continue.webp",
    videoType: "youtube",
    videoId: "HJWMi4XrWH8",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 6,
    titulo: "3 dicas para freelancers",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 11,
    destaque: false,
    descricao: "Reel educativo com dicas dinâmicas para freelancers.",
    prazo: null, // TODO: ex. "Entregue em 24h"
    reviewId: null,
    thumbnail: "/assets/images/3-dicas-para-freelancers.webp",
    videoType: "youtube",
    videoId: "tsDVTz60cQU",
    tools: ["CapCut"],
  },
  {
    id: 7,
    titulo: "Auro RP",
    client: "Auro RP",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 6,
    destaque: false,
    descricao: "Divulgação de servidor roleplay de Hogwarts Legacy.",
    prazo: "Entregue em 3h",
    reviewId: null,
    thumbnail: "/assets/images/auro-rp.webp",
    videoType: "youtube",
    videoId: "PxbMJmC1YgM",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 8,
    titulo: "Banda Racional",
    client: "Banda Racional",
    categoria: "Anúncio",
    formato: "Vertical",
    ordem: 3,
    destaque: true,
    descricao: "Trailer cinematográfico da banda marcial Racional.",
    prazo: "Menos de 24h",
    reviewId: 4,
    thumbnail: "/assets/images/banda-racional.webp",
    videoType: "youtube",
    videoId: "IU0A0rzc7Qw",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 9,
    titulo: "Cabedal corrente strass",
    client: "Analu",
    categoria: "Anúncio",
    formato: "Vertical",
    ordem: 12,
    destaque: false,
    descricao: "Anúncio de produto para o Mercado Livre.",
    prazo: "Entregue em menos de 24h",
    reviewId: null,
    thumbnail: "/assets/images/analu-cabedal.webp",
    videoType: "youtube",
    videoId: "1QCLCcIjm1c",
    tools: ["CapCut"],
  },
  {
    id: 10,
    titulo: "Fio de malha",
    client: "Analu",
    categoria: "Anúncio",
    formato: "Vertical",
    ordem: 13,
    destaque: false,
    descricao: "Anúncio de produto para o Mercado Livre.",
    prazo: "Entregue em menos de 24h",
    reviewId: null,
    thumbnail: "/assets/images/analu-fio-de-malha.webp",
    videoType: "youtube",
    videoId: "kdljoERSFlM",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 11,
    titulo: "Encontrar as respostas",
    client: "Mães pelo Reino",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 14,
    destaque: false,
    descricao: "Reel com cards de apoio para mães.",
    prazo: "Entregue em menos de 24h",
    reviewId: 3,
    thumbnail: "/assets/images/maes-respostas.webp",
    videoType: "youtube",
    videoId: "o4uGyQuMuNI",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 12,
    titulo: "Um apoio para transformar",
    client: "Mães pelo Reino",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 15,
    destaque: false,
    descricao: "Reel com cards de apoio para mães.",
    prazo: "Entregue em menos de 24h",
    reviewId: 3,
    thumbnail: "/assets/images/maes-apoio.webp",
    videoType: "youtube",
    videoId: "QI6_1NuF7To",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 13,
    titulo: "Séreum Azul",
    client: "Séreum Azul",
    categoria: "Anúncio",
    formato: "Vertical",
    ordem: 4,
    destaque: true,
    descricao: "Anúncio com IA do Séreum Azul para rugas e acne.",
    prazo: "Entregue entre 3 e 4h",
    reviewId: 2,
    thumbnail: "/assets/images/sereum-azul.webp",
    videoType: "youtube",
    videoId: "jkdKOfrKsOY",
    tools: ["CapCut"],
  },
  {
    id: 14,
    titulo: "Vídeo IA para Instagram",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 5,
    destaque: true,
    descricao: "Reel com IA celebrando 50 mil seguidores no Instagram.",
    prazo: "Entregue entre 3 e 4h",
    reviewId: 1,
    thumbnail: "/assets/images/video-ia-instagram.webp",
    videoType: "youtube",
    videoId: "b9dGmY3VbkI",
    tools: ["CapCut", "Inteligência Artificial"],
  },
  {
    id: 15,
    titulo: "Taxa do Google",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 1,
    destaque: true,
    descricao:
      "Reel educativo sobre a nova taxa do Google para contas brasileiras e o que muda na prática.",
    prazo: "Entregue em menos de 24h",
    reviewId: 5,
    thumbnail: "/assets/images/taxa-google.webp",
    videoType: "youtube",
    videoId: "ECxmy1sl4oU",
    tools: ["CapCut", "Legendas"],
  },
  {
    id: 16,
    titulo: "Bloqueio de número WhatsApp",
    categoria: "Reels",
    formato: "Vertical",
    ordem: 2,
    destaque: false,
    descricao:
      "Reel com os principais motivos de bloqueio da Meta no WhatsApp e caminhos para resolver.",
    prazo: "Entregue em menos de 24h",
    reviewId: 5,
    thumbnail: "/assets/images/bloqueio-whatsapp.webp",
    videoType: "youtube",
    videoId: "2Fc7f2bFwlU",
    tools: ["CapCut", "Legendas"],
  },
];

/** Compat: orientation lowercase derivado do formato */
projects.forEach((project) => {
  project.orientation = String(project.formato || "Horizontal").toLowerCase();
  project.title = project.titulo;
  project.category = project.categoria;
  project.description = project.descricao;
  project.featured = Boolean(project.destaque);
  if (project.ordem == null) project.ordem = Number(project.id) || 0;
});
