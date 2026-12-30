import type { Capitulo, Questao, QuestaoMontarVersiculo } from "@/types";
import { velhoTestamento } from "./velho-testamento";
import { novoTestamento } from "./novo-testamento";
import { jornadaJesus } from "./jornada-jesus";
import { heroisDaFe } from "./herois-da-fe";
import { osDoze } from "./temas/doze";
import { vidaDeNoe } from "./temas/noe";
import { vidaDeDavi } from "./temas/davi";
import { livroDeJonas } from "./temas/jonas";
import { livrosA } from "./temas/livros-a";
import { livrosB } from "./temas/livros-b";
import { apocalipseA } from "./temas/apocalipse-a";
import { apocalipseB } from "./temas/apocalipse-b";
import { HISTORIAS } from "./historias";

export type TrilhaId = "VT" | "NT" | "JESUS" | "HEROIS" | "DOZE" | "NOE" | "DAVI" | "JONAS" | "LIVROS" | "APOC";
export type CapituloPronto = Capitulo & { etapas: Questao[][] };

// Versículo curto de completar vira versículo de montar, para variar o exercício
function variar(q: Questao, etapa: number): Questao {
  if (q.tipo !== "completar_versiculo" || etapa === 0) return q;
  const versiculo = q.versiculo.replace("___", q.opcoes[q.resposta]);
  if (versiculo.split(" ").length > 14) return q;
  const extras = q.opcoes.filter((o, i) => i !== q.resposta && !o.includes(" ")).slice(0, 2);
  return { tipo: "montar_versiculo", personagem: q.personagem, versiculo, referencia: q.referencia, aceitas: q.aceitas, extras, explicacao: q.explicacao };
}

// Ordem das perguntas de cada capítulo: uma lista por etapa, do mais fácil ao mais difícil,
// e na ordem da história dentro da etapa. Os números são as posições no arquivo de dados.
const ROTEIRO: Record<number, number[][]> = {
  1: [[0, 20, 1, 2, 4], [6, 7, 8, 9, 5], [10, 21, 12, 17, 11], [13, 22, 14, 15, 19], [3, 23, 16, 18, 24]],
  2: [[21, 3, 1, 22, 2], [6, 5, 10, 11, 16], [18, 7, 13, 20, 9], [14, 0, 4, 12, 15], [24, 23, 19, 17, 8]],
  3: [[10, 0, 6, 4, 11], [2, 14, 7, 12, 8], [1, 9, 3, 5, 13]],
  4: [[2, 9, 5, 0, 7], [3, 6, 11, 1, 12], [4, 8, 13, 14, 10]],
  5: [[5, 0, 1, 4, 6], [8, 3, 7, 12, 10], [9, 2, 13, 11, 14]],
  6: [[0, 12, 1, 2, 9], [8, 3, 5, 13, 11], [4, 6, 7, 10, 14]],
  7: [[0, 2, 7, 3, 8], [9, 1, 5, 4, 14], [11, 12, 13, 6, 10]],
  8: [[0, 1, 11, 2, 8], [6, 5, 4, 3, 10], [14, 7, 12, 13, 9]],
  9: [[2, 10, 3, 0, 4], [5, 8, 6, 1, 9], [12, 13, 11, 7, 14]],
  10: [[2, 0, 7, 11, 6], [13, 4, 3, 14, 9], [8, 5, 1, 12, 10]],
  11: [[0, 7, 1, 3, 4], [8, 11, 2, 5, 10], [9, 6, 12, 13, 14]],
  12: [[0, 6, 1, 2, 3], [12, 5, 8, 4, 9], [13, 10, 7, 14, 11]],
  13: [[9, 7, 13, 10, 0], [1, 6, 12, 8, 2], [3, 4, 5, 11, 14]],
  14: [[0, 2, 11, 13, 6], [8, 1, 4, 3, 10], [12, 5, 7, 9, 14]],
  15: [[0, 2, 6, 12, 1], [9, 10, 3, 7, 5], [11, 13, 4, 8, 14]],
  16: [[1, 9, 0, 6, 8], [3, 10, 5, 12, 14], [13, 11, 4, 2, 7]],
  17: [[5, 2, 1, 6, 0], [7, 8, 10, 3, 4], [13, 9, 12, 11, 14]],
  18: [[10, 0, 6, 5, 13], [4, 1, 9, 7, 11], [2, 8, 12, 3, 14]],
  100: [[0, 2, 8, 7, 13], [1, 5, 4, 10, 9], [3, 12, 11, 14, 6]],
  101: [[1, 4, 3, 5, 7], [0, 2, 6, 8, 10], [9, 11, 12, 13, 14]],
  102: [[0, 2, 3, 10, 12], [1, 6, 8, 11, 13], [4, 5, 7, 9, 14]],
  103: [[0, 2, 4, 8, 9], [1, 3, 6, 11, 12], [5, 7, 13, 10, 14]],
  104: [[0, 1, 3, 9, 13], [2, 4, 6, 8, 12], [5, 7, 10, 11, 14]],
  105: [[1, 11, 12, 3, 6], [0, 4, 5, 7, 8], [2, 13, 9, 10, 14]],
  106: [[0, 2, 3, 6, 8], [1, 9, 5, 12, 13], [11, 4, 10, 7, 14]],
};

// O banco valida o número de etapas e de perguntas em concluir_etapa.
function preparar(cap: Capitulo): CapituloPronto {
  const todas = cap.etapas?.flat() ?? cap.perguntas;
  const etapas = ROTEIRO[cap.id]?.map(ordem => ordem.map(i => todas[i])) ?? cap.etapas ?? [todas];
  return { ...cap, etapas: etapas.map((qs, i) => cap.id > 300 ? qs : qs.map(q => variar(q, i))) }; // os temas já escolhem o que é de montar
}

const NOMES_DAS_ETAPAS: Record<number, string[]> = {
  1: ["O começo", "Os dias da criação", "O primeiro casal", "A escolha", "Fora do jardim"],
  2: ["O chamado", "A chuva", "Terra firme", "Os detalhes", "A aliança"],
};

export function dadosDaEtapa(cap: CapituloPronto, i: number) {
  const nomes = cap.nomes ?? NOMES_DAS_ETAPAS[cap.id] ?? (cap.id > 200 ? ["O começo", "A prova", "O desfecho"] : ["Conhecer", "Entender", "Ir mais fundo"]);
  const nivel = cap.etapas.length === 1 ? 0 : i / (cap.etapas.length - 1);
  return { nome: nomes[i] ?? "Desafio", dificuldade: nivel < 0.4 ? "Fácil" : nivel < 0.8 ? "Médio" : "Difícil" };
}

// base: segue a Bíblia em ordem, e cada capítulo abre o próximo. tema: assunto avulso, com todos os capítulos abertos.
export interface TrilhaPronta { titulo: string; sub: string; rosto: string; grupo: "base" | "tema"; cores: [string, string]; selo?: string; capitulos: CapituloPronto[] }

// Trilha ou capítulo novo precisa entrar também na validação de concluir_etapa, no banco.
export const TRILHAS: Record<TrilhaId, TrilhaPronta> = {
  VT: { titulo: "Velho Testamento", sub: "De Gênesis a Malaquias", rosto: "moises", grupo: "base", cores: ["#2A63F0", "#1F4FCC"], capitulos: velhoTestamento.map(preparar) },
  NT: { titulo: "Novo Testamento", sub: "De Mateus ao Apocalipse", rosto: "pedro", grupo: "base", cores: ["#0B7A74", "#075551"], capitulos: novoTestamento.map(preparar) },
  JESUS: { titulo: "Jornada de Jesus", sub: "Do nascimento à ressurreição", rosto: "jesus", grupo: "base", cores: ["#7A4CDB", "#5A33AD"], capitulos: jornadaJesus.map(preparar) },
  HEROIS: { titulo: "Heróis da Fé", sub: "Gente comum, coragem de verdade", rosto: "ester", grupo: "tema", cores: ["#B8530A", "#853B05"], capitulos: heroisDaFe.map(preparar) },
  DOZE: { titulo: "Os Doze", sub: "Quem andou com Jesus", rosto: "andre", grupo: "tema", cores: ["#0B7A74", "#075551"], capitulos: osDoze.map(preparar) },
  NOE: { titulo: "Noé", sub: "A arca e a promessa", rosto: "noe", grupo: "tema", cores: ["#8A5312", "#61390A"], capitulos: vidaDeNoe.map(preparar) },
  DAVI: { titulo: "Davi", sub: "Pastor, fugitivo e rei", rosto: "davi", grupo: "tema", cores: ["#2F7A2B", "#1F551C"], capitulos: vidaDeDavi.map(preparar) },
  JONAS: { titulo: "Jonas", sub: "Quem foge de Deus?", rosto: "jonas", grupo: "tema", cores: ["#157196", "#0D4F6B"], capitulos: livroDeJonas.map(preparar) },
  LIVROS: { titulo: "Livros pouco lidos", sub: "De Levítico a Judas", rosto: "profeta", grupo: "tema", cores: ["#7A4CDB", "#5A33AD"], capitulos: [...livrosA, ...livrosB].map(preparar) },
  APOC: { titulo: "Apocalipse", sub: "Do capítulo 1 ao 22, com calma e profundidade", rosto: "joao", grupo: "tema", cores: ["#2B3A67", "#1A2547"], selo: "Estudo profundo", capitulos: [...apocalipseA, ...apocalipseB].map(preparar) },
};

export const historiaDaEtapa = (trilha: TrilhaId, capitulo: number, etapa: number): string[] =>
  (HISTORIAS[`${trilha}_${capitulo}`] ?? TRILHAS[trilha].capitulos.find(c => c.id === capitulo)?.falas)?.[etapa] ?? [];

// ── Preparo da questão na hora de jogar ───────────────────────────

export function embaralhar<T>(lista: readonly T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const semPontuacao = (texto: string) =>
  texto.split(/\s+/).map(p => p.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")).filter(Boolean);

const igualar = (texto: string) => semPontuacao(texto).join(" ").toLocaleLowerCase("pt-BR");

export const montouCerto = (q: QuestaoMontarVersiculo, montado: string) =>
  [q.versiculo, ...(q.aceitas ?? [])].some(v => igualar(v) === igualar(montado));

// Troca a posição das alternativas a cada partida. Números ficam em ordem crescente.
export function prepararQuestao(q: Questao): Questao {
  if (q.tipo === "montar_versiculo") return { ...q, pecas: embaralhar([...semPontuacao(q.versiculo), ...q.extras]) };
  if (q.tipo === "ordenar_eventos") {
    const certa = q.ordemCorreta;
    let ordem = embaralhar(certa);
    while (certa.length > 1 && ordem.every((v, i) => v === certa[i])) ordem = embaralhar(certa);
    return { ...q, eventos: ordem.map(i => q.eventos[i]), ordemCorreta: certa.map(i => ordem.indexOf(i)) };
  }
  if (!("opcoes" in q) || q.tipo === "qual_numero") return q;
  const ordem = embaralhar(q.opcoes.map((_, i) => i));
  return { ...q, opcoes: ordem.map(i => q.opcoes[i]), resposta: ordem.indexOf(q.resposta) };
}
