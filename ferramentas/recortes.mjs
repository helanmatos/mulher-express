// Limpa a borda dos recortes (feitos com recorte.swift) e mede onde começa a cabeça.
// Uso: swift ferramentas/recorte.swift <pasta> public/fotos/*.webp && node ferramentas/recortes.mjs <pasta>
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";
const pasta = process.argv[2];
const nomes = ["apaixonada", "autentica", "comportada", "confiante", "corajosa", "criativa", "deslumbrante", "dominante", "equilibrada", "influente", "ousada", "poderosa", "requintada", "romantica", "sensual"];
const destino = new URL("../public/recortes/", import.meta.url).pathname;
mkdirSync(destino, { recursive: true });
const topos = {};
for (const n of nomes) {
  const { data: a, info } = await sharp(`${pasta}/${n}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data: o } = await sharp(new URL(`../public/fotos/${n}.webp`, import.meta.url).pathname).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const alfa = await sharp(a, { raw: { width: w, height: h, channels: 4 } }).extractChannel(3).raw().toBuffer();
  const perto = await sharp(alfa, { raw: { width: w, height: h, channels: 1 } }).blur(9).extractChannel(0).raw().toBuffer();
  const sai = Buffer.alloc(w * h * 4);
  let topo = -1;
  for (let y = 0; y < h; y++) {
    let cheios = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const [r, g, b] = [o[i * 3], o[i * 3 + 1], o[i * 3 + 2]];
      let v = alfa[i];
      // perto da borda, o que ainda tem a cor do fundo do estúdio fica transparente
      if (perto[i] < 250) v = Math.min(v, Math.max(0, Math.min(1, (196 - Math.min(r, g, b)) / 70)) * 255);
      sai.set([r, g, b, v], i * 4);
      if (v > 200) cheios++;
    }
    if (topo < 0 && cheios > w * 0.03) topo = y;
  }
  topos[n] = Number((topo / h).toFixed(4));
  await sharp(sai, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 80, alphaQuality: 85 }).toFile(`${destino}${n}.webp`);
}
writeFileSync(new URL("../dados/cabecas.json", import.meta.url), JSON.stringify(topos, null, 2) + "\n");
console.log(topos);
