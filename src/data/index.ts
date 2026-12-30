import type { Capitulo, Questao } from "@/types";
import { velhoTestamento } from "./velho-testamento";
import { novoTestamento } from "./novo-testamento";
import { jornadaJesus } from "./jornada-jesus";
import { heroisDaFe } from "./herois-da-fe";
import { HISTORIAS } from "./historias";

export type TrilhaId = "VT" | "NT" | "JESUS" | "HEROIS";
export type CapituloPronto = Capitulo & { etapas: Questao[][] };

export const PERGUNTAS_POR_ETAPA = 5;

// Versículo curto de completar vira versículo de montar, para variar o exercício
function variar(q: Questao, etapa: number): Questao {
  if (q.tipo !== "completar_versiculo" || etapa === 0) return q;
  const versiculo = q.versiculo.replace("___", q.opcoes[q.resposta]);
  if (versiculo.split(" ").length > 14) return q;
  const extras = q.opcoes.filter((o, i) => i !== q.resposta && !o.includes(" ")).slice(0, 2);
  return { tipo: "montar_versiculo", personagem: q.personagem, versiculo, referencia: q.referencia, extras, explicacao: q.explicacao };
}

// Capítulo de 15 perguntas vira 3 etapas de 5. O banco valida esses números em concluir_etapa.
function preparar(cap: Capitulo): CapituloPronto {
  const etapas = cap.etapas ?? Array.from({ length: Math.ceil(cap.perguntas.length / PERGUNTAS_POR_ETAPA) }, (_, i) =>
    cap.perguntas.slice(i * PERGUNTAS_POR_ETAPA, (i + 1) * PERGUNTAS_POR_ETAPA));
  return { ...cap, etapas: etapas.map((qs, i) => qs.map(q => variar(q, i))) };
}

export const TRILHAS: Record<TrilhaId, { titulo: string; sub: string; rosto: string; capitulos: CapituloPronto[] }> = {
  VT: { titulo: "Velho Testamento", sub: "De Gênesis a Malaquias", rosto: "moises", capitulos: velhoTestamento.map(preparar) },
  NT: { titulo: "Novo Testamento", sub: "De Mateus ao Apocalipse", rosto: "pedro", capitulos: novoTestamento.map(preparar) },
  JESUS: { titulo: "Jornada de Jesus", sub: "Do nascimento à ressurreição", rosto: "jesus", capitulos: jornadaJesus.map(preparar) },
  HEROIS: { titulo: "Heróis da Fé", sub: "Gente comum, coragem de verdade", rosto: "davi", capitulos: heroisDaFe.map(preparar) },
};

export const historiaDaEtapa = (trilha: TrilhaId, capitulo: number, etapa: number): string[] =>
  HISTORIAS[`${trilha}_${capitulo}`]?.[etapa] ?? [];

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

// Troca a posição das alternativas a cada partida. Números ficam em ordem crescente.
export function prepararQuestao(q: Questao): Questao {
  if (q.tipo === "montar_versiculo") return { ...q, pecas: embaralhar([...semPontuacao(q.versiculo), ...q.extras]) };
  if (!("opcoes" in q) || q.tipo === "qual_numero") return q;
  const ordem = embaralhar(q.opcoes.map((_, i) => i));
  return { ...q, opcoes: ordem.map(i => q.opcoes[i]), resposta: ordem.indexOf(q.resposta) };
}
