import type { Metadata, Viewport } from "next";
import { Ysabeau, Hanken_Grotesk } from "next/font/google";
import "./estilo.css";
import { SITE_URL } from "@/dados/negocio";
import { RitualProvider } from "@/componentes/ritual";
import { Topo } from "@/componentes/topo";
import { Rodape } from "@/componentes/rodape";
import { Medicao } from "@/componentes/medicao";

const ysabeau = Ysabeau({ subsets: ["latin"], weight: "variable", variable: "--ysabeau" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--hanken" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Mulher Express: salão de beleza express em Ipanema", template: "%s | Mulher Express" },
  description: "Escova, penteado, maquiagem, unhas e tratamentos em Ipanema, sem hora marcada. Veja os preços, monte seu ritual e fale pelo WhatsApp.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Mulher Express", images: ["/og.jpg"] },
  // Endereço provisório: fora das buscas, para não competir com o domínio oficial.
  ...(process.env.NEXT_PUBLIC_PROVISORIO && { robots: { index: false, follow: true } }),
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f4f3f2" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${ysabeau.variable} ${hanken.variable}`}>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <RitualProvider>
          <Topo />
          <main id="conteudo" tabIndex={-1}>{children}</main>
          <Rodape />
        </RitualProvider>
        <Medicao id={process.env.NEXT_PUBLIC_GTM_ID} />
      </body>
    </html>
  );
}
