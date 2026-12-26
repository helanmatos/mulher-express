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
};

/** Diz se o salão está aberto, sempre no fuso do Rio. */
export function situacao(agora: Date): { aberto: boolean; texto: string } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", hourCycle: "h23",
  }).formatToParts(agora);
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(partes.find((p) => p.type === "weekday")!.value);
  const hora = Number(partes.find((p) => p.type === "hour")!.value);
  const { abre, fecha, dias } = NEGOCIO.horario;
  const abreHoje = dias.includes(dia);
  if (abreHoje && hora >= abre && hora < fecha) return { aberto: true, texto: `Aberto agora, até ${fecha}h` };
  if (abreHoje && hora < abre) return { aberto: false, texto: `Abre hoje às ${abre}h` };
  const amanhaAbre = dias.includes((dia + 1) % 7);
  return { aberto: false, texto: amanhaAbre ? `Fechado, abre amanhã às ${abre}h` : `Fechado, abre segunda às ${abre}h` };
}
