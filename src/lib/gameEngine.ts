import type { Avatar } from "@/lib/avatar";
import type { TrilhaId } from "@/data";
import { supabase, Perfil, ArmaduraPecas } from "./supabase";

export const VIDAS_MAX = 5;
export const VIDAS_RECARGA_MINUTOS = 30;
export const XP_QUESTAO_CERTA = 10;
export const XP_BONUS_CAPITULO_PERFEITO = 50;
export const XP_REPETICAO = 10;
export const TALENTOS_QUESTAO_CERTA = 2;
export const TALENTOS_CAPITULO_COMPLETO = 30;
export const TALENTOS_SEQUENCIA_7 = 20;
export const TALENTOS_LOGIN_DIARIO = 10;

// ── Pontos do quiz ─────────────────────────────────────────────────

// Mesma regra da função concluir_etapa no banco. `melhor` é o recorde anterior de acertos na etapa.
export function ganhoDoQuiz(acertos: number, total: number, melhor?: number) {
  const valor = (n: number, porAcerto: number, bonus: number) => Math.min(n, total) * porAcerto + (n >= total ? bonus : 0);
  const xp = valor(acertos, XP_QUESTAO_CERTA, XP_BONUS_CAPITULO_PERFEITO);
  const talentos = valor(acertos, TALENTOS_QUESTAO_CERTA, TALENTOS_CAPITULO_COMPLETO);
  if (melhor === undefined) return { xp, talentos };
  return {
    xp: Math.max(xp - valor(melhor, XP_QUESTAO_CERTA, XP_BONUS_CAPITULO_PERFEITO), Math.min(xp, XP_REPETICAO)),
    talentos: Math.max(talentos - valor(melhor, TALENTOS_QUESTAO_CERTA, TALENTOS_CAPITULO_COMPLETO), 0),
  };
}

// ── Vidas ──────────────────────────────────────────────────────────

export function calcularVidasAtuais(perfil: Perfil): number {
  if (perfil.vidas >= VIDAS_MAX) return VIDAS_MAX;
  const ultimo = new Date(perfil.vidas_ultima_recarga).getTime();
  const agora = Date.now();
  const minutos = Math.floor((agora - ultimo) / 60000);
  const recarregadas = Math.floor(minutos / VIDAS_RECARGA_MINUTOS);
  return Math.min(VIDAS_MAX, perfil.vidas + recarregadas);
}

export function minutosProxVida(perfil: Perfil): number {
  const ultimo = new Date(perfil.vidas_ultima_recarga).getTime();
  const minutos = Math.floor((Date.now() - ultimo) / 60000);
  const resto = VIDAS_RECARGA_MINUTOS - (minutos % VIDAS_RECARGA_MINUTOS);
  return resto;
}

// Desconta 1 vida já somando as recargas. Mesma regra da função perder_vida no banco.
export function descontarVida(perfil: Perfil): Pick<Perfil, "vidas" | "vidas_ultima_recarga"> {
  const agora = Date.now();
  const ultimo = new Date(perfil.vidas_ultima_recarga).getTime();
  const intervalo = VIDAS_RECARGA_MINUTOS * 60000;
  const recargas = Math.max(0, Math.floor((agora - ultimo) / intervalo));
  const atual = Math.min(VIDAS_MAX, perfil.vidas + recargas);
  return {
    vidas: Math.max(0, atual - 1),
    vidas_ultima_recarga: new Date(atual >= VIDAS_MAX ? agora : ultimo + recargas * intervalo).toISOString(),
  };
}

// Data de hoje no Brasil ("YYYY-MM-DD"). O banco usa o mesmo fuso para missões e sequência.
export function hojeBrasil(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

// ── Sequência ──────────────────────────────────────────────────────

export function calcularSequencia(perfil: Perfil): { sequencia: number; bonusHoje: boolean } {
  const hoje = hojeBrasil();
  const ultimoDia = perfil.sequencia_ultimo_dia;
  if (!ultimoDia) return { sequencia: perfil.sequencia, bonusHoje: false };
  const bonusHoje = ultimoDia === hoje;
  return { sequencia: perfil.sequencia, bonusHoje };
}

// ── Armadura de Deus ───────────────────────────────────────────────

export interface PecaArmadura {
  id: keyof ArmaduraPecas;
  nome: string;
  referencia: string;
  descricao: string;
  bonus: string;
  icone: string;
  condicao: string;
}

export const PECAS_ARMADURA: PecaArmadura[] = [
  {
    id: "calcados",
    nome: "Calçados do Evangelho",
    referencia: "Ef 6:15",
    descricao: "Pés calçados com o preparo do evangelho da paz.",
    bonus: "+10% XP por 24h após desbloquear",
    icone: "🥿",
    condicao: "Complete o 1º capítulo de qualquer trilha",
  },
  {
    id: "cinto",
    nome: "Cinto da Verdade",
    referencia: "Ef 6:14",
    descricao: "Cingidos os lombos com a verdade.",
    bonus: "Protege a sequência 1 vez por semana",
    icone: "📿",
    condicao: "Mantenha 7 dias de sequência",
  },
  {
    id: "escudo",
    nome: "Escudo da Fé",
    referencia: "Ef 6:16",
    descricao: "Com o qual podereis apagar todos os dardos inflamados do maligno.",
    bonus: "Absorve 1 erro por capítulo (1x por dia)",
    icone: "🛡️",
    condicao: "Complete o Velho Testamento completo",
  },
  {
    id: "espada",
    nome: "Espada do Espírito",
    referencia: "Ef 6:17",
    descricao: "A palavra de Deus.",
    bonus: "Revela 1 dica por capítulo",
    icone: "⚔️",
    condicao: "Complete o Novo Testamento completo",
  },
  {
    id: "capacete",
    nome: "Capacete da Salvação",
    referencia: "Ef 6:17",
    descricao: "Tomai também o capacete da salvação.",
    bonus: "+1 vida máxima (6 no total)",
    icone: "🪖",
    condicao: "Complete a Jornada de Jesus",
  },
  {
    id: "couraca",
    nome: "Couraça da Justiça",
    referencia: "Ef 6:14",
    descricao: "Tendo vestido a couraça da justiça.",
    bonus: "Desbloqueia o Modo Arena (PvP)",
    icone: "🔲",
    condicao: "Vista toda a armadura",
  },
];

export function verificarArmaduraDesbloqueios(
  perfil: Perfil,
  totalCapitulosCompletos: Record<TrilhaId, number>
): ArmaduraPecas {
  const atual = perfil.armadura;
  const total = totalCapitulosCompletos;

  return {
    calcados: atual.calcados || Object.values(total).some(n => n >= 1),
    cinto: atual.cinto || perfil.sequencia_max >= 7,
    escudo: atual.escudo || total.VT >= 9,
    espada: atual.espada || total.NT >= 9,
    capacete: atual.capacete || total.JESUS >= 7,
    couraca:
      atual.couraca ||
      !!(
        (atual.calcados || Object.values(total).some(n => n >= 1)) &&
        (atual.cinto || perfil.sequencia_max >= 7) &&
        (atual.escudo || total.VT >= 9) &&
        (atual.espada || total.NT >= 9) &&
        (atual.capacete || total.JESUS >= 7)
      ),
  };
}

// ── Persistência ───────────────────────────────────────────────────

// Os pontos são calculados no banco (funções em supabase/).
// Cada função devolve o perfil atualizado, ou null se não deu para salvar.
async function chamarPerfil(funcao: string, args?: Record<string, unknown>): Promise<Perfil | null> {
  const { data, error } = await supabase.rpc(funcao, args);
  if (error) { console.error(funcao, error.message); return null; }
  return data as Perfil;
}

export const iniciarSessao = () => chamarPerfil("iniciar_sessao");
export const perderVida = () => chamarPerfil("perder_vida");
export const concluirMissao = (missaoId: string) => chamarPerfil("concluir_missao", { p_missao: missaoId });
export const concluirEtapa = (trilha: TrilhaId, capitulo: number, etapa: number, acertos: number) =>
  chamarPerfil("concluir_etapa", { p_trilha: trilha, p_capitulo: capitulo, p_etapa: etapa, p_acertos: acertos });

// Melhor resultado de cada etapa: chave "VT_1_0" (trilha, capítulo, etapa)
export async function carregarEtapas(userId: string): Promise<Record<string, number>> {
  const { data } = await supabase
    .from("etapas_concluidas")
    .select("trilha, capitulo_id, etapa, acertos")
    .eq("user_id", userId);
  return Object.fromEntries((data ?? []).map(e => [`${e.trilha}_${e.capitulo_id}_${e.etapa}`, e.acertos]));
}

// Missão já concluída hoje em qualquer aparelho
export async function carregarMissaoDoDia(userId: string): Promise<string | null> {
  const { data } = await supabase
    .from("missoes_diarias")
    .select("missao_id")
    .eq("user_id", userId)
    .eq("data", hojeBrasil())
    .eq("completa", true)
    .limit(1);
  return data?.[0]?.missao_id ?? null;
}

export async function carregarProgresso(userId: string) {
  const { data } = await supabase
    .from("progresso")
    .select("trilha, capitulo_id, completo, pontuacao")
    .eq("user_id", userId);
  return data ?? [];
}

export async function salvarAvatar(userId: string, avatar: Avatar): Promise<boolean> {
  const { error } = await supabase.from("perfis").update({ avatar }).eq("id", userId);
  return !error;
}

// ── Ranking & Admin ────────────────────────────────────────────────

export type PerfilRanking = Pick<Perfil, "id" | "nome" | "xp" | "talentos" | "sequencia" | "personagem_tipo" | "personagem_cor" | "avatar">;

export async function carregarRanking(limit = 50): Promise<PerfilRanking[]> {
  const { data } = await supabase
    .from("perfis")
    .select("id, nome, xp, talentos, sequencia, personagem_tipo, personagem_cor, avatar")
    .order("xp", { ascending: false })
    .limit(limit);
  return (data ?? []) as PerfilRanking[];
}

export type PerfilAdmin = Pick<Perfil, "id" | "nome" | "email" | "xp" | "talentos" | "sequencia" | "personagem_tipo" | "personagem_cor" | "criado_em">;

export async function carregarTodosPerfis(): Promise<PerfilAdmin[]> {
  const { data } = await supabase.rpc("admin_listar_perfis");
  return (data ?? []) as PerfilAdmin[];
}

// Zera perfil, progresso e missões do usuário
export async function resetarPerfilAdmin(userId: string): Promise<boolean> {
  const { error } = await supabase.rpc("admin_resetar_perfil", { p_id: userId });
  return !error;
}
