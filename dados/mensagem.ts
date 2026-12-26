import { COMPRIMENTOS, porId, precoDe, reais, variaPorComprimento, type Comprimento } from "./catalogo.ts";
import { NEGOCIO } from "./negocio.ts";

export const linkWhatsApp = (texto: string, numero = NEGOCIO.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

/** Anota no fim da mensagem de qual anúncio ou canal a cliente veio. */
export const comOrigem = (texto: string, origem?: string) => (origem ? `${texto}\n(origem: ${origem})` : texto);

/** Convite principal: com o salão aberto, pergunta se dá para ir; fechado, ajuda a planejar. */
export const convite = (aberto: boolean, canal = "site") => aberto
  ? { rotulo: "Dá para ir agora?", texto: `Oi! Vim pelo ${canal}. Dá para ir agora ou está cheio?` }
  : { rotulo: "Planejar visita", texto: `Oi! Vim pelo ${canal} e quero planejar minha visita. Qual é o melhor horário para ir?` };

/** Soma os itens escolhidos, ignorando ids que não existem mais. */
export const totalDo = (ids: string[], c: Comprimento) =>
  ids.reduce((t, id) => { const s = porId(id); return t + (s ? precoDe(s, c) : 0); }, 0);

/**
 * Mensagem que chega ao WhatsApp. A primeira linha é o gatilho do fluxo na Leona:
 * se mudar aqui, mude também em leona/fluxo.
 */
export function mensagemRitual(ids: string[], c: Comprimento, origem?: string) {
  const itens = ids.map(porId).filter((s) => s !== undefined);
  const usaComprimento = itens.some(variaPorComprimento);
  const linhas = ["Oi! Montei meu ritual no site:"];
  for (const s of itens) linhas.push(`• ${s.nome}: ${reais(precoDe(s, c))}${s.adicional ? " (adicional)" : ""}`);
  if (usaComprimento) linhas.push(`Cabelo: ${COMPRIMENTOS.find((x) => x.id === c)!.nome.toLowerCase()}`);
  linhas.push(`Total estimado: ${reais(totalDo(ids, c))}`);
  linhas.push("Qual é o melhor horário para eu ir?");
  return comOrigem(linhas.join("\n"), origem);
}

/** Só letras, números e hífen: o valor vem da URL e vai parar numa mensagem. */
export const limparOrigem = (v: string | null) => (v ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
