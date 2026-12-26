"use client";
import Image from "next/image";
import { useState } from "react";
import { SERVICOS, precoDe, reais } from "@/dados/catalogo";
import CABECAS from "@/dados/cabecas.json";
import { useRitual, EscolherComprimento } from "./ritual";
import { Situacao } from "./topo";

// A primeira da lista abre a página.
const PRIMEIRA = "a-equilibrada";
const JEITOS = SERVICOS.filter((s) => s.adjetivo && s.foto).sort((a, b) => Number(b.id === PRIMEIRA) - Number(a.id === PRIMEIRA));
const INICIAL = 0;
// Sobe a foto quando sobra muito fundo acima da cabeça, para a palavra ficar sempre na mesma altura.
const medidas = (foto: string) => {
  const cabeca = CABECAS[foto as keyof typeof CABECAS];
  return { "--cabeca": cabeca, "--sobe": Math.min(0.052, Math.max(0, cabeca - 0.05)).toFixed(4) } as React.CSSProperties;
};
const TAMANHOS = "(max-width: 860px) 100vw, 42vw";

/** Abertura: cada jeito é uma capa. A palavra passa entre o fundo da foto e o recorte da modelo. */
export function Espelho() {
  const [atual, setAtual] = useState(INICIAL);
  const [vistos, setVistos] = useState<number[]>([INICIAL]);
  const { itens, comprimento, alternar } = useRitual();
  const s = JEITOS[atual];
  const naLista = itens.includes(s.id);
  // Deixa a foto pronta antes da troca (ao passar o mouse ou focar).
  const preparar = (i: number) => setVistos((v) => (v.includes(i) ? v : [...v, i]));
  const camada = (pasta: "fotos" | "recortes") => vistos.map((i) => (
    <Image key={JEITOS[i].id} src={`/${pasta}/${JEITOS[i].foto}.webp`} fill sizes={TAMANHOS} style={medidas(JEITOS[i].foto!)} data-atual={i === atual} aria-hidden={pasta === "recortes" || i !== atual}
      alt={pasta === "fotos" && i === atual ? `Modelo com ${JEITOS[i].nome}: ${JEITOS[i].desc}` : ""} preload={i === INICIAL} loading={i === INICIAL ? undefined : "eager"} />
  ));

  return (
    <section className="capa" aria-labelledby="hoje" style={{ ...medidas(s.foto!), "--letras": s.adjetivo!.length, "--acento": /[êâ]/.test(s.adjetivo!) ? 0.82 : 1 } as React.CSSProperties}>
      <div className="capa-foto">
        <div className="capa-camada">{camada("fotos")}</div>
        <h1 id="hoje"><span className="so-leitor">Hoje eu sou </span><span className="capa-palavra" key={s.id}>{s.adjetivo}</span></h1>
        <div className="capa-camada capa-frente">{camada("recortes")}</div>
      </div>
      <p className="capa-hoje" aria-hidden="true">Hoje eu sou</p>
      <div className="capa-dados">
        <p className="capa-desc" aria-live="polite">{s.desc}</p>
        <p className="preco">{reais(precoDe(s, comprimento))}</p>
        <EscolherComprimento nome="comprimento-espelho" titulo="Meu cabelo é" />
        <button className="botao" onClick={() => alternar(s.id)} aria-pressed={naLista}>{naLista ? "No meu ritual" : "Quero esse"}</button>
        <p className="capa-pe"><Situacao /><span>Sem hora marcada, em Ipanema</span></p>
      </div>
      <fieldset className="jeitos">
        <legend className="so-leitor">Escolha quem você é hoje</legend>
        {JEITOS.map((j, i) => (
          <label key={j.id} onPointerEnter={() => preparar(i)}>
            <input type="radio" name="jeito" checked={i === atual} onFocus={() => preparar(i)} onChange={() => { preparar(i); setAtual(i); }} />
            <span>{j.adjetivo}</span>
          </label>
        ))}
      </fieldset>
    </section>
  );
}
