import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BASE, NEGOCIO } from "@/dados/negocio";
import { ConviteWhats, Situacao } from "@/componentes/topo";

// Destino da bio do Instagram, no lugar do Linktree.
export const metadata: Metadata = { title: "Links", description: "WhatsApp, preços, endereço e redes da Mulher Express, em Ipanema.", alternates: { canonical: "/links" } };

const LINKS = [
  ["/servicos", "Serviços e preços", "Monte seu ritual e veja a soma"],
  ["/instituto", "Instituto Mulher Express", "Cursos, trabalho e microcrédito"],
  ["/franquia", "Seja franqueada", "Leve a marca para a sua cidade"],
  ["/trabalhe-conosco", "Trabalhe com a gente", "Conte o que você faz bem"],
] as const;

export default function Links() {
  return (
    <div className="links">
      <div className="links-foto"><Image src="/fotos/confiante.webp" alt="Modelo com ondas leves, o visual A Confiante" fill preload sizes="(max-width: 860px) 100vw, 50vw" /></div>
      <div className="links-lado">
        <img src={`${BASE}/marca/logo-vermelho.svg`} alt="Mulher Express" width="152" height="58" />
        <h1>Pronta para tudo em 90 minutos.</h1>
        <p className="miudo"><Situacao /></p>
        <ConviteWhats canal="Instagram" local="links" />
        <p className="miudo links-motivo">A equipe conta como está o movimento e a melhor hora para você vir.</p>
        <ul className="links-lista">
          <li><Link href={LINKS[0][0]}><strong>{LINKS[0][1]}</strong><span>{LINKS[0][2]}</span></Link></li>
          <li><a href={NEGOCIO.mapa} target="_blank" rel="noopener"><strong>Como chegar</strong><span>{NEGOCIO.rua}, Ipanema</span></a></li>
          {LINKS.slice(1).map(([h, t, d]) => <li key={h}><Link href={h}><strong>{t}</strong><span>{d}</span></Link></li>)}
        </ul>
        <p className="links-redes">
          <a href={NEGOCIO.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={NEGOCIO.tiktok} target="_blank" rel="noopener">TikTok</a>
          <a href={NEGOCIO.youtube} target="_blank" rel="noopener">YouTube</a>
          <a href={`mailto:${NEGOCIO.email}`}>E-mail</a>
        </p>
      </div>
    </div>
  );
}
