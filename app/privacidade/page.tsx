import type { Metadata } from "next";
import { NEGOCIO } from "@/dados/negocio";
export const metadata: Metadata = { title: "Privacidade", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <>
      <header className="cabeca"><div className="faixa"><h1>Privacidade</h1></div></header>
      <section className="faixa bloco estreita prosa">
        <h2>O que fica no seu aparelho</h2>
        <p>Os serviços que você escolhe e o comprimento do cabelo ficam salvos no seu navegador, para a lista não se perder. O site não recebe essa lista.</p>
        <h2>O que você envia</h2>
        <p>Os botões e formulários abrem o WhatsApp com uma mensagem pronta. Só recebemos os dados se você enviar. Usamos essas informações para atender você, e a conversa segue também as regras do WhatsApp.</p>
        <h2>Medição e anúncios</h2>
        <p>Quando a medição está ativa, pedimos sua permissão antes de carregar ferramentas do Google e da Meta. Se você não permitir, o site funciona igual. A mensagem do WhatsApp pode indicar por qual canal você chegou, como “google” ou “instagram”.</p>
        <h2>Seus direitos</h2>
        <p>Você pode pedir acesso, correção ou exclusão dos seus dados, como prevê a Lei Geral de Proteção de Dados, pelo e-mail <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a>.</p>
      </section>
    </>
  );
}
