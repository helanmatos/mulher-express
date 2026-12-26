import type { Metadata } from "next";
import { NEGOCIO } from "@/dados/negocio";
import { FormularioWhats } from "@/componentes/formulario";
export const metadata: Metadata = { title: "Franquia", description: "Leve a Mulher Express para a sua cidade. Fale com o time de expansão.", alternates: { canonical: "/franquia" } };

export default function Franquia() {
  return (
    <>
      <header className="cabeca"><div className="faixa"><h1>Leve a Mulher Express para a sua cidade.</h1><p>Um salão express com serviço, marca e propósito no mesmo endereço.</p></div></header>
      <section className="faixa bloco duas">
        <div>
          <h2>O que você leva</h2>
          <ul className="lista">
            <li>Um cardápio com nome próprio: a cliente pede A Poderosa, não “um coque”.</li>
            <li>Atendimento simultâneo, com várias profissionais na mesma visita.</li>
            <li>Uma casa que se reconhece pela porta: vermelho, arcos e beijos.</li>
            <li>Uma causa real, com o Instituto Mulher Express.</li>
          </ul>
          <p>Investimento, taxas e prazos são apresentados pelo time de expansão, junto com a Circular de Oferta de Franquia.</p>
          <p className="miudo">WhatsApp de franquias: {NEGOCIO.whatsappFranquiaVisivel}</p>
        </div>
        <FormularioWhats abertura="Oi! Tenho interesse na franquia Mulher Express." numero={NEGOCIO.whatsappFranquia} botao="Falar com a expansão" evento="franquia_contato" campos={[
          { nome: "nome", rotulo: "Nome", completar: "name" },
          { nome: "cidade", rotulo: "Cidade e estado", completar: "address-level2" },
          { nome: "prazo", rotulo: "Quando pretende abrir", opcoes: ["Em até 6 meses", "De 6 a 12 meses", "Ainda estou pesquisando"] },
          { nome: "sobre", rotulo: "Conte um pouco sobre você", longo: true, opcional: true },
        ]} />
      </section>
    </>
  );
}
