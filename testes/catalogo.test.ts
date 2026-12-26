import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { SERVICOS, OCASIOES, GRUPOS, porId, reais } from "../dados/catalogo.ts";
import { mensagemRitual, totalDo, limparOrigem, linkWhatsApp, convite, comOrigem } from "../dados/mensagem.ts";
import { gerarFeed } from "../dados/feed.ts";
import { situacao } from "../dados/negocio.ts";

const sp = (s: string) => new Date(s + "-03:00");

test("ids únicos, preços válidos e fotos existentes", () => {
  assert.equal(new Set(SERVICOS.map((s) => s.id)).size, SERVICOS.length);
  for (const s of SERVICOS) {
    for (const p of typeof s.preco === "number" ? [s.preco] : Object.values(s.preco)) assert.ok(Number.isInteger(p) && p > 0, s.id);
    if (s.foto) assert.ok(existsSync(new URL(`../public/fotos/${s.foto}.webp`, import.meta.url)), s.foto);
    assert.ok(existsSync(new URL(`../public/catalogo/${s.id}.jpg`, import.meta.url)), s.id);
  }
  for (const g of GRUPOS) assert.ok(SERVICOS.some((s) => s.grupo === g.id), g.id);
  for (const o of OCASIOES) for (const i of o.itens) assert.ok(porId(i), i);
});

test("total muda com o comprimento só nos serviços que variam", () => {
  assert.equal(totalDo(["a-sensual", "a-executiva"], "curto"), 10990 + 15490);
  assert.equal(totalDo(["a-sensual", "a-executiva"], "longo"), 12990 + 15490);
  assert.equal(totalDo(["nao-existe"], "curto"), 0);
});

test("mensagem do ritual começa com o gatilho da Leona e traz itens, cabelo, total e origem", () => {
  const m = mensagemRitual(["a-sensual", "nao-existe"], "longo", "google");
  assert.equal(m, "Oi! Montei meu ritual no site:\n• A Sensual: R$ 129,90\nCabelo: longo\nTotal estimado: R$ 129,90\nQual é o melhor horário para eu ir?\n(origem: google)");
  assert.ok(!mensagemRitual(["maos"], "longo").includes("Cabelo"));
  assert.ok(linkWhatsApp(m).startsWith("https://wa.me/5521999776777?text=Oi!%20Montei"));
});

test("convite muda com o salão aberto ou fechado e leva o canal e a origem", () => {
  assert.match(convite(true).texto, /pelo site\. Dá para ir agora/);
  assert.match(convite(false, "Instagram").texto, /pelo Instagram e quero planejar/);
  assert.equal(comOrigem("Oi!", "meta"), "Oi!\n(origem: meta)");
  assert.equal(comOrigem("Oi!", ""), "Oi!");
});

test("origem vinda da URL é limpa", () => {
  assert.equal(limparOrigem("Google<script>\n"), "googlescript");
  assert.equal(limparOrigem(null), "");
});

test("horário no fuso do Rio", () => {
  assert.equal(situacao(sp("2026-12-26T10:00:00")).aberto, true); // sábado
  assert.equal(situacao(sp("2026-12-26T20:00:00")).texto, "Fechado, abre amanhã às 10h"); // domingo especial
  assert.equal(situacao(sp("2026-12-27T12:00:00")).texto, "Aberto agora, até 18h");
  assert.equal(situacao(sp("2026-12-31T18:00:00")).texto, "Fechado, abre sábado às 9h"); // fecha em 01/01
  assert.equal(situacao(sp("2027-01-09T20:00:00")).texto, "Fechado, abre segunda às 9h");
  assert.equal(situacao(sp("2027-01-10T12:00:00")).texto, "Fechado, abre amanhã às 9h"); // domingo comum
  assert.equal(situacao(sp("2026-12-28T08:59:00")).texto, "Abre hoje às 9h");
  assert.equal(situacao(sp("2026-12-28T19:59:00")).aberto, true);
});

test("feed tem uma linha por serviço e colunas completas", () => {
  const linhas = gerarFeed("https://x.com").trim().split("\n");
  assert.equal(linhas.length, SERVICOS.length + 1);
  for (const l of linhas) assert.equal(l.match(/("([^"]|"")*"|[^,]*)(,|$)/g)!.filter((x, i, a) => i < a.length - 1 || x).length, 10, l);
  assert.match(linhas[1], /109\.90 BRL/);
});

test("formata em reais", () => assert.equal(reais(123456), "R$ 1.234,56"));
