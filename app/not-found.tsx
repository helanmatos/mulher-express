import Link from "next/link";
export default function NaoEncontrada() {
  return <header className="cabeca cheia"><div className="faixa"><h1>Essa página saiu do salão.</h1><p>O endereço mudou ou não existe mais.</p><p className="acoes"><Link className="botao" href="/servicos">Ver serviços e preços</Link></p></div></header>;
}
