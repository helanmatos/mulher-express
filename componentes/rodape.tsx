import Link from "next/link";
import { BASE, NEGOCIO } from "@/dados/negocio";
import { LinkWhats } from "./topo";

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="faixa rodape-grade">
        <img src={`${BASE}/marca/logo-areia.svg`} alt="Mulher Express" width="210" height="80" loading="lazy" />
        <address>
          {NEGOCIO.rua}<br />{NEGOCIO.bairro}<br />CEP {NEGOCIO.cep}<br />
          <a href={NEGOCIO.mapa} target="_blank" rel="noopener">Como chegar</a>
        </address>
        <div>
          Segunda a sábado, {NEGOCIO.horario.abre}h às {NEGOCIO.horario.fecha}h<br />
          <LinkWhats texto="Oi! Vim pelo site e queria uma ajuda para escolher." local="rodape">{NEGOCIO.whatsappVisivel}</LinkWhats><br />
          <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a><br />
          <a href={NEGOCIO.instagram} target="_blank" rel="noopener">@mulherexpressclub</a>
        </div>
        <nav aria-label="Rodapé">
          <Link href="/servicos">Serviços e preços</Link>
          <Link href="/duvidas">Dúvidas</Link>
          <Link href="/franquia">Franquia</Link>
          <Link href="/trabalhe-conosco">Trabalhe conosco</Link>
          <Link href="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
