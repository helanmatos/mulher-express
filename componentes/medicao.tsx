"use client";
import { BASE } from "@/dados/negocio";
import { useEffect, useState } from "react";
import Script from "next/script";

type Janela = Window & { dataLayer?: Record<string, unknown>[] };

/** Registra um evento para Google Ads e Meta, via Tag Manager. Sem consentimento, nada sai do navegador. */
export function medir(evento: string, dados: Record<string, unknown> = {}) {
  const w = window as Janela;
  (w.dataLayer ??= []).push({ event: evento, ...dados });
}

const CHAVE = "me-medicao";

/** Só aparece quando o Tag Manager está configurado; carrega a tag depois do aceite. */
export function Medicao({ id }: { id?: string }) {
  const [escolha, setEscolha] = useState<string | null>("espera");
  useEffect(() => { try { setEscolha(localStorage.getItem(CHAVE)); } catch { setEscolha("nao"); } }, []);
  if (!id || !/^GTM-[A-Z0-9]+$/.test(id)) return null;
  const responder = (v: "sim" | "nao") => { try { localStorage.setItem(CHAVE, v); } catch {} setEscolha(v); };
  if (escolha === "sim")
    return <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}</Script>;
  if (escolha !== null) return null;
  return (
    <section className="aviso" aria-label="Medição de visitas">
      <p>Podemos medir sua visita para melhorar o site e os anúncios? <a href={`${BASE}/privacidade`}>Saiba mais</a></p>
      <button className="botao botao-linha" onClick={() => responder("nao")}>Não permitir</button>
      <button className="botao" onClick={() => responder("sim")}>Permitir</button>
    </section>
  );
}
