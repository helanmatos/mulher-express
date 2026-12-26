"use client";
import { comOrigem, linkWhatsApp } from "@/dados/mensagem";
import { medir } from "./medicao";
import { useRitual } from "./ritual";

type Campo = { nome: string; rotulo: string; tipo?: string; opcoes?: string[]; longo?: boolean; opcional?: boolean; completar?: string };

/** Monta a mensagem e abre o WhatsApp. Nada é gravado no site. */
export function FormularioWhats({ abertura, campos, numero, botao, evento }: { abertura: string; campos: Campo[]; numero?: string; botao: string; evento: string }) {
  const { origem } = useRitual();
  return (
    <form className="formulario" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const linhas = campos.map((c) => [c.rotulo, String(d.get(c.nome) ?? "").trim()]).filter(([, v]) => v).map(([r, v]) => `${r}: ${v}`);
      medir(evento);
      window.open(linkWhatsApp(comOrigem([abertura, ...linhas].join("\n"), origem), numero), "_blank", "noopener");
    }}>
      {campos.map((c) => (
        <label key={c.nome}>
          <span>{c.rotulo}{c.opcional && <small> (opcional)</small>}</span>
          {c.opcoes ? <select name={c.nome} required={!c.opcional} defaultValue=""><option value="" disabled>Escolha</option>{c.opcoes.map((o) => <option key={o}>{o}</option>)}</select>
            : c.longo ? <textarea name={c.nome} rows={4} maxLength={600} required={!c.opcional} />
            : <input name={c.nome} type={c.tipo ?? "text"} maxLength={120} required={!c.opcional} autoComplete={c.completar ?? "off"} />}
        </label>
      ))}
      <button className="botao">{botao}</button>
      <p className="miudo">Abre o WhatsApp com a mensagem pronta. Seus dados não ficam guardados neste site.</p>
    </form>
  );
}
