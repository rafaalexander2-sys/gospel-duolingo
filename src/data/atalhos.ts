import type { Capitulo, Questao } from "@/types";

// Atalhos para escrever as perguntas em uma linha. A resposta certa é sempre a primeira opção:
// o quiz embaralha na hora de mostrar.
export const fato = (p: string, afirmacao: string, certo: boolean, explicacao: string): Questao =>
  ({ tipo: "fato_fake", personagem: p, afirmacao, fato: certo, explicacao });
export const mito = (p: string, frase: string, certo: boolean, explicacao: string): Questao =>
  ({ tipo: "verdade_mito", personagem: p, mito: frase, fato: certo, explicacao });
export const escolha = (p: string, enunciado: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "multipla_escolha", personagem: p, enunciado, opcoes, resposta: 0, explicacao });
export const onde = (p: string, evento: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "onde_aconteceu", personagem: p, evento, opcoes, resposta: 0, explicacao });
export const quem = (p: string, frase: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "quem_disse", personagem: p, frase, opcoes, resposta: 0, explicacao });
export const numero = (p: string, enunciado: string, opcoes: string[], resposta: number, explicacao: string): Questao =>
  ({ tipo: "qual_numero", personagem: p, enunciado, opcoes, resposta, explicacao });
export const misterio = (p: string, pistas: string[], opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "personagem_misterio", personagem: p, pistas, opcoes, resposta: 0, explicacao });
export const lacuna = (p: string, versiculo: string, referencia: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "completar_versiculo", personagem: p, versiculo, referencia, opcoes, resposta: 0, explicacao });
export const montar = (p: string, versiculo: string, referencia: string, extras: string[], explicacao: string, aceitas?: string[]): Questao =>
  ({ tipo: "montar_versiculo", personagem: p, versiculo, referencia, extras, explicacao, ...(aceitas && { aceitas }) });
export const pares = (p: string, enunciado: string, lista: [string, string][], explicacao: string): Questao =>
  ({ tipo: "combinar_pares", personagem: p, enunciado, pares: lista, explicacao });
export const ordem = (p: string, enunciado: string, eventos: string[], ordemCorreta: number[], explicacao: string): Questao =>
  ({ tipo: "ordenar_eventos", personagem: p, enunciado, eventos, ordemCorreta, explicacao });

// falas: o que o personagem conta antes de cada etapa. nomes: título de cada etapa.
export const capitulo = (id: number, titulo: string, subtitulo: string, icone: string, livros: string[], etapas: Questao[][], extra?: Pick<Capitulo, "nomes" | "falas">): Capitulo =>
  ({ id, titulo, subtitulo, icone, livros, perguntas: etapas.flat(), etapas, ...extra });
