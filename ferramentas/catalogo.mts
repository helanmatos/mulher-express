// Gera a imagem quadrada (JPG 1080) de cada serviço para o catálogo do WhatsApp.
// Com foto: recorte da foto. Sem foto: cartela tipográfica com a marca.
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { SERVICOS, GRUPOS } from "../dados/catalogo.ts";
import { gerarFeed } from "../dados/feed.ts";

const pub = new URL("../public/", import.meta.url).pathname;
mkdirSync(pub + "catalogo", { recursive: true });
const logo = await sharp(readFileSync(pub + "marca/logo-vermelho.svg"), { density: 200 }).resize({ width: 300 }).png().toBuffer();
const esc = (t: string) => t.replace(/&/g, "&amp;");
const quebrar = (t: string, max: number) => t.split(" ").reduce<string[]>((l, p) => {
  if (l.length && (l[l.length - 1] + " " + p).length <= max) l[l.length - 1] += " " + p; else l.push(p);
  return l;
}, []);

await Promise.all(SERVICOS.map(async (s) => {
  const saida = `${pub}catalogo/${s.id}.jpg`;
  if (s.foto) return sharp(`${pub}fotos/${s.foto}.webp`).resize(1080, 1080, { fit: "cover", position: s.grupo === "make" ? "center" : "top" }).jpeg({ quality: 84 }).toFile(saida);
  const cor = (t: string, c: string) => `<span foreground="${c}">${esc(t)}</span>`;
  const linhas = quebrar(s.nome, 13);
  const tam = Math.min(150, Math.floor(1500 / Math.max(...linhas.map((l) => l.length))));
  const texto = (t: string, font: string, arquivo: string, largura: number) =>
    sharp({ text: { text: t, font, fontfile: arquivo, rgba: true, dpi: 72, align: "left", width: largura } }).png().toBuffer({ resolveWithObject: true });
  const nome = await texto(cor(linhas.join("\n"), "#B3060B"), `Optima ${tam}`, "/System/Library/Fonts/Optima.ttc", 880);
  const grupo = await texto(cor(GRUPOS.find((g) => g.id === s.grupo)!.nome, "#2A1412"), "Helvetica Neue 34", "/System/Library/Fonts/HelveticaNeue.ttc", 880);
  await sharp({ create: { width: 1080, height: 1080, channels: 3, background: "#e2e1e1" } }).composite([
    { input: grupo.data, left: 96, top: 100 },
    { input: nome.data, left: 90, top: 975 - nome.info.height },
    { input: logo, left: 690, top: 88 },
  ]).jpeg({ quality: 88 }).toFile(saida);
}));
mkdirSync(new URL("../../leona/", import.meta.url), { recursive: true });
writeFileSync(new URL("../../leona/catalogo-whatsapp.csv", import.meta.url), "\ufeff" + gerarFeed());
console.log(SERVICOS.length, "serviços exportados");
