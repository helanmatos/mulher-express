import type { Metadata } from "next";
import { FormularioWhats } from "@/componentes/formulario";
export const metadata: Metadata = { title: "Trabalhe conosco", description: "Faça parte da equipe da Mulher Express, em Ipanema.", alternates: { canonical: "/trabalhe-conosco" } };

export default function Trabalhe() {
  return (
    <>
      <header className="cabeca"><div className="faixa"><h1>Trabalhe com a gente</h1><p>Conte o que você faz bem. A equipe responde pelo WhatsApp.</p></div></header>
      <section className="faixa bloco estreita">
        <FormularioWhats abertura="Oi! Quero trabalhar na Mulher Express." botao="Enviar pelo WhatsApp" evento="vaga_contato" campos={[
          { nome: "nome", rotulo: "Nome", completar: "name" },
          { nome: "area", rotulo: "Área", opcoes: ["Cabelo", "Maquiagem", "Unhas", "Sobrancelhas e cílios", "Massagem", "Recepção", "Outra"] },
          { nome: "experiencia", rotulo: "Sua experiência", longo: true },
          { nome: "portfolio", rotulo: "Instagram ou portfólio", opcional: true },
        ]} />
      </section>
    </>
  );
}
