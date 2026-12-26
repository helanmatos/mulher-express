"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { COMPRIMENTOS, porId, precoDe, reais, variaPorComprimento, type Comprimento } from "@/dados/catalogo";
import { limparOrigem, linkWhatsApp, mensagemRitual, totalDo } from "@/dados/mensagem";
import { medir } from "./medicao";

type Ritual = {
  itens: string[];
  comprimento: Comprimento;
  origem: string;
  setComprimento: (c: Comprimento) => void;
  alternar: (id: string) => void;
  adicionar: (ids: string[]) => void;
};
const Contexto = createContext<Ritual | null>(null);
export const useRitual = () => {
  const r = useContext(Contexto);
  if (!r) throw new Error("useRitual fora do RitualProvider");
  return r;
};

const CHAVE = "me-ritual";

export function RitualProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<string[]>([]);
  const [comprimento, setComprimento] = useState<Comprimento>("medio");
  const [origem, setOrigem] = useState("");
  const pronto = useRef(false);

  // Recupera a seleção e a origem do anúncio depois da hidratação.
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const daUrl = limparOrigem(p.get("utm_source")) || (p.has("gclid") ? "google" : p.has("fbclid") ? "meta" : "");
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "{}");
      if (Array.isArray(salvo.itens)) setItens(salvo.itens.filter((i: unknown) => typeof i === "string" && porId(i)));
      if (COMPRIMENTOS.some((c) => c.id === salvo.comprimento)) setComprimento(salvo.comprimento);
      const guardada = daUrl || sessionStorage.getItem("me-origem") || "";
      if (guardada) sessionStorage.setItem("me-origem", guardada);
      setOrigem(guardada);
    } catch { setOrigem(daUrl); }
  }, []);

  useEffect(() => {
    if (!pronto.current) { pronto.current = true; return; }
    try { localStorage.setItem(CHAVE, JSON.stringify({ itens, comprimento })); } catch {}
  }, [itens, comprimento]);

  const alternar = useCallback((id: string) => setItens((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id])), []);
  const adicionar = useCallback((ids: string[]) => setItens((a) => [...new Set([...a, ...ids])]), []);
  const valor = useMemo(() => ({ itens, comprimento, origem, setComprimento, alternar, adicionar }), [itens, comprimento, origem, alternar, adicionar]);

  return <Contexto.Provider value={valor}>{children}<BarraRitual /></Contexto.Provider>;
}

export function EscolherComprimento({ nome, titulo = "Seu cabelo é" }: { nome: string; titulo?: string }) {
  const { comprimento, setComprimento } = useRitual();
  return (
    <fieldset className="comprimento">
      <legend>{titulo}</legend>
      <div>
        {COMPRIMENTOS.map((c) => (
          <label key={c.id}>
            <input type="radio" name={nome} value={c.id} checked={comprimento === c.id} onChange={() => setComprimento(c.id)} />
            <span>{c.nome}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function BarraRitual() {
  const { itens, comprimento, origem, alternar } = useRitual();
  const dialogo = useRef<HTMLDialogElement>(null);
  const servicos = itens.map(porId).filter((s) => s !== undefined);
  useEffect(() => { if (!servicos.length) dialogo.current?.close(); }, [servicos.length]);
  const total = totalDo(itens, comprimento);
  const enviar = () => medir("whatsapp_ritual", { value: total / 100, currency: "BRL", itens: itens.length });
  const href = linkWhatsApp(mensagemRitual(itens, comprimento, origem));

  return (
    <>
      <p className="so-leitor" aria-live="polite">{servicos.length ? `${servicos.length} no seu ritual, total estimado ${reais(total)}` : ""}</p>
      {servicos.length > 0 && (
        <div className="barra">
          <button className="barra-resumo" onClick={() => dialogo.current?.showModal()} aria-haspopup="dialog">
            <span>Meu ritual ({servicos.length})</span>
            <strong>{reais(total)}</strong>
          </button>
          <a className="botao botao-claro" href={href} target="_blank" rel="noopener" onClick={enviar}>Confirmar no WhatsApp</a>
        </div>
      )}
      <dialog ref={dialogo} className="gaveta" aria-labelledby="titulo-ritual" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="gaveta-miolo">
          <header>
            <h2 id="titulo-ritual">Meu ritual</h2>
            <button className="fechar" onClick={() => dialogo.current?.close()}>Fechar</button>
          </header>
          {servicos.some(variaPorComprimento) && <EscolherComprimento nome="comprimento-gaveta" />}
          <ul>
            {servicos.map((s) => (
              <li key={s.id}>
                <span>{s.nome}{s.adicional && <small> adicional</small>}</span>
                <span className="valor">{reais(precoDe(s, comprimento))}</span>
                <button onClick={() => alternar(s.id)} aria-label={`Tirar ${s.nome}`}>Tirar</button>
              </li>
            ))}
          </ul>
          <p className="gaveta-total"><span>Total estimado</span><strong>{reais(total)}</strong></p>
          <a className="botao" href={href} target="_blank" rel="noopener" onClick={enviar}>Confirmar valor e horário</a>
          <p className="miudo">Abre o WhatsApp com sua lista pronta. A equipe confirma o valor e diz a melhor hora para você vir.</p>
        </div>
      </dialog>
    </>
  );
}
