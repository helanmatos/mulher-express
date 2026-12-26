// Fonte única de serviços e preços: alimenta o site, o catálogo do WhatsApp e os testes.
// Valores em centavos. Origem: "Tabela de Valores_ME_2026.pdf".

export type Comprimento = "curto" | "medio" | "longo" | "mega";
export const COMPRIMENTOS: { id: Comprimento; nome: string }[] = [
  { id: "curto", nome: "Curto" },
  { id: "medio", nome: "Médio" },
  { id: "longo", nome: "Longo" },
  { id: "mega", nome: "Mega hair" },
];

type PrecoPorComprimento = Record<Comprimento, number>;
export type GrupoId =
  | "escovas" | "penteados" | "make" | "cortes" | "tratamentos"
  | "maos-e-pes" | "olhar" | "depilacao" | "massagens";

export type Servico = {
  id: string;
  grupo: GrupoId;
  nome: string;
  desc: string;
  preco: number | PrecoPorComprimento;
  foto?: string;
  /** Palavra que completa "Hoje eu sou…" */
  adjetivo?: string;
  /** Cobrado junto com outro serviço */
  adicional?: boolean;
  infantil?: boolean;
  /** Aviso mostrado ao lado do preço */
  nota?: string;
};

export const GRUPOS: { id: GrupoId; nome: string; resumo: string }[] = [
  { id: "escovas", nome: "Escovas", resumo: "Do liso natural às ondas marcadas" },
  { id: "penteados", nome: "Penteados", resumo: "Presos, semipresos e soltos para sair pronta" },
  { id: "make", nome: "Maquiagem", resumo: "Da reunião à festa" },
  { id: "tratamentos", nome: "Tratamentos", resumo: "Kérastase, L’Oréal e Penetraitt" },
  { id: "maos-e-pes", nome: "Mãos e pés", resumo: "Esmaltação, gel e spa" },
  { id: "olhar", nome: "Sobrancelhas, cílios e lábios", resumo: "Lifting, coloração e extensão" },
  { id: "cortes", nome: "Cortes e coloração", resumo: "Pontas em dia e brancos cobertos" },
  { id: "depilacao", nome: "Depilação facial", resumo: "Buço, queixo, testa e laterais" },
  { id: "massagens", nome: "Massagens", resumo: "Rosto, ombros e pescoço" },
];

const ESCOVA: PrecoPorComprimento = { curto: 10990, medio: 11990, longo: 12990, mega: 14490 };
const PENTEADO: PrecoPorComprimento = { curto: 15490, medio: 16990, longo: 17990, mega: 19490 };
const CONFIRMAR = "Valor final confirmado no WhatsApp";

export const SERVICOS: Servico[] = [
  { id: "a-equilibrada", grupo: "escovas", nome: "A Equilibrada", adjetivo: "equilibrada", desc: "Escova lisa com aparência natural.", preco: ESCOVA, foto: "equilibrada" },
  { id: "a-sensual", grupo: "escovas", nome: "A Sensual", adjetivo: "sensual", desc: "Escova com ondas suaves.", preco: ESCOVA, foto: "sensual" },
  { id: "a-influente", grupo: "escovas", nome: "A Influente", adjetivo: "influente", desc: "Escova alisada com as pontas para fora.", preco: ESCOVA, foto: "influente" },
  { id: "a-ousada", grupo: "escovas", nome: "A Ousada", adjetivo: "ousada", desc: "Escova finalizada com triondas.", preco: ESCOVA, foto: "ousada", nota: CONFIRMAR },
  { id: "a-confiante", grupo: "escovas", nome: "A Confiante", adjetivo: "confiante", desc: "Escova finalizada com babyliss, em ondas leves.", preco: ESCOVA, foto: "confiante", nota: CONFIRMAR },
  { id: "babyliss", grupo: "escovas", nome: "Babyliss", desc: "Modelagem dos fios com babyliss.", preco: 19490 },
  { id: "trionda", grupo: "escovas", nome: "Trionda", desc: "Ondas marcadas com trionda.", preco: 19490 },
  { id: "a-classica", grupo: "escovas", nome: "A Clássica", desc: "Piastra para liso absoluto, somada à escova.", preco: 5990, adicional: true },

  { id: "a-deslumbrante", grupo: "penteados", nome: "A Deslumbrante", adjetivo: "deslumbrante", desc: "Cabelo lateral com ondas.", preco: PENTEADO, foto: "deslumbrante" },
  { id: "a-romantica", grupo: "penteados", nome: "A Romântica", adjetivo: "romântica", desc: "Fios soltos com trança lateral.", preco: PENTEADO, foto: "romantica" },
  { id: "a-requintada", grupo: "penteados", nome: "A Requintada", adjetivo: "requintada", desc: "Coque baixo com divisão central.", preco: PENTEADO, foto: "requintada" },
  { id: "a-comportada", grupo: "penteados", nome: "A Comportada", adjetivo: "comportada", desc: "Liso polido, penteado para trás.", preco: PENTEADO, foto: "comportada" },
  { id: "a-poderosa", grupo: "penteados", nome: "A Poderosa", adjetivo: "poderosa", desc: "Coque alto e volumoso.", preco: PENTEADO, foto: "poderosa" },
  { id: "a-apaixonada", grupo: "penteados", nome: "A Apaixonada", adjetivo: "apaixonada", desc: "Coque baixo com trançado duplo lateral.", preco: PENTEADO, foto: "apaixonada" },
  { id: "a-corajosa", grupo: "penteados", nome: "A Corajosa", adjetivo: "corajosa", desc: "Rabo de cavalo alto e modelado.", preco: PENTEADO, foto: "corajosa" },
  { id: "a-dominante", grupo: "penteados", nome: "A Dominante", adjetivo: "dominante", desc: "Rabo de cavalo baixo e polido, dividido ao meio.", preco: PENTEADO, foto: "dominante", nota: CONFIRMAR },
  { id: "a-criativa", grupo: "penteados", nome: "A Criativa", adjetivo: "criativa", desc: "Textura nos fios e pontas retas.", preco: PENTEADO, foto: "criativa" },
  { id: "a-autentica", grupo: "penteados", nome: "A Autêntica", adjetivo: "autêntica", desc: "Cachos definidos com difusor e babyliss fino.", preco: PENTEADO, foto: "autentica" },
  { id: "penteado-michele-pin", grupo: "penteados", nome: "Penteado Michele Pin", desc: "Assinatura da fundadora: volume feito com bobs.", preco: 19490, foto: "michele-pin" },
  { id: "bella-maria", grupo: "penteados", nome: "Bella Maria", desc: "Penteado infantil.", preco: 11990, infantil: true },

  { id: "a-radiante", grupo: "make", nome: "A Radiante", desc: "Esfumado dourado.", preco: 15490 },
  { id: "a-delineada", grupo: "make", nome: "A Delineada", desc: "Delineado com batom vermelho.", preco: 15490, foto: "make-4" },
  { id: "a-inesquecivel", grupo: "make", nome: "A Inesquecível", desc: "Esfumado dramático.", preco: 15490, foto: "make-1" },
  { id: "a-iluminada", grupo: "make", nome: "A Iluminada", desc: "Pele com luminosidade natural.", preco: 15490, foto: "make-2" },
  { id: "a-executiva", grupo: "make", nome: "A Executiva", desc: "Leve e profissional, para o dia de trabalho.", preco: 15490, foto: "make-3" },
  { id: "jasmin", grupo: "make", nome: "Jasmin", desc: "Maquiagem infantil.", preco: 11990, infantil: true },
  { id: "aplicacao-de-cilios", grupo: "make", nome: "Aplicação de cílios", desc: "Cílios postiços somados à maquiagem.", preco: 4790, adicional: true },

  { id: "a-purificada", grupo: "tratamentos", nome: "A Purificada", desc: "Higienização dos fios, sem finalização.", preco: 7190 },
  { id: "a-hidratada", grupo: "tratamentos", nome: "A Hidratada", desc: "Hidratação Kérastase Elixir.", preco: 31490 },
  { id: "a-nutrida", grupo: "tratamentos", nome: "A Nutrida", desc: "Nutrição Kérastase Nutritive.", preco: 31490 },
  { id: "a-reconstruida", grupo: "tratamentos", nome: "A Reconstruída", desc: "Reconstrução Kérastase Resistance.", preco: 31490 },
  { id: "a-saudavel", grupo: "tratamentos", nome: "A Saudável", desc: "Detox do couro cabeludo com Kérastase Fusio Scrub.", preco: 31490 },
  { id: "a-fortalecida", grupo: "tratamentos", nome: "A Fortalecida", desc: "Cuidado antiqueda Kérastase Genesis.", preco: 31490 },
  { id: "a-sublime", grupo: "tratamentos", nome: "A Sublime", desc: "Tratamento de brilho L’Oréal.", preco: 20490 },
  { id: "a-restaurada", grupo: "tratamentos", nome: "A Restaurada", desc: "Tratamento restaurador Penetraitt.", preco: 17990 },

  { id: "maos", grupo: "maos-e-pes", nome: "Mãos", desc: "Manicure.", preco: 4790 },
  { id: "pes", grupo: "maos-e-pes", nome: "Pés", desc: "Pedicure.", preco: 4990 },
  { id: "pes-e-maos", grupo: "maos-e-pes", nome: "Pés e mãos", desc: "Os dois com a mesma profissional.", preco: 8790 },
  { id: "esmaltacao-simples", grupo: "maos-e-pes", nome: "Esmaltação simples", desc: "Só a troca de esmalte.", preco: 3590 },
  { id: "gel-maos", grupo: "maos-e-pes", nome: "Esmaltação em gel, mãos", desc: "Esmalte em gel nas mãos.", preco: 14390 },
  { id: "gel-pes", grupo: "maos-e-pes", nome: "Esmaltação em gel, pés", desc: "Esmalte em gel nos pés.", preco: 15590 },
  { id: "esfoliacao", grupo: "maos-e-pes", nome: "Esfoliação", desc: "Esfoliação para renovar a pele.", preco: 2990 },
  { id: "francesinha", grupo: "maos-e-pes", nome: "Francesinha", desc: "Somada à esmaltação.", preco: 1990, adicional: true },
  { id: "spa-das-maos", grupo: "maos-e-pes", nome: "Spa das mãos", desc: "Somado à manicure.", preco: 5990, adicional: true },
  { id: "spa-dos-pes", grupo: "maos-e-pes", nome: "Spa dos pés", desc: "Somado à pedicure.", preco: 8990, adicional: true, nota: CONFIRMAR },

  { id: "sobrancelha-pinca", grupo: "olhar", nome: "Sobrancelha com pinça", desc: "Design com pinça.", preco: 8490 },
  { id: "sobrancelha-linha", grupo: "olhar", nome: "Sobrancelha com linha", desc: "Design com linha.", preco: 9590 },
  { id: "brow-lamination", grupo: "olhar", nome: "Brow lamination", desc: "Fios da sobrancelha alinhados e com volume.", preco: 14490 },
  { id: "coloracao-de-sobrancelha", grupo: "olhar", nome: "Coloração de sobrancelha", desc: "Cor para realçar o desenho.", preco: 8390 },
  { id: "lash-lifting", grupo: "olhar", nome: "Lash lifting", desc: "Curvatura nos seus próprios cílios.", preco: 14490 },
  { id: "coloracao-de-cilios", grupo: "olhar", nome: "Coloração de cílios", desc: "Cor nos cílios naturais.", preco: 8390 },
  { id: "cilios-express", grupo: "olhar", nome: "Cílios Express", desc: "Colocação de cílios.", preco: 21490 },
  { id: "cilios-express-manutencao", grupo: "olhar", nome: "Cílios Express, manutenção", desc: "Para quem já fez a colocação.", preco: 12990 },
  { id: "hydragloss", grupo: "olhar", nome: "Hydragloss", desc: "Hidratação e brilho para os lábios.", preco: 14490 },

  { id: "a-desapegada", grupo: "cortes", nome: "A Desapegada", desc: "Corte com limpeza de pontas.", preco: 12990 },
  { id: "a-apegada", grupo: "cortes", nome: "A Apegada", desc: "Corte bordado, que mantém o comprimento.", preco: 12990 },
  { id: "a-imperceptivel", grupo: "cortes", nome: "A Imperceptível", desc: "Cobertura de brancos em 3 a 20 minutos, sem finalização.", preco: 23990 },

  { id: "buco", grupo: "depilacao", nome: "Buço", desc: "Depilação do buço.", preco: 4790 },
  { id: "queixo", grupo: "depilacao", nome: "Queixo", desc: "Depilação do queixo.", preco: 3990 },
  { id: "testa", grupo: "depilacao", nome: "Testa", desc: "Depilação da testa.", preco: 3990 },
  { id: "faces-laterais", grupo: "depilacao", nome: "Faces laterais", desc: "Depilação das laterais do rosto.", preco: 5590 },

  { id: "a-renovada", grupo: "massagens", nome: "A Renovada", desc: "15 minutos de massagem no rosto, ombros e pescoço.", preco: 7190 },
  { id: "a-espiritualizada", grupo: "massagens", nome: "A Espiritualizada", desc: "30 minutos de massagem no rosto, ombros e pescoço.", preco: 10790 },
];

/** Sugestões por ocasião. A soma usa os preços de tabela, sem desconto inventado. */
export const OCASIOES = [
  { id: "reuniao", nome: "Uma reunião", itens: ["a-equilibrada", "a-executiva"] },
  { id: "encontro", nome: "Um encontro", itens: ["a-sensual", "a-delineada"] },
  { id: "festa", nome: "Uma festa", itens: ["a-poderosa", "a-inesquecivel", "aplicacao-de-cilios"] },
  { id: "pausa", nome: "Uma pausa só minha", itens: ["a-hidratada", "a-espiritualizada", "pes-e-maos"] },
];

export const porId = (id: string) => SERVICOS.find((s) => s.id === id);
export const doGrupo = (g: GrupoId) => SERVICOS.filter((s) => s.grupo === g);
export const variaPorComprimento = (s: Servico) => typeof s.preco !== "number";
export const precoDe = (s: Servico, c: Comprimento) => (typeof s.preco === "number" ? s.preco : s.preco[c]);
export const menorPreco = (s: Servico) => (typeof s.preco === "number" ? s.preco : Math.min(...Object.values(s.preco)));
/** Preço de entrada da categoria, sem adicionais nem serviços infantis. */
export const desde = (g: GrupoId) => Math.min(...doGrupo(g).filter((s) => !s.adicional && !s.infantil).map(menorPreco));
export const reais = (centavos: number) =>
  "R$ " + (centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
