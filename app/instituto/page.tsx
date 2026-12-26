import type { Metadata } from "next";
import { NEGOCIO } from "@/dados/negocio";
import { LinkWhats } from "@/componentes/topo";
export const metadata: Metadata = { title: { absolute: "Instituto Mulher Express: cursos, trabalho e microcrédito" }, description: "Cursos, trabalho e microcrédito para mulheres que estão recomeçando.", alternates: { canonical: "/instituto" } };

export default function Instituto() {
  return (
    <>
      <header className="cabeca"><div className="faixa"><h1>Recomeçar também é um ofício.</h1><p>O Instituto Mulher Express apoia mulheres que viveram situações de violência a conquistar independência financeira.</p></div></header>
      <section className="faixa bloco">
        <ul className="frentes">
          <li><h2>Cursos</h2><p>Formação em beleza, para aprender uma profissão ou voltar a ela.</p></li>
          <li><h2>Trabalho</h2><p>Ponte com vagas no salão e na rede.</p></li>
          <li><h2>Microcrédito</h2><p>Apoio para quem quer começar o próprio negócio.</p></li>
        </ul>
        <p className="acoes">
          <LinkWhats className="botao" texto="Oi! Quero falar com o Instituto Mulher Express." local="instituto">Falar com o Instituto</LinkWhats>
          <a className="link" href={`mailto:${NEGOCIO.email}?subject=Instituto%20Mulher%20Express`}>Quero apoiar</a>
        </p>
      </section>
      <section className="ajuda"><div className="faixa">
        <h2>Precisa de ajuda agora?</h2>
        <p><a href="tel:180">Ligue 180</a>, a Central de Atendimento à Mulher. É gratuito e funciona 24 horas. Em emergência, <a href="tel:190">ligue 190</a>.</p>
      </div></section>
    </>
  );
}
