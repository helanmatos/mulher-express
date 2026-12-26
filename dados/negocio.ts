// Dados públicos do salão, num lugar só.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mulherexpress.club").replace(/\/$/, "");

/** Pasta em que o site mora (vazia no domínio próprio, /mulher-express no GitHub Pages). */
export const BASE = process.env.NEXT_PUBLIC_BASE ?? "";

export const NEGOCIO = {
  nome: "Mulher Express",
  whatsapp: "5521999776777",
  whatsappVisivel: "(21) 99977-6777",
  whatsappFranquia: "5521999707733",
  whatsappFranquiaVisivel: "(21) 99970-7733",
  email: "contato@mulherexpress.club",
  rua: "Rua Prudente de Morais, 1500, loja B",
  bairro: "Ipanema, Rio de Janeiro",
  cep: "22420-042",
  lat: -22.9847701,
  lng: -43.2116564,
  mapa: "https://www.google.com/maps/search/?api=1&query=Mulher+Express+Rua+Prudente+de+Morais+1500+Ipanema",
  instagram: "https://www.instagram.com/mulherexpressclub/",
  tiktok: "https://www.tiktok.com/@mulherexpressclub",
  youtube: "https://www.youtube.com/@mulherexpress",
  // Google, consultado em 26/12/2026. Atualize junto com a data.
  google: { nota: "4,9", avaliacoes: 242, data: "dezembro de 2026" },
  // 0 = domingo. Horário publicado no site atual.
  horario: { abre: 9, fecha: 20, dias: [1, 2, 3, 4, 5, 6] },
  // Dias fora do padrão, anunciados pelo salão em dezembro de 2026. null = fechado.
  especiais: {
    "2026-12-27": [10, 18],
    "2026-12-31": [9, 18],
    "2027-01-01": null,
  } as Record<string, [number, number] | null>,
};

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

/** Horário de um dia (AAAA-MM-DD), já com as exceções. */
function horarioDo(data: string): [number, number] | null {
  if (data in NEGOCIO.especiais) return NEGOCIO.especiais[data];
  const { abre, fecha, dias } = NEGOCIO.horario;
  return dias.includes(new Date(`${data}T12:00:00Z`).getUTCDay()) ? [abre, fecha] : null;
}

/** Diz se o salão está aberto, sempre no fuso do Rio. */
export function situacao(agora: Date): { aberto: boolean; texto: string } {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(agora).map((x) => [x.type, x.value]));
  const dia = (n: number) => new Date(Date.UTC(+p.year, +p.month - 1, +p.day + n)).toISOString().slice(0, 10);
  const hora = Number(p.hour);
  const hoje = horarioDo(dia(0));
  if (hoje && hora >= hoje[0] && hora < hoje[1]) return { aberto: true, texto: `Aberto agora, até ${hoje[1]}h` };
  if (hoje && hora < hoje[0]) return { aberto: false, texto: `Abre hoje às ${hoje[0]}h` };
  for (let n = 1; n < 8; n++) {
    const h = horarioDo(dia(n));
    if (h) return { aberto: false, texto: `Fechado, abre ${n === 1 ? "amanhã" : DIAS[new Date(`${dia(n)}T12:00:00Z`).getUTCDay()]} às ${h[0]}h` };
  }
  return { aberto: false, texto: "Fechado" };
}
