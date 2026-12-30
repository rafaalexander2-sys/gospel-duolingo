import type { TrilhaId } from "@/data";
import { createClient, isAuthRetryableFetchError, type AuthError } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigured = !!(url && key);

// Sem limite, uma rede ruim deixa o app esperando para sempre
const fetchComLimite: typeof fetch = async (entrada, opcoes) => {
  const corte = new AbortController();
  const relogio = setTimeout(() => corte.abort(), 12000);
  try { return await fetch(entrada, { ...opcoes, signal: corte.signal }); } finally { clearTimeout(relogio); }
};

// Lido antes de criar o cliente, que apaga o endereço depois de usar
const hash = typeof window === "undefined" ? "" : window.location.hash;
export const veioTrocarSenha = hash.includes("type=recovery");
export const linkVencido = hash.includes("error_code=");

const urlUsada = supabaseConfigured ? url : "https://placeholder.supabase.co";
const chaveSessao = `sb-${new URL(urlUsada).hostname.split(".")[0]}-auth-token`;

export const supabase = createClient(urlUsada, supabaseConfigured ? key : "placeholder-anon-key", {
  global: { fetch: fetchComLimite },
  auth: { storageKey: chaveSessao },
});

// Com a sessão vencida e sem rede, o Supabase insiste por até meio minuto. Quem espera na tela não pode esperar tanto.
export const comLimite = <T,>(espera: Promise<T>, ms: number, padrao: T): Promise<T> =>
  Promise.race([espera, new Promise<T>(ok => setTimeout(() => ok(padrao), ms))]);

const semRede = () => typeof navigator !== "undefined" && navigator.onLine === false;

export interface Sessao { estado: "ativa" | "nenhuma" | "rede"; id?: string }

export async function sessaoAtual(): Promise<Sessao> {
  const { data, error } = await supabase.auth.getSession();
  if (data.session) return { estado: "ativa", id: data.session.user.id };
  return { estado: error && (semRede() || isAuthRetryableFetchError(error)) ? "rede" : "nenhuma" };
}

// Sem internet o signOut demora, devolve erro e mantém a sessão, então ela é apagada à mão
let saida: Promise<boolean> = Promise.resolve(true);
export async function sairDaConta() {
  saida = supabase.auth.signOut({ scope: "local" }).then(r => !r.error, () => false);
  const saiu = await comLimite(saida, 3000, false);
  if (!saiu) try { localStorage.removeItem(chaveSessao); } catch { /* ignore */ }
}

// Uma saída lenta apaga, quando termina, a sessão que encontrar. Quem vai entrar espera por ela.
export const saidaTerminada = () => saida;

export function mensagemDeErro(error: AuthError): string {
  if (isAuthRetryableFetchError(error)) return "Sem conexão com a internet. Confira e tente de novo.";
  if (error.status === 429) return "Muitas tentativas seguidas. Espere alguns minutos e tente de novo.";
  switch (error.code) {
    case "invalid_credentials": return "Email ou senha incorretos.";
    case "email_not_confirmed": return "Falta confirmar seu email. Procure nossa mensagem na caixa de entrada ou no spam.";
    case "user_already_exists": case "email_exists": return "Esse email já tem conta. Volte e entre com a sua senha.";
    case "weak_password": return "Essa senha é fraca. Use uma mais longa, com letras e números.";
    case "same_password": return "A senha nova precisa ser diferente da antiga.";
    case "email_address_invalid": case "validation_failed": return "Esse email não parece certo. Confira se faltou alguma letra.";
    default: return "Não deu certo agora. Tente de novo em instantes.";
  }
}

export type Database = {
  public: {
    Tables: {
      perfis: {
        Row: Perfil;
        Insert: Omit<Perfil, "criado_em">;
        Update: Partial<Omit<Perfil, "id" | "criado_em">>;
      };
      progresso: {
        Row: Progresso;
        Insert: Omit<Progresso, "id" | "atualizado_em">;
        Update: Partial<Omit<Progresso, "id">>;
      };
    };
  };
};

export interface Perfil {
  id: string;
  nome: string;
  email: string;
  personagem_tipo: "peregrino" | "profeta" | "guerreiro" | "sabia";
  personagem_cor: string;
  avatar?: unknown; // lido só por avatarDoPerfil, que valida cada campo
  xp: number;
  talentos: number;
  sequencia: number;
  sequencia_max: number;
  sequencia_ultimo_dia: string | null;
  vidas: number;
  vidas_ultima_recarga: string;
  armadura: ArmaduraPecas;
  criado_em: string;
}

export interface ArmaduraPecas {
  calcados?: boolean;
  cinto?: boolean;
  escudo?: boolean;
  espada?: boolean;
  capacete?: boolean;
  couraca?: boolean;
}

export interface Progresso {
  id: string;
  user_id: string;
  trilha: TrilhaId;
  capitulo_id: string;
  completo: boolean;
  pontuacao: number;
  tentativas: number;
  atualizado_em: string;
}
