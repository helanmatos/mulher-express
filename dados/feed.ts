import { COMPRIMENTOS, GRUPOS, SERVICOS, menorPreco, reais, type Servico } from "./catalogo.ts";
import { SITE_URL } from "./negocio.ts";

const campo = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

export function descricaoCompleta(s: Servico) {
  const partes = [s.desc];
  if (typeof s.preco !== "number") {
    const p = s.preco;
    partes.push(COMPRIMENTOS.map((c) => `${c.nome}: ${reais(p[c.id])}`).join(" | ") + ".");
  }
  if (s.adicional) partes.push("Valor adicional, feito junto com outro serviço.");
  if (s.nota) partes.push(s.nota + ".");
  return partes.join(" ");
}

/** CSV no formato do Gerenciador de Comércio da Meta, usado pelo catálogo do WhatsApp. */
export function gerarFeed(base = SITE_URL) {
  const cab = ["id", "title", "description", "availability", "condition", "price", "link", "image_link", "brand", "product_type"];
  const linhas = SERVICOS.map((s) => [
    s.id,
    typeof s.preco === "number" ? s.nome : `${s.nome} (a partir de)`,
    descricaoCompleta(s),
    "in stock",
    "new",
    `${(menorPreco(s) / 100).toFixed(2)} BRL`,
    `${base}/servicos/${s.id}?utm_source=whatsapp&utm_medium=catalogo`,
    `${base}/catalogo/${s.id}.jpg`,
    "Mulher Express",
    GRUPOS.find((g) => g.id === s.grupo)!.nome,
  ].map(campo).join(","));
  return [cab.join(","), ...linhas].join("\n") + "\n";
}
