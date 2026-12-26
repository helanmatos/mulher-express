import type { Metadata } from "next";
import { GRUPOS, doGrupo } from "@/dados/catalogo";
import { CartaoServico, LinhaServico } from "@/componentes/servico";
import { EscolherComprimento } from "@/componentes/ritual";

export const metadata: Metadata = {
  title: "Serviços e preços",
  description: "Tabela de preços 2026 da Mulher Express em Ipanema: escovas, penteados, maquiagem, tratamentos, unhas, cílios, sobrancelhas e massagens.",
  alternates: { canonical: "/servicos" },
};

export default function Servicos() {
  return (
    <>
      <header className="cabeca"><div className="faixa">
        <h1>Serviços e preços</h1>
        <p>Escolha o que quiser, veja a soma e confirme pelo WhatsApp o valor e a melhor hora para vir.</p>
      </div></header>
      <div className="filtros">
        <nav className="faixa atalhos" aria-label="Categorias">{GRUPOS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.nome}</a>)}</nav>
      </div>
      <div className="faixa">
        <div className="comprimento-caixa">
          <EscolherComprimento nome="comprimento-catalogo" />
          <p className="miudo">Muda o preço de escovas e penteados.</p>
        </div>
        {GRUPOS.map((g) => {
          const comFoto = doGrupo(g.id).filter((s) => s.foto), semFoto = doGrupo(g.id).filter((s) => !s.foto);
          return (
            <section key={g.id} id={g.id} className="grupo" aria-labelledby={`t-${g.id}`}>
              <h2 id={`t-${g.id}`}>{g.nome}</h2>
              {comFoto.length > 0 && <ul className="cartoes">{comFoto.map((s) => <CartaoServico key={s.id} s={s} />)}</ul>}
              {semFoto.length > 0 && <ul className="linhas">{semFoto.map((s) => <LinhaServico key={s.id} s={s} />)}</ul>}
            </section>
          );
        })}
        <p className="miudo fim">Valores da tabela 2026, sujeitos a confirmação da equipe no atendimento. Itens marcados como adicional são feitos junto com outro serviço.</p>
      </div>
    </>
  );
}
