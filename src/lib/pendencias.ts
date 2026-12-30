import type { TrilhaId } from "@/data";
import { sessaoAtual, type Perfil } from "./supabase";
import { concluirEtapa, concluirMissao, hojeBrasil } from "./gameEngine";

// O que a pessoa fez e o banco ainda não confirmou. Fica no aparelho, separado por conta,
// e é enviado na ordem até dar certo.
export type Pendente =
  | { tipo: "etapa"; trilha: TrilhaId; capitulo: number; etapa: number; acertos: number }
  | { tipo: "missao"; missaoId: string; data: string };

const chave = (id: string) => `gq_pendentes_${id}`;
const memoria: Record<string, Pendente[]> = {}; // para aparelhos que bloqueiam o localStorage

export function lerPendentes(id: string): Pendente[] {
  try {
    const salvo = localStorage.getItem(chave(id));
    if (salvo) return JSON.parse(salvo) as Pendente[];
  } catch { /* usa a memória */ }
  return memoria[id] ?? [];
}

function gravar(id: string, lista: Pendente[]) {
  memoria[id] = lista;
  try { localStorage.setItem(chave(id), JSON.stringify(lista)); } catch { /* fica na memória */ }
}

export const guardarPendentes = (id: string, ...novos: Pendente[]) => gravar(id, [...lerPendentes(id), ...novos]);

// "outra": quem está logado agora não é o dono desta fila (duas abas, por exemplo)
export interface Envio { perfil: Perfil | null; falha: "rede" | "sessao" | "outra" | null }

let fila: Promise<unknown> = Promise.resolve();

// Um envio por vez. Para na primeira falha e deixa o resto guardado.
export function enviarPendentes(id: string): Promise<Envio> {
  const envio = fila.then(() => enviar(id));
  fila = envio.catch(() => {});
  return envio;
}

async function enviar(id: string): Promise<Envio> {
  let perfil: Perfil | null = null;
  for (let p = lerPendentes(id)[0]; p; p = lerPendentes(id)[0]) {
    const sessao = await sessaoAtual();
    if (sessao.estado === "rede") return { perfil, falha: "rede" };
    if (sessao.id !== id) return { perfil, falha: sessao.id ? "outra" : "sessao" };
    // O banco registra a missão no dia do envio, então a de outro dia ocuparia o lugar da missão de hoje
    if (p.tipo === "etapa" || p.data === hojeBrasil()) {
      const r = p.tipo === "etapa" ? await concluirEtapa(p.trilha, p.capitulo, p.etapa, p.acertos) : await concluirMissao(p.missaoId);
      if (r.falha === "rede" || r.falha === "sessao") return { perfil, falha: r.falha };
      perfil = r.perfil ?? perfil;
    }
    gravar(id, lerPendentes(id).slice(1));
  }
  return { perfil, falha: null };
}
