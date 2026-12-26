// Gera as fotos otimizadas do site a partir dos originais em marca/fotos-site.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
const origem = new URL("../../marca/fotos-site/", import.meta.url).pathname;
const destino = new URL("../public/fotos/", import.meta.url).pathname;
mkdirSync(destino, { recursive: true });
const arquivos = readdirSync(origem).filter((f) => /\.(jpg|png)$/.test(f)).sort();
// posição na lista ordenada (começa em 1) → nome de saída e largura
const mapa = {
  equilibrada: [13, 900], sensual: [7, 900], ousada: [29, 900], confiante: [23, 900],
  "michele-pin": [38, 900], romantica: [40, 900], requintada: [25, 900], poderosa: [4, 900],
  apaixonada: [61, 900], corajosa: [9, 900], dominante: [58, 900], autentica: [36, 900],
  "make-1": [34, 900], "make-2": [42, 900], "make-3": [59, 900], "make-4": [52, 900],
  "michele-porta": [19, 1200], "michele-arco": [48, 1200], fachada: [46, 1100],
  lavatorios: [55, 1600], beijos: [6, 1400], equipe: [3, 1600],
};
// Fotos que só existem na página do cardápio: posição na lista, onde a foto começa (x) e a caixa da legenda impressa.
const paginas = {
  comportada: [2, 0, [1620, 295, 510, 300]],
  deslumbrante: [21, 212, [1795, 305, 540, 245]],
  criativa: [32, 212, [1810, 275, 530, 300]],
  influente: [33, 212, [1755, 285, 580, 235]],
};
/** Troca a legenda pelo cinza do fundo, interpolando as cores das duas laterais da caixa. */
async function semLegenda(arquivo, [cx, cy, cw, ch]) {
  const { data, info } = await sharp(arquivo).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const media = (x, y, c) => { let s = 0, n = 0; for (let j = -12; j <= 12; j++) for (let i = -5; i <= 5; i++) { s += data[((y + j) * info.width + x + i) * 3 + c]; n++; } return s / n; };
  const linhas = [];
  for (let y = cy; y < cy + ch; y++) linhas.push([0, 1, 2].map((c) => [media(cx - 6, y, c), media(cx + cw + 6, y, c)]));
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const ruido = Math.random() * 3 - 1.5;
    for (let c = 0; c < 3; c++) { const [e, d] = linhas[y][c]; data[((cy + y) * info.width + cx + x) * 3 + c] = Math.round(e + (d - e) * (x / cw) + ruido); }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } });
}
await Promise.all([
  ...Object.entries(mapa).map(([n, [i, w]]) =>
    sharp(origem + arquivos[i - 1]).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${destino}${n}.webp`)),
  ...Object.entries(paginas).map(async ([n, [i, x, caixa]]) =>
    (await semLegenda(origem + arquivos[i - 1], caixa)).extract({ left: x, top: 118, width: 2180, height: 3270 }).resize({ width: 900 }).webp({ quality: 78 }).toFile(`${destino}${n}.webp`)),
]);
