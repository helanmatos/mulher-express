import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPRIMENTOS, GRUPOS, SERVICOS, doGrupo, porId, reais } from "@/dados/catalogo";
import { BotaoRitual, CartaoServico, LinhaServico } from "@/componentes/servico";
import { LinkWhats, Situacao } from "@/componentes/topo";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICOS.map((s) => ({ id: s.id }));

/** Serviços em que a dúvida mais comum é se combina com o cabelo dela. */
const DE_CABELO: string[] = ["escovas", "penteados", "tratamentos", "cortes"];

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = porId((await params).id);
  if (!s) return {};
  return { title: `${s.nome} em Ipanema`, description: `${s.desc} Veja o preço e chame no WhatsApp.`, alternates: { canonical: `/servicos/${s.id}` }, openGraph: { images: [`/catalogo/${s.id}.jpg`] } };
}

export default async function PaginaServico({ params }: Props) {
  const s = porId((await params).id);
  if (!s) notFound();
  const grupo = GRUPOS.find((g) => g.id === s.grupo)!;
  const outros = doGrupo(s.grupo).filter((o) => o.id !== s.id && !!o.foto === !!s.foto).slice(0, 4);
  return (
    <article className="faixa detalhe-pagina">
      <p className="trilha"><Link href="/servicos">Serviços</Link> / <Link href={`/servicos#${grupo.id}`}>{grupo.nome}</Link></p>
      <div className="detalhe">
        {s.foto && <div className="detalhe-arco"><Image src={`/fotos/${s.foto}.webp`} alt={`${s.nome}: ${s.desc}`} fill preload sizes="(max-width: 860px) 80vw, 40vw" /></div>}
        <div>
          <h1>{s.nome}</h1>
          <p className="detalhe-desc">{s.desc}</p>
          {typeof s.preco === "number"
            ? <p className="preco">{s.adicional && "+ "}{reais(s.preco)}{s.adicional && <small> adicional, feito junto com outro serviço</small>}</p>
            : <table className="tabela"><caption className="so-leitor">Preço por comprimento do cabelo</caption><tbody>
                {COMPRIMENTOS.map((c) => <tr key={c.id}><th scope="row">{c.nome}</th><td>{reais((s.preco as Record<string, number>)[c.id])}</td></tr>)}
              </tbody></table>}
          {s.nota && <p className="miudo">{s.nota}.</p>}
          <BotaoRitual id={s.id} nome={s.nome} />
          <p className="detalhe-duvida"><LinkWhats className="link" local="servico" texto={`Oi! Vi ${s.nome} no site. ${DE_CABELO.includes(s.grupo) ? "Combina com o meu cabelo?" : "Queria entender melhor como é."}`}>{DE_CABELO.includes(s.grupo) ? "Perguntar se combina com meu cabelo" : "Perguntar como é feito"}</LinkWhats></p>
          <p><Situacao /></p>
        </div>
      </div>
      {outros.length > 0 && <section className="grupo"><h2>Também em {grupo.nome.toLowerCase()}</h2>
        {s.foto ? <ul className="cartoes">{outros.map((o) => <CartaoServico key={o.id} s={o} />)}</ul> : <ul className="linhas">{outros.map((o) => <LinhaServico key={o.id} s={o} />)}</ul>}
      </section>}
    </article>
  );
}
