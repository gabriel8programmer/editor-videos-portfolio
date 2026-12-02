/**
 * Avaliações publicadas no portfólio.
 * Atualize este arquivo quando chegar uma nova avaliação.
 *
 * Campos:
 * - titulo: tipo/descrição do projeto
 * - destaque: trecho curto para evidência (extraído do texto original)
 * - texto: avaliação completa original (não corrigir)
 * - nota: 1–5
 * - data: ex. "Nov/2026"
 * - plataforma: ex. "99Freelas"
 * - projetoId: id em js/projects.js (opcional)
 * - projetoIds: vários ids quando a avaliação cobre mais de um vídeo (opcional)
 */

/** @type {Array<{
 *   id: number|string,
 *   titulo: string,
 *   destaque: string,
 *   texto: string,
 *   nota: number,
 *   data: string,
 *   plataforma: string,
 *   projetoId?: number|string|null,
 *   projetoIds?: Array<number|string>
 * }>} */
const reviews = [
  {
    id: 1,
    titulo: "Vídeo feito por IA para Instagram",
    destaque: "Foi rápido e atendeu todas as solicitações que fiz.",
    texto:
      "Pedi pra fazer um vídeo editado por IA. Profissional Foi rápido e atendeu todas as solicitações que fiz.",
    nota: 5,
    data: "Nov/2026",
    plataforma: "99Freelas",
    projetoId: 14,
  },
  {
    id: 2,
    titulo: "Edição ou criação de vídeos com IA a partir das imagens enviadas",
    destaque: "Trabalho IMPECÁVEL.",
    texto:
      "Entregou muito mais e MELHOR do que eu pedi. Trabalho IMPECÁVEL. Muito rápido e profissional. Super indico e com certeza realizarei outros trabalhos com o Gabriel.",
    nota: 5,
    data: "Nov/2026",
    plataforma: "99Freelas",
    projetoId: 13, // Séreum Azul
  },
  {
    id: 3,
    titulo: "Produção de 2 criativos em vídeo",
    destaque: "Finalizou meu trabalho com muita rapidez e atentou a cada detalhe que eu precisava.",
    texto:
      "Profissional altamente competente e comprometido. Finalizou meu trabalho com muita rapidez e atentou a cada detalhe que eu precisava. Parabéns!",
    nota: 5,
    data: "Nov/2026",
    plataforma: "99Freelas",
    projetoIds: [11, 12], // Mães pelo Reino (2 vídeos)
  },
  {
    id: 4,
    titulo: "Edição de vídeo promocional cinematográfico para banda marcial",
    destaque: "muito competente.",
    texto: "Parabéns ao Gariel, muito competente.",
    nota: 5,
    data: "Nov/2026",
    plataforma: "99Freelas",
    projetoId: 8,
  },
  {
    id: 5,
    titulo: "Edição de 2 reels (1,5 a 3 min cada)",
    destaque: "Trabalho excelente!",
    texto: "Trabalho excelente!",
    nota: 5,
    data: "Dez/2026",
    plataforma: "99Freelas",
    projetoIds: [15, 16], // Taxa do Google + Bloqueio WhatsApp
  },
];
