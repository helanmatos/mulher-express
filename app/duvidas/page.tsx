import type { Metadata } from "next";
import { NEGOCIO } from "@/dados/negocio";
import { LinkWhats } from "@/componentes/topo";
export const metadata: Metadata = { title: "Dúvidas", description: "Horário, endereço, preços e como funciona o atendimento na Mulher Express.", alternates: { canonical: "/duvidas" } };

const DUVIDAS = [
  ["Preciso marcar horário?", "Não precisa, é só chegar. Se preferir combinar antes ou saber como está o movimento, chame no WhatsApp."],
  ["Qual é o horário?", `Segunda a sábado, das ${NEGOCIO.horario.abre}h às ${NEGOCIO.horario.fecha}h.`],
  ["Onde fica?", `${NEGOCIO.rua}, ${NEGOCIO.bairro}, CEP ${NEGOCIO.cep}.`],
  ["Por que o preço muda com o comprimento do cabelo?", "Escovas e penteados usam mais tempo e produto em fios longos e com mega hair. A tabela mostra os quatro valores antes de você vir."],
  ["O que quer dizer “adicional”?", "É um serviço somado a outro, como cílios na maquiagem ou francesinha na esmaltação."],
  ["O total do meu ritual é o valor final?", "É uma estimativa com a tabela 2026. A equipe confirma o valor antes de começar."],
  ["Posso fazer vários serviços na mesma visita?", "Pode. Essa é a ideia da casa: mais de uma profissional cuida de você ao mesmo tempo, sempre que os serviços permitem."],
  ["Vocês atendem crianças?", "Temos penteado (Bella Maria) e maquiagem (Jasmin) infantis."],
  ["Vocês vendem cartão-presente?", "Sim. Peça pelo WhatsApp."],
];

export default function Duvidas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: DUVIDAS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }).replace(/</g, "\\u003c") }} />
      <header className="cabeca"><div className="faixa"><h1>Dúvidas</h1></div></header>
      <section className="faixa bloco estreita">
        <dl className="duvidas">{DUVIDAS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        <h2 className="duvidas-mais">Ainda na dúvida?</h2>
        <p className="acoes">
          <LinkWhats className="botao" texto="Oi! Vim pelo site e queria ajuda para escolher meu visual." local="duvidas">Pedir ajuda para escolher</LinkWhats>
          <LinkWhats className="link" texto="Oi! Vim pelo site e quero dar um cartão-presente. Como funciona?" local="cartao-presente">Dar um cartão-presente</LinkWhats>
        </p>
        <p className="miudo">Os dois abrem o WhatsApp com a mensagem pronta.</p>
      </section>
    </>
  );
}
