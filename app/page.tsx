import Image from "next/image";
import Link from "next/link";
import { GRUPOS, desde, reais } from "@/dados/catalogo";
import { NEGOCIO, SITE_URL } from "@/dados/negocio";
import { Espelho } from "@/componentes/espelho";
import { Ocasioes } from "@/componentes/servico";
import { Situacao, LinkWhats } from "@/componentes/topo";

const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org", "@type": "BeautySalon", "@id": `${SITE_URL}/#salao`,
  name: NEGOCIO.nome, url: SITE_URL, telephone: "+" + NEGOCIO.whatsapp, email: NEGOCIO.email,
  image: `${SITE_URL}/og.jpg`, priceRange: "R$ 19,90 a R$ 314,90", sameAs: [NEGOCIO.instagram],
  address: { "@type": "PostalAddress", streetAddress: NEGOCIO.rua, addressLocality: "Rio de Janeiro", addressRegion: "RJ", postalCode: NEGOCIO.cep, addressCountry: "BR" },
  geo: { "@type": "GeoCoordinates", latitude: NEGOCIO.lat, longitude: NEGOCIO.lng },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: NEGOCIO.horario.dias.map((d) => dias[d]), opens: "09:00", closes: "20:00" }],
};

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Espelho />

      <section className="promessa">
        <div className="faixa promessa-texto">
          <h2>Pronta para tudo em 90 minutos.</h2>
          <div>
            <p>Enquanto uma profissional faz sua escova, outra cuida das unhas e outra da maquiagem. Tudo na mesma visita, sem hora marcada.</p>
            <p className="nota">
              <strong>{NEGOCIO.google.nota}</strong>
              <span>no Google, em {NEGOCIO.google.avaliacoes} avaliações.<br /><a href={NEGOCIO.mapa} target="_blank" rel="noopener">Ler no Google</a></span>
            </p>
          </div>
        </div>
        <div className="promessa-foto"><Image src="/fotos/lavatorios.webp" alt="Lavatórios vermelhos do salão" fill sizes="100vw" /></div>
      </section>

      <section className="faixa bloco" aria-labelledby="ocasiao">
        <h2 id="ocasiao">Você está indo para…</h2>
        <Ocasioes />
      </section>

      <section className="cardapio">
        <div className="faixa">
          <div className="cardapio-lado">
            <h2>Serviços e preços</h2>
            <p>Os valores estão todos à vista. Escolha, veja a soma e confirme pelo WhatsApp o valor e a melhor hora para vir.</p>
            <Link className="botao" href="/servicos">Ver a tabela completa</Link>
          </div>
          <ul>
            {GRUPOS.map((g) => (
              <li key={g.id}>
                <Link href={`/servicos#${g.id}`}>
                  <span className="cardapio-nome">{g.nome}</span>
                  <span className="cardapio-resumo">{g.resumo}</span>
                  <span className="valor">desde {reais(desde(g.id))}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="casa">
        <div className="casa-foto"><Image src="/fotos/michele-porta.webp" alt="Michele Pin, fundadora, na porta do salão" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
        <div className="casa-texto">
          <h2>Uma casa feita por mulheres, para mulheres.</h2>
          <p>Michele Pin abriu a Mulher Express em Ipanema em fevereiro de 2025, com uma equipe só de mulheres. Pelo Instituto Mulher Express, o salão também abre caminho para quem está recomeçando, com cursos e trabalho.</p>
          <p className="acoes"><Link className="botao botao-claro" href="/sobre">Conhecer o salão</Link><Link className="link" href="/instituto">Ver o Instituto</Link></p>
          <p className="imprensa">Forbes, Veja Rio, Ela (O Globo) e Glamurama já contaram essa história.</p>
        </div>
      </section>

      <section className="faixa bloco chegar">
        <div>
          <h2>É só chegar.</h2>
          <p className="endereco">{NEGOCIO.rua}<br />{NEGOCIO.bairro}</p>
          <p><Situacao /></p>
          <p className="acoes">
            <a className="botao" href={NEGOCIO.mapa} target="_blank" rel="noopener">Como chegar</a>
            <LinkWhats className="link" texto="Oi! Vim pelo site. Como está o movimento agora?" local="chegar">Saber o movimento antes de sair</LinkWhats>
          </p>
        </div>
        <div className="chegar-foto"><Image src="/fotos/fachada.webp" alt="Fachada da Mulher Express em Ipanema" fill sizes="(max-width: 860px) 100vw, 45vw" /></div>
      </section>
    </>
  );
}
