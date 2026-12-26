import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
export const metadata: Metadata = { title: "O salão", description: "A história da Mulher Express e de Michele Pin, em Ipanema, com equipe só de mulheres.", alternates: { canonical: "/sobre" } };

export default function Sobre() {
  return (
    <>
      <header className="cabeca"><div className="faixa"><h1>Chegue como estiver. Saia como quiser.</h1></div></header>
      <section className="faixa bloco sobre">
        <div className="casa-arco"><Image src="/fotos/michele-arco.webp" alt="Michele Pin diante do arco vermelho do salão" fill preload sizes="(max-width: 860px) 80vw, 36vw" /></div>
        <div>
          <h2>Michele Pin</h2>
          <p>Filha de cabeleireira e formada pelo Senac em 2000, Michele construiu a carreira entre pentes e bobs. É autora do livro Desafio do Amor-Próprio e madrinha da Delegacia da Mulher no Rio.</p>
          <p>Em fevereiro de 2025 ela abriu a Mulher Express em Ipanema com uma ideia simples: juntar todos os cuidados num só lugar, com várias profissionais trabalhando ao mesmo tempo para a cliente.</p>
        </div>
      </section>
      <section className="equipe"><Image src="/fotos/equipe.webp" alt="Equipe da Mulher Express com as mãos unidas" fill sizes="100vw" /></section>
      <section className="faixa bloco agora">
        <div>
          <h2>O vermelho é de propósito.</h2>
          <p>Espelhos em arco, parede de beijos e batom vermelho. Cada canto foi pensado para você entrar num ritmo e sair em outro.</p>
          <p className="acoes"><Link className="botao" href="/servicos">Ver serviços e preços</Link></p>
        </div>
        <div className="agora-foto alta"><Image src="/fotos/fachada.webp" alt="Fachada vermelha da Mulher Express em Ipanema" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
      </section>
      <section className="faixa bloco"><h2>Na imprensa</h2><p>Forbes, Veja Rio, Ela (O Globo) e Glamurama já contaram essa história.</p></section>
    </>
  );
}
