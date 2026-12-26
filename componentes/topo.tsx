"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BASE, NEGOCIO, situacao } from "@/dados/negocio";
import { comOrigem, convite, linkWhatsApp } from "@/dados/mensagem";
import { medir } from "./medicao";
import { useRitual } from "./ritual";

const LINKS = [
  ["/servicos", "Serviços e preços"],
  ["/sobre", "O salão"],
  ["/instituto", "Instituto"],
  ["/franquia", "Franquia"],
] as const;

export function Topo() {
  const rota = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [rota]);
  const links = LINKS.map(([h, t]) => <Link key={h} href={h} aria-current={rota.startsWith(h) ? "page" : undefined}>{t}</Link>);
  return (
    <header className="topo">
      <Link href="/" className="marca" aria-label="Mulher Express, página inicial">
        <img src={`${BASE}/marca/logo-vermelho.svg`} alt="" width="132" height="50" />
      </Link>
      <nav className="nav-larga" aria-label="Principal">{links}</nav>
      <ConviteWhats local="topo" />
      <details className="menu" ref={menu} onKeyDown={(e) => { if (e.key === "Escape" && menu.current) { menu.current.open = false; menu.current.querySelector("summary")?.focus(); } }}>
        <summary>Menu</summary>
        <nav aria-label="Menu">{links}<Link href="/duvidas">Dúvidas</Link></nav>
      </details>
    </header>
  );
}

export function LinkWhats({ texto, local, numero, className, children }: { texto: string; local: string; numero?: string; className?: string; children: React.ReactNode }) {
  const { origem } = useRitual();
  return <a className={className} href={linkWhatsApp(comOrigem(texto, origem), numero)} target="_blank" rel="noopener" onClick={() => medir("whatsapp_clique", { local })}>{children}</a>;
}

/** Botão principal de contato. O convite muda conforme o salão está aberto ou fechado. */
export function ConviteWhats({ local, canal }: { local: string; canal?: string }) {
  const c = convite(useSituacao()?.aberto ?? false, canal);
  return (
    <LinkWhats className="botao convite" texto={c.texto} local={local}>
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.2A8.5 8.5 0 1 0 12 3.5z" /></svg>
      <span>{c.rotulo}<span className="so-leitor"> Perguntar no WhatsApp</span></span>
    </LinkWhats>
  );
}

function useSituacao() {
  const [s, setS] = useState<ReturnType<typeof situacao> | null>(null);
  useEffect(() => {
    const ler = () => setS(situacao(new Date()));
    ler();
    const t = setInterval(ler, 60_000);
    return () => clearInterval(t);
  }, []);
  return s;
}

/** Mostra se está aberto. No servidor sai o horário fixo, para a página poder ser estática. */
export function Situacao() {
  const s = useSituacao();
  const { abre, fecha } = NEGOCIO.horario;
  return <span className="situacao" data-aberto={s?.aberto ?? undefined}>{s?.texto ?? `Segunda a sábado, ${abre}h às ${fecha}h`}</span>;
}
