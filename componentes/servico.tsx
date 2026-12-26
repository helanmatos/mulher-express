"use client";
import Image from "next/image";
import Link from "next/link";
import { OCASIOES, porId, precoDe, reais, type Servico } from "@/dados/catalogo";
import { totalDo } from "@/dados/mensagem";
import { useRitual } from "./ritual";

export function BotaoRitual({ id, nome }: { id: string; nome: string }) {
  const { itens, alternar } = useRitual();
  const tem = itens.includes(id);
  return <button className="somar" aria-pressed={tem} aria-label={`${tem ? "Tirar" : "Adicionar"} ${nome}`} onClick={() => alternar(id)}>{tem ? "Adicionado" : "Adicionar"}</button>;
}

export function Preco({ s }: { s: Servico }) {
  const { comprimento } = useRitual();
  return <span className="valor">{s.adicional && "+ "}{reais(precoDe(s, comprimento))}</span>;
}

export function CartaoServico({ s }: { s: Servico }) {
  return (
    <li className="cartao">
      <Link href={`/servicos/${s.id}`} className="cartao-foto" tabIndex={-1} aria-hidden="true">
        <Image src={`/fotos/${s.foto}.webp`} alt="" fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 20vw" />
      </Link>
      <h3><Link href={`/servicos/${s.id}`}>{s.nome}</Link></h3>
      <p>{s.desc}</p>
      <div className="cartao-pe"><Preco s={s} /><BotaoRitual id={s.id} nome={s.nome} /></div>
    </li>
  );
}

export function LinhaServico({ s }: { s: Servico }) {
  return (
    <li className="linha">
      <div><h3><Link href={`/servicos/${s.id}`}>{s.nome}</Link>{s.adicional && <small> adicional</small>}</h3><p>{s.desc}{s.nota && <> <em>{s.nota}.</em></>}</p></div>
      <Preco s={s} />
      <BotaoRitual id={s.id} nome={s.nome} />
    </li>
  );
}

const FOTOS: Record<string, string> = { reuniao: "equilibrada", encontro: "make-4", festa: "poderosa", pausa: "make-3" };

export function Ocasioes() {
  const { comprimento, itens, adicionar } = useRitual();
  return (
    <ul className="ocasioes">
      {OCASIOES.map((o) => {
        const tudo = o.itens.every((i) => itens.includes(i));
        return (
          <li key={o.id}>
            <div className="ocasiao-foto"><Image src={`/fotos/${FOTOS[o.id]}.webp`} alt="" fill sizes="(max-width: 860px) 75vw, 25vw" /></div>
            <h3>{o.nome}</h3>
            <p>{o.itens.map((i) => porId(i)!.nome).join(" + ")}</p>
            <span className="valor">{reais(totalDo(o.itens, comprimento))}</span>
            <button className="somar" disabled={tudo} onClick={() => adicionar(o.itens)} aria-label={`Adicionar ritual para ${o.nome.toLowerCase()}`}>{tudo ? "Adicionado" : "Adicionar"}</button>
          </li>
        );
      })}
    </ul>
  );
}
