"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import type { Questao, Capitulo } from "@/types";
import { TRILHAS, historiaDaEtapa, prepararQuestao, montouCerto, type TrilhaId, type CapituloPronto } from "@/data";
import { Confete, Contador, CombinarPares, TelaHistoria, Estouro, Estrelas, Chama } from "@/components/Efeitos";
import { supabase, supabaseConfigured, type Sessao, sessaoAtual, comLimite, sairDaConta, saidaTerminada, mensagemDeErro, veioTrocarSenha, linkVencido, Perfil } from "@/lib/supabase";
import { enviarPendentes, guardarPendentes, lerPendentes, type Pendente } from "@/lib/pendencias";
import {
  VIDAS_MAX, XP_REPETICAO, PECAS_ARMADURA, ganhoDoQuiz,
  calcularVidasAtuais, minutosProxVida,
  descontarVida, hojeBrasil, iniciarSessao, perderVida,
  carregarProgresso, carregarEtapas, carregarRecorde, carregarMissoes, salvarAvatar, verificarArmaduraDesbloqueios,
  carregarRanking, carregarTodosPerfis, resetarPerfilAdmin,
  type PerfilRanking, type PerfilAdmin,
} from "@/lib/gameEngine";
import { PersonagemVivo, temDesenho, type Gesto } from "@/components/PersonagemVivo";
import { Caminho } from "@/components/Caminho";
import { Ico, type NomeIcone } from "@/components/Icones";
import { AvatarSvg, AvatarRosto, type Humor } from "@/components/Avatar";
import {
  avatarDoPerfil, nivelDe, manaDoNivel, tituloDoNivel,
  AVATARES_PRONTOS, PELES, CABELOS, CORES_CABELO, ROUPAS, CORES_ROUPA, DETALHES, COMPANHEIROS, TITULOS_NIVEL,
  type Avatar,
} from "@/lib/avatar";
import {
  sfxAcerto, sfxErro, sfxCapituloCompleto, sfxUnlock, sfxEstrela,
  sfxClick, sfxRevisao, sfxVidaPerdida, toggleBgm, isBgmAtivo,
} from "@/lib/sounds";

// ── Design tokens ─────────────────────────────────────────────────
const DS = {
  bg: "#FFFFFF", card: "#FFFFFF", white: "#FFFFFF",
  blue: "#1F62D8", blueDk: "#2F6BFF", blueLt: "#A9C6FF", blueTint: "#E8F1FF",
  sky: "#1F62D8", lav: "#6439BD", lavDk: "#7C4DE0", lavTint: "#F2ECFF",
  gold: "#FFC21A", goldDk: "#9A6200", tinta: "#4A2E00",
  success: "#146B3B", successBg: "#DDF6E8", warn: "#FFC21A",
  error: "#B3202F", errorBg: "#FFE9EB", errorBorda: "#FFA9B3", errorForte: "#D92F44",
  t0: "#2B3A55", t1: "#4A5874", t2: "#5A6680", t3: "#64718C",
  border: "#DEE4EE", borderLt: "#E9EDF4",
};

type Tela = "login" | "cadastro" | "criar_personagem" | "home" | "trilhas" | "nova_senha" | "perfil" | "jogo" | "resultado" | "armadura" | "ranking" | "missoes" | "admin" | "planos" | "sem_vidas";
const ID_DEMO = "demo";

function criarPerfilDemo(): Perfil {
  const agora = new Date().toISOString();
  const salvo = lerLocal<Partial<Perfil>>("gq_perfil_demo", {});
  return {
    id: ID_DEMO, nome: "Visitante", email: "",
    personagem_tipo: "peregrino", personagem_cor: "#15407a",
    avatar: lerLocal<unknown>("gq_avatar_demo", null),
    xp: Number(salvo.xp) || 0, talentos: Number(salvo.talentos) || 0, sequencia: 0, sequencia_max: 0, sequencia_ultimo_dia: null,
    vidas: VIDAS_MAX, vidas_ultima_recarga: agora, armadura: salvo.armadura ?? {}, criado_em: agora,
  };
}

// Visitante e cada conta guardam o que fica no aparelho em chaves separadas
const chaveLocal = (base: "gq_missoes" | "gq_recordes" | "gq_chama", perfilId: string) => `${base}_${perfilId}`;

// Etapas feitas por capítulo, a partir dos recordes de cada etapa
function contarEtapas(recordes: Record<string, number>, antigo: Record<string, number> = {}) {
  const total = { ...antigo };
  for (const chave of Object.keys(recordes)) {
    const corte = chave.lastIndexOf("_");
    const capitulo = chave.slice(0, corte);
    total[capitulo] = Math.max(total[capitulo] ?? 0, Number(chave.slice(corte + 1)) + 1);
  }
  return total;
}

const capitulosCompletos = (feitas: Record<string, number>) => (Object.keys(TRILHAS) as Trilha[]).flatMap(t =>
  TRILHAS[t].capitulos.filter(c => (feitas[`${t}_${c.id}`] ?? 0) >= c.etapas.length).map(c => `${t}_${c.id}`));

// Recordes do banco somados ao que ainda espera envio
function juntarPendentes(recordes: Record<string, number>, pendentes: Pendente[]) {
  const total = { ...recordes };
  for (const p of pendentes) if (p.tipo === "etapa") {
    const chave = `${p.trilha}_${p.capitulo}_${p.etapa}`;
    total[chave] = Math.max(total[chave] ?? 0, p.acertos);
  }
  return total;
}

// O que o visitante jogou, na ordem do caminho
function etapasDoVisitante(): Pendente[] {
  const recordes = lerLocal<Record<string, number>>(chaveLocal("gq_recordes", ID_DEMO), {});
  return (Object.keys(TRILHAS) as Trilha[]).flatMap(trilha => TRILHAS[trilha].capitulos.flatMap(c => c.etapas.flatMap((_, etapa) => {
    const acertos = recordes[`${trilha}_${c.id}_${etapa}`];
    return acertos === undefined ? [] : [{ tipo: "etapa" as const, trilha, capitulo: c.id, etapa, acertos: Math.min(acertos, c.etapas[etapa].length) }];
  })));
}

// Até 26/12/2026 parte do avanço e o diário ficavam só no aparelho, sem dizer de quem eram.
const DIA_DO_BANCO = "2026-12-26";

// Etapas da Criação e do Dilúvio feitas antes disso. Passam uma vez só para a primeira conta daquela época que abrir.
function avancoAntigo(p: Perfil): Record<string, number> {
  const chave = `gq_avanco_${p.id}`, antigo = lerLocal<Record<string, number> | null>("gq_etapas", null);
  if (antigo && p.criado_em.slice(0, 10) <= DIA_DO_BANCO) {
    gravarLocal(chave, Object.fromEntries(["VT_1", "VT_2"].filter(c => antigo[c] > 0).map(c => [c, antigo[c]])));
    apagarLocal("gq_etapas");
  }
  return lerLocal(chave, {});
}

// Diário do aparelho somado às missões que estão na conta
function juntarMissoes({ id, criado_em }: Perfil, daConta: { missaoId: string; data: string }[]): MissaoConcluida[] {
  const lista = lerLocal<MissaoConcluida[]>(chaveLocal("gq_missoes", id), []);
  // O diário antigo não dizia de quem era e o texto é pessoal. Só vai para a conta que já estava aberta neste aparelho,
  // e só o que ela confirma que fez.
  const antigas = lerLocal<string>("gq_missoes_dono", "") === id ? lerLocal<MissaoConcluida[]>("gq_missoes", []) : [];
  for (const m of daConta) {
    const mesma = (x: MissaoConcluida) => x.missaoId === m.missaoId && x.data === m.data;
    if (lista.some(mesma)) continue;
    lista.push(antigas.find(mesma) ?? { ...m, reflexao: "", xpGanho: MISSOES.find(x => x.id === m.missaoId)?.xp ?? 0 });
  }
  // As de antes do banco só vêm se nada indicar que outra pessoa também usou este aparelho
  const novas = antigas.filter(a => a.data >= DIA_DO_BANCO), velhas = antigas.filter(a => a.data < DIA_DO_BANCO);
  const daMesmaPessoa = novas.length > 0 && novas.every(a => daConta.some(m => m.missaoId === a.missaoId && m.data === a.data))
    && velhas.every(a => a.data >= criado_em.slice(0, 10));
  if (daMesmaPessoa) lista.push(...velhas);
  lista.sort((a, b) => a.data.localeCompare(b.data));
  gravarLocal(chaveLocal("gq_missoes", id), lista);
  if (antigas.length > 0) gravarLocal("gq_missoes", antigas.filter(a => !lista.includes(a)));
  return lista;
}

function lerLocal<T>(chave: string, padrao: T): T {
  try {
    const salvo = localStorage.getItem(chave);
    return salvo ? JSON.parse(salvo) as T : padrao;
  } catch { return padrao; }
}
function gravarLocal(chave: string, valor: unknown) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* ignore */ }
}

const apagarLocal = (...chaves: string[]) => { try { chaves.forEach(c => localStorage.removeItem(c)); } catch { /* ignore */ } };

const ADMIN_EMAILS = ["rafaalexander2@gmail.com", "santosaline2802@gmail.com"];
type Trilha = TrilhaId;
function sub(texto: string, nome: string) {
  return texto.replace(/\{nome\}/g, nome);
}

// ── Personagens ───────────────────────────────────────────────────
function Personagem({ nome, altura = 80 }: { nome: string; altura?: number }) {
  return <img src={`/personagens/${nome}.svg`} alt="" style={{ height: altura, width: "auto", maxWidth: "none", display: "block" }} />;
}

function Icone({ nome, size = 16 }: { nome: string; size?: number }) {
  return <img src={`/icones/${nome}.svg`} alt="" style={{ width: size, height: size, objectFit: "contain", display: "block", flexShrink: 0 }} />;
}

// Personagem bíblico que aparece no lugar do emoji do capítulo
const PERSONAGEM_DO_CAPITULO: Record<string, string> = {
  VT_2: "noe", VT_3: "jose", VT_4: "moises", VT_5: "moises", VT_7: "davi", VT_8: "elias", VT_9: "daniel",
  NT_10: "maria", NT_11: "joao_batista", NT_12: "jesus", NT_13: "jesus", NT_14: "pedro", NT_15: "jesus", NT_16: "jesus", NT_17: "pedro", NT_18: "paulo",
  JESUS_100: "maria", JESUS_101: "maria", JESUS_102: "pedro", JESUS_103: "jesus", JESUS_104: "jesus", JESUS_105: "jesus", JESUS_106: "jesus",
  HEROIS_201: "jose", HEROIS_202: "sansao", HEROIS_203: "samuel", HEROIS_204: "davi",
  HEROIS_205: "elias", HEROIS_206: "ester", HEROIS_207: "daniel", HEROIS_208: "jonas",
};

const personagemDo = (trilha: Trilha, cap: Capitulo): string | undefined =>
  PERSONAGEM_DO_CAPITULO[`${trilha}_${cap.id}`] ?? (cap.id > 300 ? cap.perguntas[0].personagem : undefined);

const sortear = <T,>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)];
const FRASES_ACERTO = ["Muito bem!", "Isso mesmo!", "Você sabe das coisas!", "Acertou!", "Mandou bem!"];
const FRASES_ERRO = ["Quase!", "Não foi dessa vez", "Essa enganou muita gente"];
const VERSICULOS_FINAIS = [
  { texto: "Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.", ref: "Salmos 119:105" },
  { texto: "O Senhor é o meu pastor; nada me faltará.", ref: "Salmos 23:1" },
  { texto: "Posso todas as coisas naquele que me fortalece.", ref: "Filipenses 4:13" },
  { texto: "Confia no Senhor de todo o teu coração.", ref: "Provérbios 3:5" },
  { texto: "Porque para Deus nada é impossível.", ref: "Lucas 1:37" },
];

const SETA = <Ico nome="voltar" size={26} cor="#8B97AD" />;
const TOPO: React.CSSProperties = { display: "flex", alignItems: "center", gap: 12 };
function Topo({ titulo, onVoltar, children }: { titulo: string; onVoltar?: () => void; children?: React.ReactNode }) {
  return (
    <div className="status-bar" style={TOPO}>
      {onVoltar && <button onClick={onVoltar} aria-label="Voltar" style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}>{SETA}</button>}
      <h1 style={{ fontSize: 20, fontWeight: 900, color: DS.t0 }}>{titulo}</h1>
      {children && <div style={{ marginLeft: "auto" }}>{children}</div>}
    </div>
  );
}

// O avatar da pessoa, com as peças da armadura que ela já conquistou
function AvatarDoPerfil({ perfil, altura }: { perfil: Perfil; altura: number }) {
  return <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={altura} />;
}

// ── Helpers de questão ────────────────────────────────────────────
function getEnunciado(q: Questao, nome: string): string {
  switch (q.tipo) {
    case "fato_fake":           return sub(q.afirmacao, nome);
    case "multipla_escolha":    return sub(q.enunciado, nome);
    case "completar_versiculo": return `${sub(q.versiculo, nome)}\n\n${q.referencia}`;
    case "quem_disse":          return `"${sub(q.frase, nome)}"`;
    case "onde_aconteceu":      return sub(q.evento, nome);
    case "qual_numero":         return sub(q.enunciado, nome);
    case "qual_livro":          return sub(q.enunciado, nome);
    case "personagem_misterio": return sub(q.pistas.slice(0, 2).join("\n\n"), nome);
    case "verdade_mito":        return sub(q.mito, nome);
    case "ordenar_eventos":     return sub(q.enunciado, nome);
    default: return "";
  }
}
function respostaEmTexto(q: Questao): string {
  switch (q.tipo) {
    case "ordenar_eventos": return q.ordemCorreta.map((i, n) => `${n + 1}. ${q.eventos[i]}`).join("  ");
    case "montar_versiculo": return q.versiculo;
    case "combinar_pares": return q.pares.map(p => p.join(": ")).join(". ");
    default: return getOpcoes(q)[getCorreta(q)];
  }
}
function getTitulo(q: Questao): string {
  const map: Record<string, string> = {
    fato_fake: "Fato ou Fake?", verdade_mito: "Verdade ou Mito?",
    multipla_escolha: "Escolha a certa", completar_versiculo: "Complete o versículo",
    quem_disse: "Quem disse isso?", onde_aconteceu: "Onde aconteceu?",
    qual_numero: "Qual é o número?", qual_livro: "Em qual livro?",
    personagem_misterio: "Quem sou eu?", ordenar_eventos: "Toque na ordem certa",
    montar_versiculo: "Monte o versículo", combinar_pares: "Forme os pares",
  };
  return map[q.tipo] ?? "Responda";
}
function getOpcoes(q: Questao): string[] {
  switch (q.tipo) {
    case "fato_fake":    return ["É fato", "É fake"];
    case "verdade_mito": return ["É verdade", "É mito"];
    case "multipla_escolha": return q.opcoes;
    case "completar_versiculo": return q.opcoes;
    case "quem_disse":   return q.opcoes;
    case "onde_aconteceu": return q.opcoes;
    case "qual_numero":  return q.opcoes;
    case "qual_livro":   return q.opcoes;
    case "personagem_misterio": return q.opcoes;
    case "ordenar_eventos": return q.eventos;
    case "montar_versiculo": return q.pecas ?? [];
    default: return [];
  }
}
function getCorreta(q: Questao): number {
  switch (q.tipo) {
    case "fato_fake":    return q.fato ? 0 : 1;
    case "verdade_mito": return q.fato ? 0 : 1;
    case "multipla_escolha": return q.resposta;
    case "completar_versiculo": return q.resposta;
    case "quem_disse":   return q.resposta;
    case "onde_aconteceu": return q.resposta;
    case "qual_numero":  return q.resposta;
    case "qual_livro":   return q.resposta;
    case "personagem_misterio": return q.resposta;
    case "ordenar_eventos": return q.ordemCorreta[0];
    default: return 0;
  }
}

// ── Entrar, criar conta e senha nova ──────────────────────────────
const LINK: React.CSSProperties = { width: "100%", padding: "14px 0 0", fontSize: 14, fontWeight: 700, background: "none", border: "none", color: DS.t2, cursor: "pointer" };

function Campo({ rotulo, tipo, valor, onMudar, auto, dica }: { rotulo: string; tipo: string; valor: string; onMudar: (v: string) => void; auto: string; dica: string }) {
  return (
    <label style={{ display: "block", fontSize: 14, fontWeight: 700, color: DS.t1, marginBottom: 14 }}>
      <span style={{ display: "block", marginBottom: 6 }}>{rotulo}</span>
      <input type={tipo} value={valor} onChange={e => onMudar(e.target.value)} autoComplete={auto} placeholder={dica} className="input-verbum" />
    </label>
  );
}

function Recado({ texto, bom }: { texto: string; bom?: boolean }) {
  return texto && (
    <p role={bom ? "status" : "alert"} style={{ background: bom ? DS.successBg : DS.errorBg, borderRadius: 10, padding: "11px 13px", marginBottom: 14, color: bom ? DS.success : DS.error, fontSize: 14, fontWeight: 700, lineHeight: 1.45 }}>{texto}</p>
  );
}

function Formulario({ aoEnviar, children }: { aoEnviar: () => void; children: React.ReactNode }) {
  return <form noValidate className="card-verbum" style={{ padding: "26px 22px" }} onSubmit={e => { e.preventDefault(); aoEnviar(); }}>{children}</form>;
}

const FOLHA: React.CSSProperties = { position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center", padding: "20px", overflowY: "auto" };
const ENTRAR_DEPOIS = "Sua conta está certa, mas não consegui carregar seu progresso. Confira a internet e tente de novo.";

function TelaLogin({ recado, onLogin, onCadastro, onVisitante }: { recado: string; onLogin: () => Promise<boolean>; onCadastro: () => void; onVisitante: () => void }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(recado);
  const [enviado, setEnviado] = useState("");
  const [esqueci, setEsqueci] = useState(false);
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (!email.trim() || !senha) { setErro("Preencha email e senha."); return; }
    setCarregando(true); setErro(""); setEnviado("");
    await saidaTerminada();
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
    if (error) setErro(mensagemDeErro(error));
    else if (!(await onLogin())) setErro(ENTRAR_DEPOIS);
    setCarregando(false);
  }

  async function pedirSenha() {
    if (!email.trim()) { setErro("Escreva o email da sua conta."); return; }
    setCarregando(true); setErro(""); setEnviado("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
    if (error) setErro(mensagemDeErro(error));
    else setEnviado(`Se existir uma conta com ${email.trim()}, o link para criar uma senha nova chega em alguns minutos. Olhe também o spam.`);
    setCarregando(false);
  }

  return (
    <div style={FOLHA}>
      <main style={{ width: "100%", maxWidth: "400px", margin: "auto 0" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 0, margin: "0 -10px 12px" }}>
            <PersonagemVivo nome="davi" largura={104} />
            <PersonagemVivo nome="jesus" largura={138} gesto="acena" />
            <PersonagemVivo nome="ester" largura={104} />
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: "900", color: DS.blueDk, letterSpacing: "-0.03em", lineHeight: 1 }}>Discypulo</h1>
          <p style={{ color: DS.t2, fontSize: "16px", fontWeight: 700, marginTop: "6px" }}>Uma jornada pela Palavra de Deus</p>
        </div>

        <Formulario aoEnviar={esqueci ? pedirSenha : entrar}>
          <h2 style={{ fontSize: 19, fontWeight: 900, color: DS.t0, marginBottom: 18, textAlign: "center" }}>{esqueci ? "Criar uma senha nova" : "Entrar"}</h2>
          <Recado texto={erro} />
          <Recado texto={enviado} bom />
          <Campo rotulo="E-mail" tipo="email" valor={email} onMudar={setEmail} auto="email" dica="seu@email.com" />
          {!esqueci && <Campo rotulo="Senha" tipo="password" valor={senha} onMudar={setSenha} auto="current-password" dica="••••••••" />}
          <button type="submit" disabled={carregando} className="btn-primary" style={{ width: "100%", padding: 14, fontSize: 16, margin: "6px 0 14px" }}>
            {esqueci ? (carregando ? "Enviando..." : "Receber link por email") : carregando ? "Entrando..." : "Entrar"}
          </button>
          {!esqueci && <button type="button" onClick={onCadastro} className="btn-outline" style={{ width: "100%", padding: 13, fontSize: 15 }}>Criar conta grátis</button>}
          <button type="button" onClick={() => { setEsqueci(!esqueci); setErro(""); setEnviado(""); }} style={{ ...LINK, color: DS.blue }}>{esqueci ? "Voltar para entrar" : "Esqueci minha senha"}</button>
          {!esqueci && <button type="button" onClick={onVisitante} style={LINK}>Continuar como visitante</button>}
        </Formulario>
      </main>
    </div>
  );
}

function TelaCadastro({ onCadastrado, onVoltar }: { onCadastrado: () => Promise<boolean>; onVoltar: () => void }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha) { setErro("Preencha todos os campos."); return; }
    if (senha.length < 6) { setErro("A senha precisa ter pelo menos 6 caracteres."); return; }
    setCarregando(true); setErro("");
    await saidaTerminada();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(), password: senha,
      options: { data: { nome: nome.trim() }, emailRedirectTo: window.location.origin },
    });
    if (error) setErro(mensagemDeErro(error));
    // Com a confirmação de email ligada, o Supabase responde assim quando o email já tem conta
    else if (!data.session && data.user?.identities?.length === 0) setErro("Esse email já tem conta. Volte e entre com a sua senha.");
    else {
      gravarLocal("gq_novo_usuario", 1);
      if (!data.session) setConfirmar(email.trim());
      else if (!(await onCadastrado())) setErro(ENTRAR_DEPOIS);
    }
    setCarregando(false);
  }

  return (
    <div style={FOLHA}>
      <main style={{ width: "100%", maxWidth: "400px", margin: "auto 0" }}>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 900, color: DS.t0, letterSpacing: "-0.03em" }}>{confirmar ? "Falta só um passo" : "Criar conta"}</h1>
          <p style={{ fontSize: "15px", color: DS.t2, marginTop: "4px" }}>{confirmar ? "Confirme que o email é seu" : "Comece sua jornada bíblica hoje"}</p>
        </div>
        {confirmar ? (
          <div className="card-verbum" style={{ padding: "26px 22px" }}>
            <Recado bom texto={`Enviamos um email para ${confirmar}. Toque no link que está nele para confirmar sua conta. Se não achar, olhe o spam.`} />
            <button onClick={onVoltar} className="btn-primary" style={{ width: "100%", padding: 14, fontSize: 16 }}>Já confirmei, entrar</button>
          </div>
        ) : (
          <Formulario aoEnviar={cadastrar}>
            <Recado texto={erro} />
            <Campo rotulo="Nome" tipo="text" valor={nome} onMudar={setNome} auto="name" dica="Seu nome na jornada" />
            <Campo rotulo="E-mail" tipo="email" valor={email} onMudar={setEmail} auto="email" dica="seu@email.com" />
            <Campo rotulo="Senha" tipo="password" valor={senha} onMudar={setSenha} auto="new-password" dica="Mínimo 6 caracteres" />
            <button type="submit" disabled={carregando} className="btn-primary" style={{ width: "100%", padding: 14, fontSize: 16, margin: "6px 0 14px" }}>{carregando ? "Criando conta..." : "Criar conta"}</button>
            <button type="button" onClick={onVoltar} className="btn-outline" style={{ width: "100%", padding: 13, fontSize: 15 }}>Voltar</button>
          </Formulario>
        )}
      </main>
    </div>
  );
}

// Aberta pelo link do email de "Esqueci minha senha"
function TelaNovaSenha({ onPronto }: { onPronto: () => Promise<boolean> }) {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function salvar() {
    if (senha.length < 6) { setErro("A senha precisa ter pelo menos 6 caracteres."); return; }
    setCarregando(true); setErro("");
    const { error } = await supabase.auth.updateUser({ password: senha });
    // Repetir com a mesma senha depois de uma falha ao abrir a conta não é erro
    if (error && error.code !== "same_password") setErro(mensagemDeErro(error));
    else if (!(await onPronto())) setErro("Senha salva, mas não consegui abrir sua conta. Confira a internet e toque de novo.");
    setCarregando(false);
  }

  return (
    <div style={FOLHA}>
      <main style={{ width: "100%", maxWidth: 400, margin: "auto 0" }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: DS.t0, textAlign: "center", marginBottom: 20 }}>Crie sua senha nova</h1>
        <Formulario aoEnviar={salvar}>
          <Recado texto={erro} />
          <Campo rotulo="Senha nova" tipo="password" valor={senha} onMudar={setSenha} auto="new-password" dica="Mínimo 6 caracteres" />
          <button type="submit" disabled={carregando} className="btn-primary" style={{ width: "100%", padding: 14, fontSize: 16, marginTop: 6 }}>{carregando ? "Salvando..." : "Salvar e entrar"}</button>
        </Formulario>
      </main>
    </div>
  );
}

// Enquanto a conta abre, e quando ela não abre
function TelaAbrindo({ falhou, onTentar, onSair }: { falhou: boolean; onTentar: () => void; onSair: () => void }) {
  return (
    <div style={{ ...FOLHA, textAlign: "center" }}>
      <main role="status" style={{ width: "100%", maxWidth: 360, margin: "auto 0" }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, color: DS.blueDk, letterSpacing: "-0.03em", marginBottom: 14 }}>Discypulo</h1>
        {falhou ? <>
          <div style={{ display: "flex", justifyContent: "center" }}><PersonagemVivo nome="jonas" gesto="triste" largura={150} /></div>
          <h2 style={{ fontSize: 23, fontWeight: 900, color: DS.t0, margin: "10px 0 8px" }}>Sem conexão</h2>
          <p style={{ fontSize: 16, fontWeight: 700, color: DS.t1, lineHeight: 1.45, marginBottom: 22 }}>Não consegui carregar sua conta. Seu progresso está guardado, é só a internet voltar.</p>
          <button onClick={onTentar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17 }}>Tentar de novo</button>
          <button onClick={onSair} style={LINK}>Entrar com outra conta</button>
        </> : <p style={{ fontSize: 16, fontWeight: 700, color: DS.t2 }}>Carregando...</p>}
      </main>
    </div>
  );
}

// ── Tela CRIAR PERSONAGEM ─────────────────────────────────────────
const ABAS_AVATAR = ["Prontos", "Pele", "Cabelo", "Roupa", "Detalhes", "Companheiro"] as const;

function TelaCriarPersonagem({ perfil, onConcluir, onVoltar }: {
  perfil: Perfil;
  onConcluir: (avatar: Avatar, salvou: boolean) => void;
  onVoltar?: () => void;
}) {
  const [avatar, setAvatar] = useState<Avatar>(() => avatarDoPerfil(perfil));
  const [aba, setAba] = useState<typeof ABAS_AVATAR[number]>("Prontos");
  const [carregando, setCarregando] = useState(false);
  const nivel = nivelDe(perfil.xp);
  const temArmadura = nivel >= 20 || Object.values(perfil.armadura).some(Boolean);
  const mudar = (parte: Partial<Avatar>) => setAvatar(a => ({ ...a, ...parte }));

  async function confirmar() {
    setCarregando(true);
    let salvou = true;
    if (perfil.id === ID_DEMO) gravarLocal("gq_avatar_demo", avatar);
    else salvou = await salvarAvatar(perfil.id, avatar);
    apagarLocal("gq_novo_usuario");
    onConcluir(avatar, salvou);
  }

  // Miniaturas sem armadura, para a peça escolhida ficar visível
  const miniatura = (parte: Partial<Avatar>, rosto = false) =>
    <AvatarSvg avatar={{ ...avatar, ...parte, usarArmadura: false }} altura={rosto ? 68 : 92} rosto={rosto} />;

  const cores = <T extends string>(lista: readonly { id: T; hex: string; nome?: string }[], atual: T, escolher: (id: T) => void) => (
    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", padding: "4px 0" }}>
      {lista.map(c => (
        <button key={c.id} className="opcao-cor" aria-pressed={atual === c.id} aria-label={c.nome ?? `Tom ${c.id}`}
          onClick={() => escolher(c.id)} style={{ background: c.hex }} />
      ))}
    </div>
  );
  const grade: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" };
  const legenda = (texto: string) => <p style={{ fontSize: "13px", fontWeight: 700, color: DS.t1, margin: "18px 0 12px" }}>{texto}</p>;

  return (
    <div className="editor" style={{ position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center" }}>
      <main style={{ width: "100%", maxWidth: "450px", display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "14px 16px 6px", minHeight: "52px" }}>
          {onVoltar && (
            <button onClick={onVoltar} aria-label="Voltar" style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", color: "var(--text-2)" }}>
              {SETA}
            </button>
          )}
          <h1 style={{ fontSize: "20px", fontWeight: 900, color: DS.t0, letterSpacing: "-0.01em" }}>{onVoltar ? "Seu avatar" : "Crie seu avatar"}</h1>
        </div>

        <div className="editor-avatar" style={{ margin: "0 16px", padding: "12px 0 10px", borderRadius: "var(--r-xl)", background: DS.blueTint, display: "flex", justifyContent: "center", alignItems: "flex-end", flexShrink: 0 }}>
          <AvatarSvg avatar={avatar} armadura={perfil.armadura} nivel={nivel} altura={210} />
          {avatar.companheiro && <img src={`/companheiros/${avatar.companheiro}.svg`} alt="" style={{ width: 76, height: 76, objectFit: "contain", marginBottom: 4 }} />}
        </div>

        <div role="tablist" style={{ display: "flex", gap: "6px", overflowX: "auto", padding: "14px 16px 10px", flexShrink: 0 }}>
          {ABAS_AVATAR.map(nome => (
            <button key={nome} role="tab" aria-selected={aba === nome} onClick={() => setAba(nome)} style={{
              padding: "9px 14px", borderRadius: "9999px", border: "none", cursor: "pointer", flexShrink: 0,
              fontSize: "13px", fontWeight: 700,
              background: aba === nome ? DS.blueDk : DS.borderLt, color: aba === nome ? "#FFFFFF" : DS.t1,
            }}>{nome}</button>
          ))}
        </div>

        <div className="editor-opcoes" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "4px 16px 20px" }}>
          {aba === "Prontos" && (
            <div style={{ ...grade, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              {AVATARES_PRONTOS.map((a, i) => (
                <button key={i} className="opcao-avatar" aria-label={`Avatar ${i + 1}`}
                  aria-pressed={a.cabelo === avatar.cabelo && a.corRoupa === avatar.corRoupa && a.pele === avatar.pele && a.corCabelo === avatar.corCabelo}
                  onClick={() => mudar({ ...a, companheiro: avatar.companheiro, usarArmadura: avatar.usarArmadura })}>
                  <AvatarSvg avatar={a} altura={96} />
                </button>
              ))}
            </div>
          )}

          {aba === "Pele" && cores(PELES, avatar.pele, pele => mudar({ pele }))}

          {aba === "Cabelo" && <>
            {cores(CORES_CABELO, avatar.corCabelo, corCabelo => mudar({ corCabelo }))}
            <div style={{ ...grade, marginTop: "16px" }}>
              {CABELOS.map(c => (
                <button key={c.id} className="opcao-avatar" aria-pressed={avatar.cabelo === c.id} onClick={() => mudar({ cabelo: c.id })}>
                  {miniatura({ cabelo: c.id }, true)}{c.nome}
                </button>
              ))}
            </div>
          </>}

          {aba === "Roupa" && <>
            {cores(CORES_ROUPA, avatar.corRoupa, corRoupa => mudar({ corRoupa }))}
            <div style={{ ...grade, gridTemplateColumns: "repeat(4, minmax(0, 1fr))", marginTop: "16px" }}>
              {ROUPAS.map(r => (
                <button key={r.id} className="opcao-avatar" aria-pressed={avatar.roupa === r.id} onClick={() => mudar({ roupa: r.id })}>
                  {miniatura({ roupa: r.id, detalhes: [] })}{r.nome}
                </button>
              ))}
            </div>
            {temArmadura && <>
              {legenda("Armadura de Deus")}
              <button className="opcao-avatar" style={{ width: "100%", padding: "14px", fontSize: "13px" }} aria-pressed={avatar.usarArmadura}
                onClick={() => mudar({ usarArmadura: !avatar.usarArmadura })}>
                {avatar.usarArmadura ? "Vestindo as peças conquistadas" : "Vestir as peças conquistadas"}
              </button>
            </>}
          </>}

          {aba === "Detalhes" && (
            <div style={grade}>
              {DETALHES.map(d => {
                const ativo = avatar.detalhes.includes(d.id);
                return (
                  <button key={d.id} className="opcao-avatar" aria-pressed={ativo}
                    onClick={() => mudar({ detalhes: ativo ? avatar.detalhes.filter(x => x !== d.id) : [...avatar.detalhes, d.id] })}>
                    {miniatura({ detalhes: [d.id] })}{d.nome}
                  </button>
                );
              })}
            </div>
          )}

          {aba === "Companheiro" && (
            <div style={grade}>
              {COMPANHEIROS.map(c => (
                <button key={c.id} className="opcao-avatar" aria-pressed={avatar.companheiro === c.id}
                  onClick={() => mudar({ companheiro: avatar.companheiro === c.id ? null : c.id })}>
                  <img src={`/companheiros/${c.id}.svg`} alt="" style={{ width: 72, height: 72, objectFit: "contain" }} />{c.nome}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="editor-rodape" style={{ padding: "12px 16px 24px", borderTop: `1px solid ${DS.borderLt}`, flexShrink: 0, background: DS.bg }}>
          <button onClick={confirmar} disabled={carregando} className="btn-primary" style={{ width: "100%", padding: "15px", fontSize: "15px" }}>
            {carregando ? "Salvando..." : onVoltar ? "Salvar avatar" : "Começar a jornada"}
          </button>
        </div>
      </main>
    </div>
  );
}

// ── Tela ARMADURA ─────────────────────────────────────────────────
function TelaArmadura({ perfil }: { perfil: Perfil }) {
  const pecasUnlocked = perfil.armadura;
  const totalPecas = Object.values(pecasUnlocked).filter(Boolean).length;

  return (
    <div className="coluna" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      {/* Header */}
      <Topo titulo="Armadura de Deus"><span className="badge badge-blue">{totalPecas} de 6 peças</span></Topo>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 120px" }}>
        {/* Personagem + stats */}
        <div className="card-verbum" style={{ padding: "20px", marginBottom: "16px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}><AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={190} humor="calmo" /></div>
          <div style={{ fontSize: "18px", fontWeight: "700", color: DS.t0, marginTop: "8px" }}>{perfil.nome}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "12px" }}>
            {[
              { icon: <Icone nome="mana" size={24} />, val: perfil.xp.toLocaleString(), label: "Maná" },
              { icon: <Icone nome="talento" size={24} />, val: perfil.talentos, label: "Talentos" },
              { icon: <Ico nome="chama" size={24} />, val: perfil.sequencia, label: "Dias" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "18px", height: "26px", display: "flex", justifyContent: "center", alignItems: "center" }}>{s.icon}</div>
                <div style={{ fontSize: "15px", fontWeight: "700", color: DS.t0 }}>{s.val}</div>
                <div style={{ fontSize: "13px", color: DS.t2 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "14px" }}>
            <div style={{ fontSize: "13px", color: DS.t2, marginBottom: "6px" }}>{totalPecas}/6 peças</div>
            <div className="xp-track">
              <div className="xp-fill" style={{ width: `${(totalPecas / 6) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Versículo */}
        <div style={{ textAlign: "center", padding: "12px 20px", marginBottom: "16px" }}>
          <p style={{ fontStyle: "italic", color: DS.t1, fontSize: "13px", lineHeight: 1.6, fontFamily: "var(--font-verse)" }}>
            "Revesti-vos de toda a armadura de Deus, para que possais estar firmes contra as ciladas do diabo."
          </p>
          <span style={{ fontSize: "13px", color: DS.blue }}>Efésios 6:11</span>
        </div>

        {/* Peças */}
        {PECAS_ARMADURA.map(peca => {
          const desbloqueada = !!pecasUnlocked[peca.id];
          return (
            <div key={peca.id} className="card-verbum" style={{
              padding: "14px 16px", marginBottom: "10px", display: "flex", gap: "14px", alignItems: "flex-start",
            }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "14px", flexShrink: 0,
                background: DS.blueTint, border: `1.5px solid ${desbloqueada ? DS.gold : DS.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                filter: desbloqueada ? "none" : "grayscale(1) opacity(0.45)",
              }}>
                <Icone nome={peca.id} size={32} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: DS.t0 }}>{peca.nome}</span>
                  <span style={{ fontSize: "13px", color: DS.blue }}>{peca.referencia}</span>
                </div>
                <p style={{ fontSize: "13px", color: DS.t1, marginTop: "4px", lineHeight: 1.4 }}>{peca.descricao}</p>
                <p style={{ fontSize: "13px", color: desbloqueada ? DS.success : DS.t2, marginTop: "4px", fontWeight: "600" }}>
                  {desbloqueada ? "Conquistada. Seu avatar já está usando." : peca.condicao}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Missões Diárias ───────────────────────────────────────────────
interface Missao {
  id: string;
  titulo: string;
  descricao: string;
  devocional: string;
  versiculo: string;
  referencia: string;
  xp: number;
  talentos: number;
}
interface MissaoConcluida {
  missaoId: string;
  data: string; // "YYYY-MM-DD"
  reflexao: string;
  xpGanho: number;
}

const MISSOES: Missao[] = [
  { id:"m1", titulo:"Perdoar Alguém", descricao:"Perdoe alguém que te magoou, de coração, sem guardar rancor.", devocional:"Perdoar não é fraqueza, é um ato de fé. Quando escolhemos perdoar, seguimos o exemplo de Cristo, que nos perdoou mesmo quando não merecíamos. O rancor aprisiona, mas o perdão liberta.", versiculo:"Sede bondosos uns para com os outros, compassivos, perdoando-vos mutuamente, assim como Deus vos perdoou em Cristo.", referencia:"Efésios 4:32", xp:80, talentos:15 },
  { id:"m2", titulo:"Ajudar uma Pessoa", descricao:"Ofereça ajuda concreta a alguém hoje, sem esperar nada em troca.", devocional:"O amor cristão se prova em ações. Servir ao próximo é servir a Cristo. Uma mão estendida pode mudar o dia, ou a vida, de alguém.", versiculo:"Cada um cuide, não somente dos seus próprios interesses, mas também dos interesses dos outros.", referencia:"Filipenses 2:4", xp:70, talentos:12 },
  { id:"m3", titulo:"Ler a Bíblia por 20 min", descricao:"Reserve 20 minutos de silêncio para ler e meditar na Palavra de Deus.", devocional:"A Bíblia não é apenas um livro, é o pão do espírito. Cada versículo lido com atenção transforma nossa mente e fortalece nossa fé contra as dificuldades do dia.", versiculo:"Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.", referencia:"Salmos 119:105", xp:60, talentos:10 },
  { id:"m4", titulo:"Fazer uma Doação", descricao:"Doe algo de valor, dinheiro, roupa, comida, a quem precisa.", devocional:"A generosidade é o antídoto para a ganância. Quando damos, declaramos que nossa confiança está em Deus e não nas posses. O que damos ao próximo, damos ao Senhor.", versiculo:"Quem é generoso para com o pobre empresta ao Senhor, e ele o recompensará.", referencia:"Provérbios 19:17", xp:90, talentos:20 },
  { id:"m5", titulo:"Orar por Alguém Publicamente", descricao:"Ore em voz alta por alguém na presença de outras pessoas hoje.", devocional:"Orar pelo outro na frente de testemunhas declara publicamente nossa dependência de Deus e nosso amor pelo próximo. Não é vaidade, é coragem espiritual.", versiculo:"Orai uns pelos outros, para que sareis. A oração do justo é poderosa e eficaz.", referencia:"Tiago 5:16", xp:100, talentos:20 },
  { id:"m6", titulo:"Compartilhar o Evangelho", descricao:"Fale sobre Jesus com alguém que ainda não o conhece.", devocional:"A boa notícia é boa demais para guardar. Cada cristão é chamado a ser embaixador de Cristo. Não precisamos de palavras perfeitas, apenas de coração disposto.", versiculo:"Portanto ide e fazei discípulos de todas as nações.", referencia:"Mateus 28:19", xp:120, talentos:25 },
  { id:"m7", titulo:"Convidar para um Café", descricao:"Convide alguém para um café e ouça sua história com atenção.", devocional:"Jesus construiu relacionamentos à mesa. Um café simples pode abrir portas que sermões não abrem. Mostrar interesse genuíno pelo outro é uma forma de amor.", versiculo:"Praticai a hospitalidade uns para com os outros, sem murmurar.", referencia:"1 Pedro 4:9", xp:60, talentos:10 },
  { id:"m8", titulo:"Convidar para a Igreja", descricao:"Convide alguém novo para participar do culto ou célula com você.", devocional:"A Igreja é a família de Deus, e toda família cresce quando novos membros são acolhidos. Seu convite pode ser a virada na história de alguém.", versiculo:"Não deixemos de nos reunir, como é costume de alguns, mas que um encoraje ao outro.", referencia:"Hebreus 10:25", xp:100, talentos:20 },
  { id:"m9", titulo:"Boa Ação Anônima", descricao:"Faça uma boa ação sem que ninguém saiba que foi você.", devocional:"A recompensa mais pura vem do que fazemos quando ninguém está vendo. Agir sem reconhecimento é o grau mais alto da generosidade cristã.", versiculo:"Não saiba a tua mão esquerda o que faz a tua mão direita.", referencia:"Mateus 6:3", xp:80, talentos:15 },
  { id:"m10", titulo:"Dar uma Bíblia de Presente", descricao:"Presenteie alguém com uma Bíblia ou compartilhe um texto bíblico.", devocional:"Nenhum presente tem valor eterno maior que a Palavra de Deus. Uma Bíblia entregue no momento certo pode plantar uma semente que dura para sempre.", versiculo:"A palavra de Deus é viva, e eficaz, e mais afiada do que qualquer espada de dois gumes.", referencia:"Hebreus 4:12", xp:90, talentos:18 },
  { id:"m11", titulo:"Escrever uma Carta de Gratidão", descricao:"Escreva uma carta ou mensagem agradecendo alguém que impactou sua vida.", devocional:"A gratidão transforma quem a expressa tanto quanto quem a recebe. Reconhecer a bondade nos outros é reconhecer a mão de Deus agindo através deles.", versiculo:"Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.", referencia:"1 Tessalonicenses 5:18", xp:70, talentos:12 },
  { id:"m12", titulo:"Jejum e Oração", descricao:"Faça um jejum (de comida ou de redes sociais) e dedique esse tempo à oração.", devocional:"O jejum não muda Deus, nos muda. Quando silenciamos os apetites do corpo, aguçamos os do espírito. É um ato de rendição que posiciona nossa alma para ouvir.", versiculo:"Quando jejuardes, não ponhais cara triste como os hipócritas.", referencia:"Mateus 6:16", xp:110, talentos:22 },
  { id:"m13", titulo:"Visitar o Solitário", descricao:"Visite ou ligue para alguém que está sozinho, idoso, doente, amigo distante.", devocional:"Solidão é uma das maiores dores humanas. Sua presença pode ser o instrumento de cura que Deus escolheu usar hoje. Não subestime o poder de simplesmente aparecer.", versiculo:"Religião pura e sem mácula é esta: visitar os órfãos e as viúvas nas suas tribulações.", referencia:"Tiago 1:27", xp:90, talentos:18 },
  { id:"m14", titulo:"Palavra de Encorajamento", descricao:"Diga ou escreva uma palavra de encorajamento genuíno para alguém hoje.", devocional:"As palavras têm poder de vida e de morte. Um elogio sincero, uma afirmação no momento certo, pode reacender a chama de alguém que está prestes a desistir.", versiculo:"Portanto, encorajai-vos uns aos outros e edificai-vos uns aos outros.", referencia:"1 Tessalonicenses 5:11", xp:60, talentos:10 },
  { id:"m15", titulo:"Pagar pelo Próximo", descricao:"Pague o almoço, café ou conta de alguém de surpresa hoje.", devocional:"Pequenos gestos financeiros carregam uma mensagem poderosa: você foi visto, você importa. Cristo nos viu quando ninguém nos via. Podemos passar isso adiante.", versiculo:"Servi-vos uns aos outros por amor.", referencia:"Gálatas 5:13", xp:80, talentos:15 },
  { id:"m16", titulo:"Ligar para Quem Faz Tempo", descricao:"Ligue para alguém com quem não fala há meses. Só para saber como está.", devocional:"Relacionamentos precisam de atenção para sobreviver. Uma ligação inesperada pode reconstruir pontes que pareciam irreparáveis. Deus nos chama para restaurar laços.", versiculo:"O amigo ama em todo tempo, e como irmão se mostra na adversidade.", referencia:"Provérbios 17:17", xp:65, talentos:10 },
  { id:"m17", titulo:"Agradecer por 5 Bênçãos", descricao:"Liste 5 bênçãos específicas hoje e agradeça a Deus por cada uma.", devocional:"Gratidão é um exercício espiritual que recalibra nossa visão. Quando focamos no que temos em vez do que falta, nossa perspectiva muda e nossa fé cresce.", versiculo:"Bom é render graças ao Senhor e cantar louvores ao Teu nome, ó Altíssimo.", referencia:"Salmos 92:1", xp:50, talentos:8 },
  { id:"m18", titulo:"Reconciliar-se com Alguém", descricao:"Dê o primeiro passo para restaurar um relacionamento rompido.", devocional:"A reconciliação exige humildade, e a humildade é a postura do discípulo de Cristo. Ir primeiro, mesmo sem ter errado, é o caminho que Jesus traçou.", versiculo:"Se, pois, trouxeres a tua oferta ao altar e ali te lembrares que teu irmão tem alguma coisa contra ti... primeiro reconcilia-te com teu irmão.", referencia:"Mateus 5:23-24", xp:120, talentos:25 },
  { id:"m19", titulo:"Cantar um Louvor", descricao:"Cante ou toque um louvor, sozinho, com alguém ou numa reunião.", devocional:"O louvor não é só música, é uma declaração de fé. Quando louvamos em meio às dificuldades, estamos dizendo que Deus é maior do que nossos problemas.", versiculo:"Cantai ao Senhor um cântico novo; cantai ao Senhor toda a terra.", referencia:"Salmos 96:1", xp:55, talentos:8 },
  { id:"m20", titulo:"Memorizar um Versículo", descricao:"Escolha um versículo e o memorize até o fim do dia.", devocional:"A Palavra guardada no coração é a arma mais poderosa contra a tentação, a dúvida e o desânimo. Jesus usou versículos contra Satanás no deserto.", versiculo:"Guardo no coração as Tuas palavras para não pecar contra Ti.", referencia:"Salmos 119:11", xp:75, talentos:12 },
  { id:"m21", titulo:"Servir na Comunidade", descricao:"Voluntarie-se em algo: limpeza, cozinha, atendimento, qualquer serviço.", devocional:"Jesus lavou os pés de seus discípulos, o ato mais humilde de um Rei. Servir sem título ou reconhecimento é um dos sinais mais claros de transformação pelo Evangelho.", versiculo:"O maior entre vós será o vosso servo.", referencia:"Mateus 23:11", xp:100, talentos:20 },
  { id:"m22", titulo:"Silêncio e Meditação", descricao:"Passe 15 minutos em silêncio total, sem celular, só ouvindo Deus.", devocional:"Num mundo cheio de barulho, o silêncio é revolucionário. É no silêncio que Deus fala em voz mansa e delicada. Aprender a ouvir é a disciplina mais necessária do discípulo.", versiculo:"Aquietai-vos e sabei que eu sou Deus.", referencia:"Salmos 46:10", xp:65, talentos:10 },
  { id:"m23", titulo:"Perdoar a Si Mesmo", descricao:"Escolha se perdoar por algo que carrega com culpa, e seguir em frente.", devocional:"Muitos cristãos perdoam os outros com facilidade mas se torturam com seus próprios erros. A graça de Deus é suficiente para tudo, inclusive para o que você fez. Receba-a.", versiculo:"Portanto, já não há nenhuma condenação para os que estão em Cristo Jesus.", referencia:"Romanos 8:1", xp:85, talentos:15 },
  { id:"m24", titulo:"Compartilhar sua Fé Online", descricao:"Publique algo sobre sua fé, versículo, reflexão ou testemunho.", devocional:"As redes sociais podem ser palanque de superficialidade ou de impacto eterno. Uma palavra de fé no lugar certo pode alcançar alguém que jamais entraria numa igreja.", versiculo:"Portanto, não vos envergonheis do testemunho do nosso Senhor.", referencia:"2 Timóteo 1:8", xp:70, talentos:12 },
  { id:"m25", titulo:"Orar pelo Governo", descricao:"Ore especificamente por líderes do seu país, mesmo os que não admira.", devocional:"A oração pelos governantes não é aprovação política, é obediência. Deus usa reis, presidentes e prefeitos para seus propósitos. Nossa oração molda a história.", versiculo:"Exorto, pois, antes de tudo, que se façam súplicas, orações... pelos reis e por todos os que estão em autoridade.", referencia:"1 Timóteo 2:1-2", xp:60, talentos:10 },
  { id:"m26", titulo:"Testemunhar no Trabalho", descricao:"Compartilhe algo de sua fé com um colega de trabalho ou estudo.", devocional:"Passamos a maior parte de nossa vida útil no trabalho. Se o Evangelho não entra nesse espaço, fica confinado a duas horas por semana. Seja luz onde você já está.", versiculo:"Vós sois a luz do mundo. Não se pode esconder uma cidade edificada sobre um monte.", referencia:"Mateus 5:14", xp:90, talentos:18 },
  { id:"m27", titulo:"Dar sem Receber", descricao:"Dê algo de valor, tempo, presente, dinheiro, a alguém que nunca poderá retribuir.", devocional:"O nível mais alto de generosidade é o que não espera retorno. Dar a quem não pode pagar de volta é imitar o coração de Deus, que nos amou quando ainda éramos inimigos seus.", versiculo:"Quando deres um banquete, convida os pobres, os aleijados, os coxos, os cegos. Serás bem-aventurado.", referencia:"Lucas 14:13-14", xp:100, talentos:20 },
  { id:"m28", titulo:"Praticar a Paciência", descricao:"Escolha conscientemente não reagir com raiva ou irritação hoje.", devocional:"Paciência não é passividade, é força sob controle. Em nossa cultura da resposta imediata, aguentar firme e responder com mansidão é um ato radical de contracorrente.", versiculo:"A brandura da resposta desvia o furor, mas a palavra dura suscita a ira.", referencia:"Provérbios 15:1", xp:70, talentos:12 },
];

function getMissaoHoje(): Missao {
  const hoje = hojeBrasil();
  const day = Math.floor((Date.parse(hoje) - Date.UTC(Number(hoje.slice(0, 4)), 0, 0)) / 86400000);
  return MISSOES[day % MISSOES.length];
}

// ── Barra de Nav Global ───────────────────────────────────────────
const ABAS: { id: Tela; label: string; icone: NomeIcone }[] = [
  { id: "home", label: "Início", icone: "inicio" },
  { id: "missoes", label: "Missões", icone: "missoes" },
  { id: "armadura", label: "Armadura", icone: "armadura" },
  { id: "ranking", label: "Ranking", icone: "ranking" },
];

function BarraNavGlobal({ tela, onIr, missaoPendente, perfil }: {
  tela: Tela; onIr: (t: Tela) => void; missaoPendente: boolean; perfil: Perfil;
}) {
  const aba = (id: Tela, label: string, desenho: React.ReactNode, aviso = false) => (
    <button key={id} className={`tab-item${tela === id ? " tab-active" : ""}`} aria-current={tela === id ? "page" : undefined} onClick={() => { sfxClick(); onIr(id); }}>
      <span className="tab-item-inner" style={{ position: "relative" }}>
        {desenho}
        {aviso && <span style={{ position: "absolute", top: 2, right: 6, width: 13, height: 13, borderRadius: "50%", background: "#F2495C", border: "2.5px solid #fff" }} />}
      </span>
      <span className="tab-lbl">{label}</span>
    </button>
  );
  return (
    <nav className="tab-bar">
      {ABAS.map(a => aba(a.id, a.label, <Ico nome={a.icone} size={32} />, a.id === "missoes" && missaoPendente))}
      {aba("perfil", "Perfil", <AvatarRosto avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} size={34} />)}
    </nav>
  );
}

// ── Tela INÍCIO: o caminho das lições ─────────────────────────────
function TelaHome({ perfil, vidas, trilha, completos, progressoEtapas, recordes, visitante, onTrilha, onTrilhas, onEntrar, onEtapa }: {
  perfil: Perfil; vidas: number; trilha: Trilha; completos: Set<string>; progressoEtapas: Record<string, number>;
  recordes: Record<string, number>; onTrilha: (t: Trilha) => void;
  visitante: boolean; onTrilhas: () => void; onEntrar: () => void; onEtapa: (c: CapituloPronto, etapa: number) => void;
}) {
  const ordem = Object.keys(TRILHAS) as Trilha[];
  const proxima = [...ordem.slice(ordem.indexOf(trilha)), ...ordem].find(t => TRILHAS[t].capitulos.some(c => !completos.has(`${t}_${c.id}`)));
  const contador = (icone: React.ReactNode, valor: number, cor: string, nome: string) => (
    <span aria-label={`${nome}: ${valor}`} style={{ display: "flex", alignItems: "center", gap: 5, color: cor, fontWeight: 900, fontSize: 16 }}>{icone}{valor.toLocaleString("pt-BR")}</span>
  );
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", justifyContent: "center", background: DS.bg }}>
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div className="status-bar" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 16px" }}>
          {contador(<Ico nome={perfil.sequencia > 0 ? "chama" : "chamaApagada"} size={24} />, perfil.sequencia, perfil.sequencia > 0 ? "#B85000" : DS.t2, "Dias seguidos")}
          {contador(<Icone nome="talento" size={23} />, perfil.talentos, DS.goldDk, "Talentos")}
          {contador(<Icone nome="mana" size={23} />, perfil.xp, DS.blue, "Maná")}
          {contador(<Ico nome="vida" size={24} />, vidas, DS.error, "Vidas")}
        </div>
        <button className="barra-tema" onClick={() => { sfxClick(); onTrilhas(); }}>
          <span className="barra-tema-rosto" style={{ background: DS.blueTint }}><Personagem nome={TRILHAS[trilha].rosto} altura={48} /></span>
          <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{TRILHAS[trilha].titulo}</span>
          <span style={{ color: DS.blue }}>Ver temas</span>
        </button>
        <Caminho
          trilha={trilha} completos={completos} etapasFeitas={progressoEtapas} recordes={recordes}
          fim={
            <div className="card-hero" style={{ padding: "18px 20px 22px", marginTop: 14, textAlign: "center" }}>
              <h2 style={{ fontSize: 23, fontWeight: 900, color: DS.t0 }}>Trilha completa!</h2>
              <p style={{ fontSize: 16, fontWeight: 700, color: DS.t1, lineHeight: 1.45, margin: "4px 0 14px" }}>
                {proxima ? `Você terminou ${TRILHAS[trilha].titulo}. A próxima é ${TRILHAS[proxima].titulo}.` : "Você terminou todas as trilhas. Refaça as etapas para buscar todos os acertos."}
              </p>
              {proxima && <button onClick={() => { sfxClick(); onTrilha(proxima); }} className="btn-primary" style={{ width: "100%", padding: 15, fontSize: 17 }}>Ir para {TRILHAS[proxima].titulo}</button>}
            </div>
          }
          onEtapa={(c, i) => { sfxClick(); onEtapa(c, i); }}
          mascote={cap => {
            const nome = personagemDo(trilha, cap);
            return nome ? <PersonagemVivo nome={nome} gesto="acena" />
              : <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={176} humor="calmo" />;
          }}
          aviso={visitante && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 2px 2px" }}>
              <p style={{ flex: 1, fontSize: 14, fontWeight: 700, color: DS.t1, lineHeight: 1.4 }}>Você está como visitante. Entre para salvar seu progresso.</p>
              <button onClick={onEntrar} className="btn-outline" style={{ padding: "9px 16px", fontSize: 15, flexShrink: 0 }}>Entrar</button>
            </div>
          )}
        />
      </main>
    </div>
  );
}

// ── Tela PERFIL ───────────────────────────────────────────────────
function TelaPerfil({ perfil, visitante, onPersonagem, onPlanos, onSair, onEntrar, onAdmin }: {
  perfil: Perfil; visitante: boolean; onPersonagem: () => void; onPlanos: () => void;
  onSair: () => void; onEntrar: () => void; onAdmin?: () => void;
}) {
  const [musica, setMusica] = useState(isBgmAtivo);
  const nivel = nivelDe(perfil.xp), companheiro = avatarDoPerfil(perfil).companheiro;
  const proximo = manaDoNivel(nivel + 1), inicio = manaDoNivel(nivel);
  const proximoTitulo = TITULOS_NIVEL.find(t => t.nivel > nivel);
  const linha = (icone: NomeIcone, texto: string, acao: () => void, detalhe?: string) => (
    <button key={texto} onClick={acao} className="opcao" title={texto} style={{ marginBottom: 10 }}>
      <Ico nome={icone} size={30} cor="#FFC21A" /><span style={{ flex: 1 }}>{texto}</span>
      {detalhe && <span style={{ fontSize: 14, fontWeight: 700, color: DS.t2 }}>{detalhe}</span>}
    </button>
  );
  return (
    <div className="tela-scroll">
      <main style={{ width: "100%", maxWidth: 450, paddingBottom: 120 }}>
        <Topo titulo="Perfil" />
        <div style={{ padding: "16px 18px 0" }}>
          <div className="card-hero" style={{ padding: "18px 18px 20px", textAlign: "center" }}>
            <button onClick={onPersonagem} aria-label="Personalizar avatar" style={{ background: "none", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "flex-end" }}>
              <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivel} altura={190} humor="calmo" />
              {companheiro && <img src={`/companheiros/${companheiro}.svg`} alt="" style={{ width: 62, height: 62, objectFit: "contain", marginLeft: -22, marginBottom: 4 }} />}
            </button>
            <h2 style={{ fontSize: 25, fontWeight: 900, color: DS.t0, overflowWrap: "anywhere", marginTop: 6 }}>{perfil.nome}</h2>
            <p style={{ fontSize: 16, fontWeight: 900, color: DS.blue }}>Nível {nivel}, {tituloDoNivel(nivel)}</p>
            <div className="xp-track" style={{ margin: "14px 0 8px", background: "#fff" }}><div className="xp-fill" style={{ width: `${100 * (perfil.xp - inicio) / (proximo - inicio)}%` }} /></div>
            <p style={{ fontSize: 14, fontWeight: 700, color: DS.t1, lineHeight: 1.45 }}>
              Faltam {(proximo - perfil.xp).toLocaleString("pt-BR")} Maná para o nível {nivel + 1}
              {proximoTitulo && <><br />Próximo título, no nível {proximoTitulo.nivel}: {proximoTitulo.nome}</>}
            </p>
            <button onClick={onPersonagem} className="btn-primary" style={{ width: "100%", padding: 14, fontSize: 16, marginTop: 16 }}>Personalizar</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "16px 0 22px" }}>
            {([
              [<Ico key="i" nome={perfil.sequencia > 0 ? "chama" : "chamaApagada"} size={30} />, perfil.sequencia, "Dias seguidos"],
              [<Icone key="i" nome="mana" size={30} />, perfil.xp, "Maná"],
              [<Icone key="i" nome="talento" size={30} />, perfil.talentos, "Talentos"],
              [<Ico key="i" nome="taca" size={30} cor="#FFC21A" />, perfil.sequencia_max, "Maior sequência"],
            ] as const).map(([icone, valor, nome]) => (
              <div key={nome} className="card-verbum" style={{ padding: "12px 12px", display: "flex", alignItems: "center", gap: 10 }}>
                {icone}
                <div><p style={{ fontSize: 19, fontWeight: 900, color: DS.t0, lineHeight: 1.1 }}>{valor.toLocaleString("pt-BR")}</p><p style={{ fontSize: 13, fontWeight: 700, color: DS.t2 }}>{nome}</p></div>
              </div>
            ))}
          </div>

          {visitante && <button onClick={onEntrar} className="btn-primary" style={{ width: "100%", padding: 15, fontSize: 16, marginBottom: 18 }}>Entrar ou criar conta</button>}
          {linha("coroa", "Discípulo Premium", onPlanos, "Em breve")}
          {linha(musica ? "som" : "semSom", "Música", () => setMusica(toggleBgm()), musica ? "Ligada" : "Desligada")}
          {onAdmin && linha("ajustes", "Painel Admin", onAdmin)}
          {!visitante && linha("sair", "Sair", onSair)}
        </div>
      </main>
    </div>
  );
}

// ── Tela MISSOES ──────────────────────────────────────────────────
function TelaMissoes({
  perfil, missoesCompletas, onConcluir, onVoltar,
}: {
  perfil: Perfil;
  missoesCompletas: MissaoConcluida[];
  onConcluir: (mc: MissaoConcluida) => Promise<{ xp: number; talentos: number; pendente: boolean }>;
  onVoltar: () => void;
}) {
  const missao = getMissaoHoje();
  const hoje = hojeBrasil();
  const jaConcluidaHoje = missoesCompletas.find(mc => mc.missaoId === missao.id && mc.data === hoje);
  const [reflexao, setReflexao] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [concluido, setConcluido] = useState(false);
  const [recompensas, setRecompensas] = useState({ xp: 0, talentos: 0, pendente: false });

  async function handleConcluir() {
    if (!reflexao.trim() || enviando) return;
    setEnviando(true);
    sfxCapituloCompleto();
    setRecompensas(await onConcluir({ missaoId: missao.id, data: hoje, reflexao: reflexao.trim(), xpGanho: missao.xp }));
    setConcluido(true);
    setEnviando(false);
    setConfirmando(false);
  }

  if (concluido) return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", justifyContent: "center", zIndex: 110 }}>
      <Confete />
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px 104px" }}>
        <div className="anima-surge" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", gap: 16, textAlign: "center" }}>
          <div className="quem-grande"><AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={190} humor="feliz" /></div>
          <h2 style={{ fontSize: 29, fontWeight: 900, color: DS.goldDk }}>Missão concluída!</h2>
          <p style={{ color: DS.t1, fontSize: 17, fontWeight: 700 }}>{missao.titulo}</p>
          {recompensas.pendente && <Recado bom texto="Você está sem internet. Sua reflexão está guardada e os pontos entram se a conexão voltar ainda hoje." />}
          {recompensas.xp === 0 ? <p style={{ fontSize: 16, fontWeight: 700, color: DS.t1 }}>Você já tinha feito a missão de hoje em outro aparelho.</p> : <div style={{ display: "flex", gap: 18, fontSize: 21, fontWeight: 900 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 7, color: DS.blue }}><Icone nome="mana" size={26} />+{recompensas.xp} Maná</span>
            <span style={{ display: "flex", alignItems: "center", gap: 7, color: DS.goldDk }}><Icone nome="talento" size={26} />+{recompensas.talentos} Talentos</span>
          </div>}
          <p style={{ fontFamily: "var(--font-verse)", fontSize: 16, color: DS.t1, lineHeight: 1.6 }}>{missao.versiculo}<br /><span style={{ fontSize: 14, fontWeight: 700, color: DS.t2 }}>{missao.referencia}</span></p>
        </div>
        <button onClick={onVoltar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17, marginBottom: 5 }}>Continuar</button>
      </main>
    </div>
  );

  return (
    <div className="coluna" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      {/* Header */}
      <Topo titulo="Missões"><span className="badge badge-blue">{missoesCompletas.length} concluídas</span></Topo>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 120px" }}>

        {/* Missão do Dia */}
        <div style={{ marginBottom: "6px" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: DS.blue, marginBottom: "10px" }}>
            Missão de hoje
          </p>

          <div className="card-verbum" style={{
            borderColor: DS.blueLt,
            padding: "20px",
            marginBottom: "12px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* XP badge */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
              <span className="badge badge-blue">
                +{missao.xp} Maná e +{missao.talentos} Talentos
              </span>
              {jaConcluidaHoje && (
                <span className="badge badge-success">Concluída</span>
              )}
            </div>

            <h2 style={{ fontSize: "20px", fontWeight: 900, color: DS.t0, marginBottom: "8px", letterSpacing: "-0.01em" }}>
              {missao.titulo}
            </h2>
            <p style={{ fontSize: "14px", color: DS.t1, fontWeight: "600", marginBottom: "14px", lineHeight: 1.5 }}>
              {missao.descricao}
            </p>

            {/* Divisor */}
            <div style={{ height: "1px", background: DS.border, margin: "12px 0" }} />

            {/* Devocional */}
            <p style={{ fontSize: "15px", color: DS.t1, lineHeight: 1.7, marginBottom: "14px" }}>
              {missao.devocional}
            </p>

            {/* Versículo */}
            <div style={{
              background: DS.blueTint,
              borderRadius: "var(--r-md)", padding: "14px 16px",
              borderLeft: `4px solid ${DS.blue}`,
            }}>
              <p style={{ fontStyle: "italic", color: DS.t0, fontSize: "13px", lineHeight: 1.6, marginBottom: "6px", fontFamily: "var(--font-verse)" }}>
                "{missao.versiculo}"
              </p>
              <span style={{ fontSize: "13px", color: DS.blue, fontWeight: 700 }}>{missao.referencia}</span>
            </div>
          </div>

          {/* Ação */}
          {!jaConcluidaHoje ? (
            !confirmando ? (
              <button onClick={() => setConfirmando(true)} className="btn-primary"
                style={{ width: "100%", padding: "15px", fontSize: "14px" }}>
                Concluir missão
              </button>
            ) : (
              <div className="card-verbum" style={{ padding: "16px 20px" }}>
                <p style={{ fontSize: "13px", fontWeight: "700", color: DS.t0, marginBottom: "10px", letterSpacing: "0.03em" }}>
                  O que você aprendeu com essa missão?
                </p>
                <textarea
                  aria-label="O que você aprendeu com essa missão?"
                  value={reflexao}
                  onChange={e => setReflexao(e.target.value)}
                  placeholder="Escreva sua reflexão, o que sentiu, o que aconteceu..."
                  className="input-verbum"
                  style={{ minHeight: "100px", resize: "vertical", lineHeight: 1.6 }}
                />
                <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
                  <button onClick={() => setConfirmando(false)} className="btn-outline"
                    style={{ flex: 1, padding: "12px", fontSize: "13px" }}>
                    Cancelar
                  </button>
                  <button
                    onClick={handleConcluir}
                    disabled={!reflexao.trim() || enviando}
                    className="btn-primary"
                    style={{ flex: 2, padding: "12px", fontSize: "13px", opacity: reflexao.trim() ? 1 : 0.5 }}>
                    {enviando ? "Salvando..." : "Registrar reflexão"}
                  </button>
                </div>
              </div>
            )
          ) : (
            /* Reflexão já registrada */
            <div className="card-verbum" style={{ padding: "16px 20px", borderLeft: `4px solid ${DS.success}` }}>
              <p style={{ fontSize: "13px", fontWeight: "700", color: DS.success, marginBottom: "8px" }}>
                Sua reflexão de hoje
              </p>
              <p style={{ fontSize: "15px", color: DS.t1, lineHeight: 1.6, fontStyle: "italic", fontFamily: "var(--font-verse)" }}>
                {jaConcluidaHoje.reflexao ? `"${jaConcluidaHoje.reflexao}"` : "Registrada em outro aparelho."}
              </p>
            </div>
          )}
        </div>

        {/* Diário de Fé */}
        {missoesCompletas.length > 0 && (
          <div style={{ marginTop: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div style={{ flex: 1, height: "1px", background: DS.border }} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: DS.t2 }}>Diário de Fé</span>
              <div style={{ flex: 1, height: "1px", background: DS.border }} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[...missoesCompletas].reverse().map((mc, i) => {
                const m = MISSOES.find(x => x.id === mc.missaoId);
                if (!m) return null;
                const dataFmt = new Date(mc.data + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
                return (
                  <div key={i} className="card-verbum" style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: DS.t0 }}>{m.titulo}</span>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <span className="badge badge-blue">+{mc.xpGanho} Maná</span>
                        <span style={{ fontSize: "13px", color: DS.t2 }}>{dataFmt}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: "15px", color: DS.t1, lineHeight: 1.5, fontStyle: "italic", fontFamily: "var(--font-verse)" }}>
                      {mc.reflexao ? `"${mc.reflexao}"` : "Registrada em outro aparelho."}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {missoesCompletas.length === 0 && (
          <div style={{ textAlign: "center", padding: "32px 16px", color: DS.t2, fontSize: "13px", fontStyle: "italic" }}>
            Complete a primeira missão para começar seu Diário de Fé.
          </div>
        )}
      </div>
    </div>
  );
}

// O segundo toque de quem tocou duas vezes não pode valer na tela que acabou de entrar no lugar
function useIgnorarToqueDuplo(chave: unknown) {
  const desde = useRef(0);
  useEffect(() => { if (chave) desde.current = Date.now(); }, [chave]);
  return (e: React.SyntheticEvent) => { if (Date.now() - desde.current < 400) { e.stopPropagation(); e.preventDefault(); } };
}

const abrirAviso = (el: HTMLDialogElement | null) => { if (el && !el.open) el.showModal(); };

// ── Tela QUIZ ─────────────────────────────────────────────────────
function TelaQuiz({
  capitulo, trilha, perfil, vidas, questoes: questoesProp, recorde,
  saindo, onSaindo, onConcluir, onPerderVida, onSemVidas, onFechar,
}: {
  capitulo: Capitulo; trilha: Trilha; perfil: Perfil; vidas: number;
  questoes: Questao[];
  recorde?: number;
  saindo: boolean;
  onSaindo: (v: boolean) => void;
  onConcluir: (acertos: number) => void;
  onPerderVida: () => void;
  onSemVidas: () => void;
  onFechar: () => void;
}) {
  // Alternativas embaralhadas uma vez por partida
  const [questoesPrincipais] = useState(() => questoesProp.map(prepararQuestao));
  const [idx, setIdx] = useState(0);
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [confirmada, setConfirmada] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [combo, setCombo] = useState(0);
  const [vidasRestantes, setVidasRestantes] = useState(vidas);
  const [vidasNoInicio] = useState(vidas);
  const [feedback, setFeedback] = useState<{ certa: boolean; frase: string } | null>(null);
  const [pistaIdx, setPistaIdx] = useState(1);
  const [ordemToque, setOrdemToque] = useState<number[]>([]);
  const [wrongList, setWrongList] = useState<Questao[]>([]);
  const [phase, setPhase] = useState<"main" | "review-intro" | "review">("main");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [concluindo, setConcluindo] = useState(false);
  const corrigidaEm = useRef(0);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const xpGanho = ganhoDoQuiz(acertos, questoesPrincipais.length, recorde).xp;

  const isReview = phase === "review";
  const perdeuVida = !isReview && vidasRestantes < vidasNoInicio;
  const questoes = isReview ? wrongList : questoesPrincipais;
  const questaoAtual = isReview ? reviewIdx : idx;
  const q = questoes[questaoAtual];
  const opcoes = getOpcoes(q);
  const correta = getCorreta(q);
  const progressoPct = ((questaoAtual + (confirmada ? 1 : 0)) / questoes.length) * 100;
  // Leva o leitor de tela para a pergunta nova
  const passo = `${phase}${questaoAtual}`, passoLido = useRef(passo);
  useEffect(() => {
    if (passoLido.current === passo) return;
    passoLido.current = passo;
    tituloRef.current?.focus({ preventScroll: true });
  }, [passo]);
  // Fechou o aviso de saída e ficou: o foco volta para a pergunta
  const avisoAberto = useRef(false);
  useEffect(() => {
    if (avisoAberto.current && !saindo) tituloRef.current?.focus({ preventScroll: true });
    avisoAberto.current = saindo;
  }, [saindo]);
  useEffect(() => { if (confirmada) corrigidaEm.current = Date.now(); }, [confirmada]);
  const podeVerificar = q.tipo === "ordenar_eventos" ? ordemToque.length === opcoes.length
    : q.tipo === "montar_versiculo" ? ordemToque.length > 0 : selecionada !== null;

  function confirmar() {
    if (confirmada) return;
    if (q.tipo === "ordenar_eventos") corrigir(ordemToque.every((v, i) => v === q.ordemCorreta[i]));
    else if (q.tipo === "montar_versiculo") corrigir(montouCerto(q, ordemToque.map(i => opcoes[i]).join(" ")));
    else if (selecionada !== null) corrigir(selecionada === correta);
  }

  function corrigir(certa: boolean) {
    setConfirmada(true);
    setFeedback({ certa, frase: sortear(certa ? FRASES_ACERTO : FRASES_ERRO) });
    if (certa) {
      sfxAcerto(combo + 1);
      setCombo(combo + 1);
      if (!isReview) setAcertos(a => a + 1);
      return;
    }
    sfxErro();
    try { navigator.vibrate?.(90); } catch {}
    setCombo(0);
    if (isReview) return;
    setWrongList(prev => [...prev, q]);
    sfxVidaPerdida();
    setVidasRestantes(v => v - 1);
    onPerderVida();
  }

  function proximo() {
    // O segundo toque de quem tocou duas vezes em Verificar não pode pular a explicação
    if (concluindo || Date.now() - corrigidaEm.current < 400) return;
    sfxClick();
    const temMais = questaoAtual + 1 < questoes.length;
    if (vidasRestantes <= 0 && !isReview && temMais) { onSemVidas(); return; }
    if (!temMais && (isReview || wrongList.length === 0)) {
      setConcluindo(true);
      sfxCapituloCompleto();
      onConcluir(acertos);
      return;
    }
    setFeedback(null); setSelecionada(null); setConfirmada(false); setPistaIdx(1); setOrdemToque([]);
    if (!temMais) { corrigidaEm.current = Date.now(); sfxRevisao(); setCombo(0); setPhase("review-intro"); }
    else if (isReview) setReviewIdx(i => i + 1);
    else setIdx(i => i + 1);
  }

  const eu = (altura: number, humor: Humor) =>
    <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={altura} humor={humor} />;

  if (phase === "review-intro") return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", justifyContent: "center" }}>
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px" }}>
        <div className="anima-surge" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", gap: "clamp(8px, 2.4vh, 20px)", textAlign: "center" }}>
          <div className="quem-grande">{eu(200, "calmo")}</div>
          <h2 ref={tituloRef} tabIndex={-1} style={{ fontSize: 24, fontWeight: 900, color: DS.t0, letterSpacing: "-0.01em", outline: "none" }}>Vamos rever o que faltou</h2>
          <p style={{ color: DS.t1, fontSize: 16, lineHeight: 1.6 }}>
            {wrongList.length === 1 ? "Uma questão volta agora." : `${wrongList.length} questões voltam agora.`} Aqui você não perde vidas.
          </p>
        </div>
        <button onClick={() => { if (Date.now() - corrigidaEm.current < 400) return; sfxClick(); setPhase("review"); }} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16 }}>Continuar</button>
      </main>
    </div>
  );

  const estadoDe = (i: number) => confirmada
    ? (i === correta ? "certa" : i === selecionada ? "errada" : "apagada")
    : i === selecionada ? "escolhida" : undefined;
  const escolher = (i: number) => { sfxClick(); setSelecionada(i); };

  function renderMontagem() {
    if (q.tipo === "montar_versiculo") return (
      <div>
        <div className={feedback && !feedback.certa ? "anima-tremer" : undefined} style={{ minHeight: 118, borderTop: `2px solid ${DS.border}`, borderBottom: `2px solid ${DS.border}`, padding: "12px 0", display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start" }}>
          {ordemToque.length === 0 && <span style={{ color: DS.t3, fontSize: 15, padding: "10px 4px" }}>Toque nas palavras para montar</span>}
          {ordemToque.map(i => (
            <button key={i} className="opcao opcao-bloco anima-surge" disabled={confirmada} data-estado={feedback ? (feedback.certa ? "certa" : "errada") : undefined}
              onClick={() => { sfxClick(); setOrdemToque(p => p.filter(x => x !== i)); }}>{opcoes[i]}</button>
          ))}
        </div>
      </div>
    );
    return null;
  }

  // O personagem fala a pergunta em um balão e reage à resposta
  function renderCena() {
    const texto = getEnunciado(q, perfil.nome);
    let fala: React.ReactNode = texto;
    if (q.tipo === "completar_versiculo") {
      const [antes, depois = ""] = sub(q.versiculo, perfil.nome).split("___");
      const cor = confirmada ? (selecionada === correta ? DS.success : DS.error) : DS.blue;
      fala = <>{antes}<span key={selecionada} className={selecionada !== null ? "anima-surge" : undefined} style={{ display: "inline-block", minWidth: 70, textAlign: "center", borderBottom: `3px solid ${cor}`, padding: "0 6px", fontWeight: 900, color: cor }}>{selecionada !== null ? opcoes[selecionada] : "\u00a0"}</span>{depois}{"\n"}<span style={{ fontSize: 14, color: DS.t2 }}>{q.referencia}</span></>;
    } else if (q.tipo === "personagem_misterio") {
      fala = <>
        {q.pistas.slice(0, pistaIdx).map((pista, i) => <p key={i}>{sub(pista, perfil.nome)}</p>)}
        {!confirmada && pistaIdx < q.pistas.length && (
          <button onClick={() => { sfxClick(); setPistaIdx(p => p + 1); }} style={{ background: "none", border: "none", color: DS.blue, fontWeight: 900, fontSize: 16, padding: "10px 0 0", cursor: "pointer" }}>Ver outra pista</button>
        )}
      </>;
    } else if (q.tipo === "ordenar_eventos" || q.tipo === "combinar_pares") fala = sub(q.enunciado, perfil.nome);
    else if (q.tipo === "montar_versiculo") fala = `Você lembra de ${q.referencia}?`;
    // Quando a resposta é uma pessoa, quem pergunta é o avatar, para o desenho não entregar a resposta
    const secreto = q.tipo === "personagem_misterio" || q.tipo === "quem_disse";
    const narrador = secreto ? null : trilha === "JESUS" ? "jesus" : temDesenho(q.personagem) ? q.personagem : null;
    const gesto: Gesto = feedback ? (feedback.certa ? "feliz" : "triste") : "calmo";
    return (
      <div className="cena">
        <div className="cena-quem">{narrador ? <PersonagemVivo nome={narrador} gesto={gesto} /> : eu(136, gesto as Humor)}</div>
        <div className="fala" style={{ fontSize: texto.length > 130 ? 15 : undefined }}>{fala}</div>
      </div>
    );
  }

  function renderOpcoes() {
    if (q.tipo === "combinar_pares") return (
      <CombinarPares pares={q.pares} onFim={corrigir} onToque={certo => { if (certo) sfxClick(); else sfxErro(); }} />
    );
    if (q.tipo === "fato_fake" || q.tipo === "verdade_mito") return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {(q.tipo === "fato_fake" ? ["É fato", "É fake"] : ["Verdade", "Mito"]).map((texto, i) => (
          <button key={i} className="opcao" data-estado={estadoDe(i)} aria-pressed={selecionada === i} disabled={confirmada} onClick={() => escolher(i)}
            style={{ flexDirection: "column", justifyContent: "center", padding: "22px 10px", fontSize: 17, fontWeight: 900 }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={i === 0 ? "#2FA864" : "#F2495C"} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {i === 0 ? <path d="M4 13l5 5L20 6" /> : <path d="M6 6l12 12M18 6L6 18" />}
            </svg>
            {texto}
          </button>
        ))}
      </div>
    );
    if (q.tipo === "montar_versiculo") return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
        {opcoes.map((palavra, i) => {
          const usada = ordemToque.includes(i);
          return <button key={i} className="opcao opcao-bloco" disabled={usada || confirmada} aria-hidden={usada}
            style={usada ? { color: "transparent", background: DS.borderLt } : undefined}
            onClick={() => { sfxClick(); setOrdemToque(p => [...p, i]); }}>{palavra}</button>;
        })}
      </div>
    );
    if (q.tipo === "ordenar_eventos") return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {opcoes.map((ev, i) => {
          const pos = ordemToque.indexOf(i);
          const estado = pos < 0 ? undefined : confirmada ? (q.ordemCorreta[pos] === i ? "certa" : "errada") : "escolhida";
          return (
            <button key={i} className="opcao" data-estado={estado} aria-pressed={pos >= 0} disabled={confirmada}
              onClick={() => { sfxClick(); setOrdemToque(p => pos < 0 ? [...p, i] : p.filter(x => x !== i)); }}>
              <span className="opcao-letra">{pos < 0 ? "" : pos + 1}</span>
              <span style={{ flex: 1 }}>{ev}</span>
            </button>
          );
        })}
      </div>
    );
    const emBloco = q.tipo === "completar_versiculo";
    return (
      <div style={emBloco ? { display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" } : { display: "flex", flexDirection: "column", gap: 10 }}>
        {opcoes.map((op, i) => (
          <button key={i} className={emBloco ? "opcao opcao-bloco" : "opcao"} data-estado={estadoDe(i)} aria-pressed={selecionada === i} disabled={confirmada} onClick={() => escolher(i)}>
            {!emBloco && <span className="opcao-letra">{i + 1}</span>}
            <span style={{ flex: 1 }}>{op}</span>
          </button>
        ))}
      </div>
    );
  }

  const corFeedback = feedback?.certa ? DS.success : DS.error;
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", display: "flex", justifyContent: "center", background: DS.bg }}>
      <main style={{ width: "100%", maxWidth: 520, display: "flex", flexDirection: "column", minHeight: 0, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px" }}>
          <button onClick={() => onSaindo(true)} disabled={concluindo} aria-label="Sair do quiz" style={{ background: "none", border: "none", color: DS.t2, fontSize: 20, cursor: "pointer", padding: 2 }}><Ico nome="errado" size={30} cor="#A5AFC0" /></button>
          <div className="barra-quiz" role="progressbar" aria-valuenow={Math.round(progressoPct)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso da lição"><div style={{ width: `${Math.max(progressoPct, 4)}%` }} /></div>
          <span key={vidasRestantes} className={perdeuVida ? "anima-quebra" : undefined} aria-label={`${vidasRestantes} vidas`} style={{ position: "relative", display: "flex", alignItems: "center", gap: 5, color: DS.error, fontWeight: 900, fontSize: 19 }}>
            <Ico nome="vida" size={27} />
            {vidasRestantes}
            {perdeuVida && <span aria-hidden className="sobe-some" style={{ position: "absolute", right: 0, top: 18, fontSize: 15 }}>-1</span>}
          </span>
        </div>

        <div key={`${phase}${questaoAtual}`} className="licao anima-lado">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 26, marginBottom: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: isReview ? DS.goldDk : DS.t2 }}>{isReview ? "Revisão" : capitulo.titulo}</span>
            {combo >= 2
              ? <span key={combo} className="anima-surge" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 900, color: "#B85000", background: "#FFF1E3", borderRadius: 99, padding: "3px 11px" }}><Chama size={13} />{combo} seguidas{combo >= 4 ? ", em chamas!" : "!"}</span>
              : xpGanho > 0 && <span style={{ fontSize: 13, fontWeight: 700, color: DS.blue }}>+{xpGanho} Maná</span>}
          </div>
          <h2 ref={tituloRef} tabIndex={-1} style={{ fontSize: 24, fontWeight: 900, color: DS.t0, marginBottom: 6, lineHeight: 1.2, outline: "none" }}>{getTitulo(q)}</h2>
          {renderCena()}
          {renderMontagem()}
          <div className="respostas">{renderOpcoes()}</div>
        </div>

        {feedback ? (
          <div className="anima-sobe" role="status" style={{ background: feedback.certa ? DS.successBg : DS.errorBg, padding: "18px 20px 22px", maxHeight: "56%", display: "flex", flexDirection: "column", flexShrink: 0, position: "relative" }}>
            {feedback.certa && <span style={{ position: "absolute", left: 35, top: 33 }}><Estouro /></span>}
            <div style={{ display: "flex", gap: 14, alignItems: "flex-end", minHeight: 0, marginBottom: 16 }}>
              <div style={{ flex: 1, minWidth: 0, maxHeight: "100%", overflowY: "auto", alignSelf: "stretch" }}>
                <p style={{ fontSize: 23, fontWeight: 900, color: corFeedback, marginBottom: 6, display: "flex", alignItems: "center", gap: 10 }}>
                  <span aria-hidden className="anima-surge" style={{ width: 30, height: 30, borderRadius: "50%", background: corFeedback, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={feedback.certa ? DS.successBg : DS.errorBg} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">{feedback.certa ? <path d="M4 13l5 5L20 6" /> : <path d="M6 6l12 12M18 6L6 18" />}</svg>
                  </span>
                  {feedback.frase}
                </p>
                {!feedback.certa && q.tipo !== "combinar_pares" && <p style={{ fontSize: 15, fontWeight: 700, color: DS.t0, lineHeight: 1.45, marginBottom: 6 }}>Resposta: {respostaEmTexto(q)}</p>}
                <p style={{ fontSize: 14, color: DS.t1, lineHeight: 1.5 }}>{q.explicacao}</p>
              </div>
            </div>
            <button autoFocus className="afunda" disabled={concluindo} onClick={proximo} style={{ width: "100%", padding: 16, fontSize: 17, fontWeight: 900, border: "none", borderRadius: 16, cursor: "pointer", flexShrink: 0, boxShadow: `0 5px 0 ${feedback.certa ? "#0D4A28" : "#7E1520"}`, marginBottom: 5, color: "#FFFFFF", background: corFeedback }}>
              {concluindo ? "Salvando..." : "Continuar"}
            </button>
          </div>
        ) : q.tipo !== "combinar_pares" && (
          <div style={{ padding: "12px 20px 22px", borderTop: `2px solid ${DS.borderLt}` }}>
            <button onClick={confirmar} disabled={!podeVerificar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17, marginBottom: 5 }}>Verificar</button>
          </div>
        )}

        {saindo && !concluindo && (
          <dialog ref={abrirAviso} className="aviso" aria-label="Sair da lição" onCancel={e => { e.preventDefault(); onSaindo(false); }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><div className="quem-grande">{eu(120, "triste")}</div></div>
            <p style={{ fontSize: 19, fontWeight: 900, color: DS.t0, marginBottom: 6 }}>Já vai embora?</p>
            <p style={{ fontSize: 15, color: DS.t1, marginBottom: 20 }}>Se sair agora, o avanço desta etapa se perde.</p>
            <button autoFocus onClick={() => onSaindo(false)} className="btn-primary" style={{ width: "100%", padding: 15, fontSize: 16 }}>Continuar aprendendo</button>
            <button onClick={onFechar} style={{ background: "none", border: "none", color: DS.error, fontSize: 15, fontWeight: 700, padding: "16px 0 0", cursor: "pointer" }}>Sair da lição</button>
          </dialog>
        )}
      </main>
    </div>
  );
}

// ── Tela RESULTADO ────────────────────────────────────────────────
function TelaResultado({
  capitulo, narrador, perfil, nivelAntes, acertos, total, xpGanho, talentosGanho, repetido, novasPecas, streakDias, capituloCompleto, pendente,
  onReiniciar, onVoltar,
}: {
  capitulo: Capitulo; narrador?: string; perfil: Perfil; nivelAntes: number; acertos: number; total: number;
  xpGanho: number; talentosGanho: number; repetido: boolean;
  novasPecas: string[]; streakDias: number; capituloCompleto: boolean; pendente: boolean;
  onReiniciar: () => void; onVoltar: () => void;
}) {
  const pct = Math.round((acertos / total) * 100);
  const perfeito = acertos === total;
  const [nivel] = useState(() => nivelDe(perfil.xp));
  const [versiculo] = useState(() => sortear(VERSICULOS_FINAIS));
  const [mostrarChama] = useState(() => streakDias > 0 && lerLocal<string>(chaveLocal("gq_chama", perfil.id), "") !== hojeBrasil());
  // Fixo do começo ao fim, porque o banco pode responder com a comemoração aberta
  const [passos] = useState(() => ["pontos", nivel > nivelAntes && "nivel", novasPecas.length > 0 && "armadura", mostrarChama && "sequencia"].filter(Boolean) as string[]);
  const [i, setI] = useState(0);
  const passo = passos[i];
  useEffect(() => { if (passo === "sequencia") gravarLocal(chaveLocal("gq_chama", perfil.id), hojeBrasil()); }, [passo, perfil.id]);
  const ignorarToque = useIgnorarToqueDuplo(passo);
  const passoRef = useRef<HTMLDivElement>(null);
  useEffect(() => { passoRef.current?.focus({ preventScroll: true }); }, [passo]);
  const estrelas = perfeito ? 3 : pct >= 60 ? 2 : 1;
  useEffect(() => {
    if (passo === "nivel" || passo === "armadura") sfxUnlock();
    if (passo !== "pontos") return;
    const sons = Array.from({ length: estrelas }, (_, n) => setTimeout(() => sfxEstrela(n), 300 + n * 300));
    return () => sons.forEach(clearTimeout);
  }, [passo, estrelas]);
  const ultimo = i === passos.length - 1;
  const eu = (altura: number, humor: Humor) =>
    <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivel} altura={altura} humor={humor} />;
  const titulo: React.CSSProperties = { fontSize: 30, fontWeight: 900, color: DS.goldDk, lineHeight: 1.2 };
  const caixa = (nome: string, valor: React.ReactNode, cor: string, tinta: string, atraso: number) => (
    <div className="anima-surge" style={{ flex: 1, borderRadius: 16, background: cor, padding: 3, animationDelay: `${atraso}s` }}>
      <p style={{ fontSize: 14, fontWeight: 900, color: tinta, padding: "5px 0 6px" }}>{nome}</p>
      <p style={{ background: DS.bg, borderRadius: 13, padding: "14px 4px", fontSize: 21, fontWeight: 900, color: cor }}>{valor}</p>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", justifyContent: "center" }}>
      {(passo === "nivel" || (passo === "pontos" && pct >= 60)) && <Confete key={passo} quantidade={perfeito || passo === "nivel" ? 60 : 28} />}
      <main onClickCapture={ignorarToque} style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px" }}>
        <div key={passo} ref={passoRef} tabIndex={-1} className="anima-surge" style={{ outline: "none", flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", gap: "clamp(8px, 2.2vh, 18px)", textAlign: "center" }}>
          {passo === "pontos" && <>
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              {pct >= 60 && <span aria-hidden className="raios" />}
              <div className="quem-grande" style={{ position: "relative" }}>{narrador ? <PersonagemVivo nome={narrador} gesto={pct >= 60 ? "feliz" : "calmo"} largura={230} /> : eu(180, pct >= 60 ? "feliz" : "calmo")}</div>
            </div>
            <Estrelas ganhas={estrelas} />
            <h2 style={titulo}>{perfeito ? "Lição perfeita!" : pct >= 60 ? "Lição completa!" : "Você terminou!"}</h2>
            <p style={{ color: DS.t1, fontSize: 15, lineHeight: 1.5 }}>
              {!repetido
                ? (capituloCompleto ? `Você concluiu ${capitulo.titulo}.` : `Mais uma etapa de ${capitulo.titulo}.`)
                : xpGanho > XP_REPETICAO ? "Você bateu seu recorde e ganhou a diferença."
                : perfeito ? "Você já tinha feito esta etapa. Faça uma nova para ganhar mais Maná."
                : "Você já tinha feito esta etapa. Acerte mais do que antes ou faça uma nova para ganhar mais Maná."}
            </p>
            <div style={{ display: "flex", gap: 10, width: "100%" }}>
              {caixa("Maná", <Contador ate={xpGanho} prefixo="+" />, DS.blueDk, "#FFFFFF", 0.1)}
              {caixa("Acertos", `${acertos}/${total}`, DS.success, "#FFFFFF", 0.2)}
              {caixa("Talentos", <Contador ate={talentosGanho} prefixo="+" />, DS.goldDk, "#FFFFFF", 0.3)}
            </div>
            {pendente && <Recado bom texto="Você está sem internet. Sua lição está guardada e entra na conta quando a conexão voltar." />}
            <p style={{ fontFamily: "var(--font-verse)", fontSize: 16, color: DS.t1, lineHeight: 1.6, marginTop: 6 }}>
              {versiculo.texto}<br /><span style={{ fontSize: 13, fontWeight: 700, color: DS.t2 }}>{versiculo.ref}</span>
            </p>
          </>}
          {passo === "nivel" && <>
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden className="raios" />
              <div className="quem-grande" style={{ position: "relative" }}>{eu(240, "feliz")}</div>
            </div>
            <h2 style={titulo}>Você chegou ao nível {nivel}!</h2>
            <p style={{ color: DS.t1, fontSize: 18, fontWeight: 700 }}>{tituloDoNivel(nivel)}</p>
          </>}
          {passo === "armadura" && <>
            {novasPecas.map(id => {
              const peca = PECAS_ARMADURA.find(p => p.id === id)!;
              return (
                <div key={id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <div className="anima-flutuar"><Icone nome={peca.id} size={120} /></div>
                  <h2 style={titulo}>{peca.nome}</h2>
                  <p style={{ color: DS.t1, fontSize: 16, lineHeight: 1.5 }}>{peca.descricao} {peca.referencia}</p>
                </div>
              );
            })}
            <p style={{ color: DS.t1, fontWeight: 700, fontSize: 16 }}>Nova peça da armadura para o seu avatar</p>
          </>}
          {passo === "sequencia" && <>
            <svg className="anima-flutuar" width="130" height="150" viewBox="0 0 52 60" aria-hidden>
              <path d="M27 2C29 14 46 20 46 38A20 20 0 0 1 6 38C6 28 12 24 14 16C18 18 20 21 20 25C25 20 28 12 27 2Z" fill="#FF8A2A"/>
              <path d="M27 26C28 33 36 35 36 44A10 10 0 0 1 16 44C16 38 20 36 21 32C23 33 24 34 24 37C26 34 27 31 27 26Z" fill="#FFD56B"/>
            </svg>
            <p style={{ fontSize: 64, fontWeight: 900, color: "#E06E00", lineHeight: 1 }}><Contador ate={streakDias} /></p>
            <h2 style={{ ...titulo, fontSize: 22 }}>{streakDias > 1 ? "dias seguidos" : "dia de sequência"}</h2>
            <p style={{ color: DS.t1, fontSize: 16, lineHeight: 1.5 }}>Volte amanhã para não deixar a chama apagar.</p>
          </>}
        </div>
        <button onClick={() => { sfxClick(); if (ultimo) onVoltar(); else setI(i + 1); }} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16, marginTop: 16 }}>Continuar</button>
        {ultimo && !perfeito && (
          <button onClick={onReiniciar} style={{ background: "none", border: "none", color: DS.blue, fontSize: 15, fontWeight: 700, padding: "16px 0 0", cursor: "pointer" }}>Tentar melhorar</button>
        )}
      </main>
    </div>
  );
}

// ── Tela TRILHAS ──────────────────────────────────────────────────
function TelaTrilhas({ atual, completos, onEscolher, onVoltar }: { atual: Trilha; completos: Set<string>; onEscolher: (t: Trilha) => void; onVoltar: () => void }) {
  const grupo = (g: "base" | "tema") => (Object.keys(TRILHAS) as Trilha[]).filter(t => TRILHAS[t].grupo === g);
  // Em número ímpar, o último cartão ocupa a linha toda
  const cartao = (t: Trilha, i: number, todas: Trilha[]) => {
    const { titulo, sub: resumo, rosto, capitulos, cores: [cor, sombra], selo, grupo: g } = TRILHAS[t];
    const feitos = capitulos.filter(c => completos.has(`${t}_${c.id}`)).length;
    return (
      <button key={t} className={`tema afunda${g === "base" || i === todas.length - 1 && i % 2 === 0 ? " tema-largo" : ""}`} aria-current={t === atual || undefined} onClick={() => { sfxClick(); onEscolher(t); }} style={{ background: cor, boxShadow: `0 6px 0 ${sombra}` }}>
        {(selo || t === atual) && <em>{t === atual ? "Você está aqui" : selo}</em>}
        <span className="tema-rosto"><PersonagemVivo nome={rosto} /></span>
        <span className="tema-texto">
          <strong>{titulo}</strong>
          <span>{resumo}</span>
          <i aria-hidden><b style={{ width: `${100 * feitos / capitulos.length}%` }} /></i>
          <small>{feitos} de {capitulos.length} capítulos</small>
        </span>
      </button>
    );
  };
  const secao = (titulo: string, resumo: string, g: "base" | "tema") => (
    <section style={{ padding: "18px 18px 6px" }}>
      <h2 style={{ fontSize: 21, fontWeight: 900, color: DS.t0 }}>{titulo}</h2>
      <p style={{ fontSize: 15, fontWeight: 700, color: DS.t1, lineHeight: 1.4, margin: "2px 0 14px" }}>{resumo}</p>
      <div className="temas">{grupo(g).map(cartao)}</div>
    </section>
  );
  return (
    <div className="tela-scroll">
      <main style={{ width: "100%", maxWidth: 450, paddingBottom: 120 }}>
        <Topo titulo="O que você quer jogar?" onVoltar={onVoltar} />
        {secao("Caminho principal", "A história da Bíblia em ordem. Se está começando, comece por aqui.", "base")}
        {secao("Temas", "Escolha o assunto que quiser, na ordem que quiser. O que você fez no caminho principal continua guardado.", "tema")}
      </main>
    </div>
  );
}

// ── Tela RANKING ──────────────────────────────────────────────────
// O banco só mostra o ranking a quem tem conta, então o visitante recebe um convite para entrar
function RankingVisitante({ onEntrar }: { onEntrar: () => void }) {
  return (
    <div className="tela-scroll">
      <main style={{ width: "100%", maxWidth: 450, paddingBottom: 120 }}>
        <Topo titulo="Ranking" />
        <div style={{ padding: "28px 20px 0", textAlign: "center" }}>
          <div className="quem-grande" style={{ display: "flex", justifyContent: "center" }}><PersonagemVivo nome="davi" gesto="acena" largura={190} /></div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: DS.t0, margin: "18px 0 8px" }}>Entre para ver o ranking</h2>
          <p style={{ fontSize: 16, fontWeight: 700, color: DS.t1, lineHeight: 1.45, marginBottom: 24 }}>O ranking é para quem tem conta. Entre ou crie a sua, é grátis, e dispute com os outros jogadores.</p>
          <button onClick={onEntrar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17 }}>Entrar ou criar conta</button>
        </div>
      </main>
    </div>
  );
}

function TelaRanking({ perfil }: { perfil: Perfil }) {
  const [jogadores, setJogadores] = useState<PerfilRanking[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarRanking(50).then(lista => {
      setJogadores(lista);
      setCarregando(false);
    });
  }, []);

  const posicao = jogadores.findIndex(j => j.id === perfil.id) + 1;

  const medalha = (pos: number) =>
    pos === 1 ? ["#FFC21A", DS.tinta]
    : pos === 2 ? ["#C9D1DE", DS.t0]
    : pos === 3 ? ["#9A5520", "#FFFFFF"]
    : [DS.t3, "#FFFFFF"];

  return (
    <div className="coluna" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <Topo titulo="Ranking"><span className="badge badge-gray">{carregando ? "Carregando..." : `${jogadores.length} jogadores`}</span></Topo>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 120px" }}>
        {/* Posição do usuário */}
        <div className="card-verbum" style={{ padding: "16px 20px", marginBottom: "20px", textAlign: "center", borderColor: DS.blueLt, background: DS.blueTint }}>
          <div style={{ display: "flex", justifyContent: "center" }}><AvatarDoPerfil perfil={perfil} altura={120} /></div>
          <div style={{ fontSize: "16px", fontWeight: "700", color: DS.t0, marginTop: "8px" }}>{perfil.nome}</div>
          <div style={{ fontSize: "13px", color: DS.t2, marginTop: "4px" }}>
            {!carregando && posicao > 0 ? `${posicao}º lugar` : carregando ? "Calculando posição..." : jogadores.length > 0 ? "Você ainda não está entre os 50 primeiros" : ""}
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: DS.blue, marginTop: "6px" }}>{perfil.xp.toLocaleString()} Maná</div>
        </div>

        {carregando ? (
          <div style={{ textAlign: "center", padding: "40px", color: DS.t2, fontSize: "13px", fontStyle: "italic" }}>
            Carregando ranking...
          </div>
        ) : jogadores.length === 0 ? (
          <div style={{ textAlign: "center", padding: "32px 16px", color: DS.t2, fontSize: "13px", fontStyle: "italic" }}>
            Não consegui carregar o ranking. Confira sua internet e abra de novo.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
            {jogadores.map((j, idx) => {
              const pos = idx + 1;
              const ehVoce = j.id === perfil.id;
              return (
                <div key={j.id} className="card-verbum" style={{
                  padding: "14px 16px", display: "flex", alignItems: "center", gap: "12px",
                  borderColor: ehVoce ? DS.blueLt : undefined,
                  background: ehVoce ? DS.blueTint : undefined,
                }}>
                  <div style={{
                    width: "34px", height: "34px", borderRadius: "50%", flexShrink: 0,
                    background: medalha(pos)[0],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: pos <= 3 ? "14px" : "12px", fontWeight: "700", color: medalha(pos)[1],
                  }}>
                    {pos}
                  </div>
                  <AvatarRosto avatar={avatarDoPerfil(j)} size={40} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: DS.t0 }}>{j.nome}</div>
                    <div style={{ fontSize: "13px", color: DS.blue, marginTop: "2px" }}>{j.xp.toLocaleString()} Maná</div>
                  </div>
                  {j.sequencia > 0 && (
                    <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: "#B85000", fontWeight: 900 }}><Ico nome="chama" size={18} />{j.sequencia}</span>
                  )}
                  {ehVoce && <span className="badge badge-blue">Você</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Tela PLANOS ───────────────────────────────────────────────────
function TelaPlanos({ onVoltar }: { onVoltar: () => void }) {
  const [plano, setPlano] = useState<"anual" | "mensal">("anual");

  const features = [
    { icon: "vida", text: "Vidas ilimitadas, jogue sem parar" },
    { icon: "certo", text: "Sem anúncios" },
    { icon: "estrela", text: "50% a mais de Maná nas lições" },
    { icon: "ranking", text: "Selo exclusivo no ranking" },
    { icon: "missoes", text: "Acesso antecipado a novos conteúdos" },
  ] as const;

  return (
    <div className="coluna" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: DS.bg }}>
      <div style={{ padding: "14px 16px 0", display: "flex", alignItems: "center" }}>
        <button onClick={onVoltar} style={{ background: "none", border: "none", color: DS.t1, fontSize: "20px", cursor: "pointer", padding: "4px 8px", display: "flex", alignItems: "center" }}>
          {SETA}
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 120px" }}>
        {/* Hero */}
        <div style={{ textAlign: "center", paddingBottom: "28px" }}>
          <div style={{ display: "flex", justifyContent: "center" }}><PersonagemVivo nome="ester" gesto="acena" largura={190} /></div>
          <h1 style={{ fontFamily: "var(--font-ui)", fontSize: "24px", fontWeight: 900, color: DS.lav, marginBottom: "6px" }}>
            Discípulo Premium
          </h1>
          <p style={{ color: DS.t2, fontSize: "14px" }}>Sua jornada bíblica sem limites</p>
        </div>

        {/* Planos */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
          {/* Anual */}
          <button onClick={() => setPlano("anual")} style={{
            flex: 1, padding: "16px 10px", borderRadius: "16px", cursor: "pointer", textAlign: "center",
            border: plano === "anual" ? `2px solid ${DS.lavDk}` : `2px solid ${DS.border}`,
            background: plano === "anual" ? DS.lavTint : DS.card,
            position: "relative"
          }}>
            {plano === "anual" && (
              <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", background: DS.lavDk, color: DS.white, fontSize: "13px", fontWeight: "700", padding: "3px 12px", borderRadius: 99 }}>
                Melhor valor
              </div>
            )}
            <div style={{ fontSize: "13px", fontWeight: "700", color: DS.lav, marginBottom: "6px" }}>Anual</div>
            <div style={{ fontSize: "22px", fontWeight: 900, color: DS.lav }}>R$ 89,90</div>
            <div style={{ fontSize: "13px", color: DS.t2, marginTop: "2px" }}>por ano</div>
            <div style={{ fontSize: "13px", color: DS.t2, marginTop: "1px" }}>R$ 7,49 por mês</div>
            <div style={{ fontSize: "13px", color: DS.success, marginTop: "6px", fontWeight: "700" }}>50% de desconto</div>
          </button>

          {/* Mensal */}
          <button onClick={() => setPlano("mensal")} style={{
            flex: 1, padding: "16px 10px", borderRadius: "16px", cursor: "pointer", textAlign: "center",
            border: plano === "mensal" ? `2px solid ${DS.lavDk}` : `2px solid ${DS.border}`,
            background: plano === "mensal" ? DS.lavTint : DS.card
          }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: DS.lav, marginBottom: "6px" }}>Mensal</div>
            <div style={{ fontSize: "22px", fontWeight: 900, color: DS.lav }}>R$ 14,90</div>
            <div style={{ fontSize: "13px", color: DS.t2, marginTop: "2px" }}>por mês</div>
          </button>
        </div>

        {/* CTA */}
        <div style={{ background: DS.lavTint, border: "2px solid #D3C0FA", borderRadius: "14px", padding: "16px", marginBottom: "16px", textAlign: "center" }}>
          <p style={{ fontSize: "16px", fontWeight: 900, color: DS.lav, marginBottom: "4px" }}>Em breve</p>
          <p style={{ fontSize: "14px", color: DS.t1, lineHeight: 1.5 }}>A assinatura ainda não está aberta. Por enquanto, tudo é grátis.</p>
        </div>

        {/* Features */}
        <div style={{ background: DS.card, border: `2px solid ${DS.border}`, borderRadius: "16px", padding: "16px", marginBottom: "14px"}}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: DS.lav, marginBottom: "12px", textAlign: "center" }}>O que vai incluir</div>
          {features.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: i < features.length - 1 ? `1px solid ${DS.borderLt}` : "none" }}>
              <Ico nome={f.icon} size={26} cor="#7C4DE0" />
              <span style={{ fontSize: "15px", color: DS.t1, lineHeight: 1.4 }}>{f.text}</span>
            </div>
          ))}
        </div>

        {/* Plano gratuito */}
        <div style={{ background: DS.borderLt, borderRadius: "12px", padding: "14px 16px", marginBottom: "16px" }}>
          <p style={{ fontSize: "13px", fontWeight: "700", color: DS.t2, marginBottom: "8px" }}>O plano gratuito inclui</p>
          <p style={{ fontSize: "13px", color: DS.t2, lineHeight: 1.7 }}>
            Todas as lições, 5 vidas com recarga a cada 30 minutos e ranking público
          </p>
        </div>

        <p style={{ textAlign: "center", fontSize: "13px", color: DS.t3 }}>Cancele quando quiser</p>
      </div>
    </div>
  );
}

// ── Tela SEM VIDAS ─────────────────────────────────────────────────
const relogioDasVidas = (p: Perfil) => ({ vidas: calcularVidasAtuais(p), minutos: minutosProxVida(p) });
function TelaSemVidas({ perfil, onJogar, onVoltar, onPremium }: {
  perfil: Perfil;
  onJogar: () => void;
  onVoltar: () => void;
  onPremium: () => void;
}) {
  // Refaz a conta enquanto a pessoa espera
  const [{ vidas, minutos }, setRelogio] = useState(() => relogioDasVidas(perfil));
  useEffect(() => {
    const t = setInterval(() => setRelogio(relogioDasVidas(perfil)), 5000);
    return () => clearInterval(t);
  }, [perfil]);

  if (vidas > 0) return (
    <div style={{ ...FOLHA, paddingBottom: 100 }}>
      <div role="status" style={{ width: "100%", maxWidth: 380, margin: "auto 0", textAlign: "center" }}>
        <div className="quem-grande" style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><PersonagemVivo nome="jonas" gesto="feliz" largura={170} /></div>
        <h2 style={{ fontSize: 26, fontWeight: 900, color: DS.t0, marginBottom: 8 }}>{vidas === 1 ? "Você ganhou uma vida" : `Você tem ${vidas} vidas`}</h2>
        <p style={{ fontSize: 16, fontWeight: 700, color: DS.t1, marginBottom: 24 }}>Já dá para jogar de novo.</p>
        <button onClick={onJogar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17 }}>Jogar</button>
      </div>
    </div>
  );

  return (
    <div style={{ ...FOLHA, paddingBottom: 100 }}>
      <div style={{ width: "100%", maxWidth: "380px", margin: "auto 0", textAlign: "center" }}>
        <div className="quem-grande" style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><PersonagemVivo nome="jonas" gesto="triste" largura={170} /></div>
        <h2 style={{ fontSize: "26px", fontWeight: "900", color: DS.t0, marginBottom: "8px" }}>
          Suas vidas acabaram
        </h2>
        <p style={{ fontSize: "13px", color: DS.t2, fontStyle: "italic", marginBottom: "28px", lineHeight: 1.7 }}>
          &ldquo;Esperai no Senhor, tende bom ânimo e Ele fortalecerá o vosso coração.&rdquo;
          <br /><span style={{ fontSize: "13px", fontStyle: "normal", color: DS.t3 }}>Salmos 27:14</span>
        </p>

        {/* Opção esperar */}
        <button onClick={onVoltar} className="btn-outline" style={{
          width: "100%", padding: "14px 20px", marginBottom: "12px",
          display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px",
        }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}><Ico nome="relogio" size={26} />Próxima vida</span>
          <span style={{ color: DS.t2, fontWeight: "400" }}>{minutos} min</span>
        </button>

        <button onClick={onPremium} className="opcao" style={{ marginBottom: 18 }}>
          <Ico nome="coroa" size={28} cor="#FFC21A" /><span style={{ flex: 1 }}>Discípulo Premium</span><span style={{ fontSize: 14, color: DS.t2 }}>Em breve</span>
        </button>
        <button onClick={onVoltar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17 }}>Voltar ao início</button>
      </div>
    </div>
  );
}

// ── Tela ADMIN ────────────────────────────────────────────────────
function TelaAdmin({ onVoltar }: { onVoltar: () => void }) {
  const [usuarios, setUsuarios] = useState<PerfilAdmin[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [resettando, setResettando] = useState<string | null>(null);
  const [confirmarId, setConfirmarId] = useState<string | null>(null);
  const [confirmarTodos, setConfirmarTodos] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);

  useEffect(() => {
    carregarTodosPerfis().then(lista => { setUsuarios(lista); setCarregando(false); });
  }, []);

  async function executarReset(userId: string) {
    const nome = usuarios.find(u => u.id === userId)?.nome ?? "usuário";
    setConfirmarId(null);
    setResettando(userId);
    const ok = await resetarPerfilAdmin(userId);
    setMensagem(ok ? `${nome} resetado com sucesso` : `Não foi possível resetar ${nome}`);
    setResettando(null);
    carregarTodosPerfis().then(setUsuarios);
    setTimeout(() => setMensagem(null), 4000);
  }

  async function executarResetTodos() {
    setConfirmarTodos(false);
    setCarregando(true);
    let feitos = 0;
    for (const u of usuarios) {
      if (await resetarPerfilAdmin(u.id)) feitos++;
    }
    setMensagem(`${feitos} de ${usuarios.length} usuários resetados`);
    setCarregando(false);
    carregarTodosPerfis().then(setUsuarios);
    setTimeout(() => setMensagem(null), 4000);
  }

  return (
    <div className="coluna" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: DS.bg }}>
      <Topo titulo="Painel Admin" onVoltar={onVoltar}><span className="badge badge-gray">{carregando ? "Carregando..." : `${usuarios.length} usuários`}</span></Topo>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 120px" }}>
        {mensagem && (
          <div style={{ background: DS.successBg, color: DS.success, border: `1px solid ${DS.success}`, padding: "12px 16px", borderRadius: "10px", marginBottom: "16px", fontSize: "13px", fontWeight: "600" }}>
            {mensagem}
          </div>
        )}

        {!carregando && usuarios.length <= 1 && (
          <div className="card-verbum" style={{ padding: "14px 16px", marginBottom: "16px", borderLeft: `4px solid ${DS.warn}` }}>
            <p style={{ fontSize: "13px", fontWeight: "700", color: DS.goldDk, marginBottom: "6px" }}>Falta atualizar o banco</p>
            <p style={{ fontSize: "15px", color: DS.t1, lineHeight: 1.6 }}>
              Para ver e gerenciar todos os usuários, execute o arquivo <strong>supabase/01-funcoes-do-jogo.sql</strong> no painel SQL do Supabase.
            </p>
          </div>
        )}

        {!confirmarTodos ? (
          <button onClick={() => setConfirmarTodos(true)}
            style={{ width: "100%", padding: "13px", fontSize: "13px", fontWeight: "700", marginBottom: "16px", borderRadius: "12px", border: `1.5px solid ${DS.error}`, background: DS.card, color: DS.error, cursor: "pointer" }}>
            Resetar Todos os Usuários
          </button>
        ) : (
          <div className="card-verbum" style={{ padding: "16px", marginBottom: "16px", borderLeft: `4px solid ${DS.error}` }}>
            <p style={{ fontSize: "13px", fontWeight: "600", color: DS.error, marginBottom: "12px" }}>
              Isso vai resetar {usuarios.length} usuário(s). Confirmar?
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setConfirmarTodos(false)} className="btn-outline" style={{ flex: 1, padding: "10px", fontSize: "13px" }}>Cancelar</button>
              <button onClick={executarResetTodos} style={{ flex: 2, padding: "10px", fontSize: "13px", fontWeight: "700", borderRadius: "12px", border: "none", background: DS.errorForte, color: DS.white, cursor: "pointer" }}>Confirmar Reset Geral</button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {carregando ? (
            <div style={{ textAlign: "center", padding: "40px", color: DS.t3, fontStyle: "italic" }}>Carregando usuários...</div>
          ) : usuarios.map(u => {
            const dataReg = new Date(u.criado_em).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "2-digit" });
            const ehAdminUser = ADMIN_EMAILS.includes(u.email);
            return (
              <div key={u.id} className="card-verbum" style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: DS.t0 }}>{u.nome}</span>
                      {ehAdminUser && <span className="badge badge-purple">ADMIN</span>}
                    </div>
                    <div style={{ fontSize: "13px", color: DS.t3, marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.email}</div>
                  </div>
                  {confirmarId === u.id ? (
                    <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                      <button onClick={() => setConfirmarId(null)} className="btn-outline" style={{ padding: "5px 10px", fontSize: "13px" }}>Não</button>
                      <button onClick={() => executarReset(u.id)} disabled={resettando === u.id} style={{ padding: "5px 10px", fontSize: "13px", fontWeight: "700", borderRadius: "8px", border: "none", background: DS.errorForte, color: DS.white, cursor: "pointer" }}>
                        {resettando === u.id ? "..." : "Confirmar"}
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => setConfirmarId(u.id)} className="btn-outline" style={{ padding: "5px 12px", fontSize: "13px", flexShrink: 0 }}>
                      Resetar
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "13px", color: DS.t2 }}>
                  <span>{u.xp.toLocaleString()} Maná</span>
                  <span>{u.talentos} Talentos</span>
                  <span>{u.sequencia} dias</span>
                  <span style={{ marginLeft: "auto", color: DS.t3 }}>Desde {dataReg}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Tela de configuração (dev sem .env.local) ─────────────────────
function TelaSetup() {
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", padding: "24px" }}>
      <div className="card-verbum" style={{ padding: "28px 24px", maxWidth: "420px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{ fontSize: "40px", marginBottom: "8px" }}>⚙️</div>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: DS.t0 }}>Configurar Backend</h2>
          <p style={{ color: DS.t2, fontSize: "13px", marginTop: "6px" }}>Crie o arquivo <code style={{ background: DS.borderLt, padding: "2px 6px", borderRadius: "4px" }}>.env.local</code> na raiz do projeto</p>
        </div>
        <div style={{ background: DS.bg, borderRadius: "10px", padding: "16px", fontFamily: "monospace", fontSize: "13px", color: DS.t0, marginBottom: "16px", lineHeight: 1.8 }}>
          <div style={{ color: DS.t3, marginBottom: "4px" }}># .env.local</div>
          <div>NEXT_PUBLIC_SUPABASE_URL=<span style={{ color: DS.sky }}>https://xxx.supabase.co</span></div>
          <div>NEXT_PUBLIC_SUPABASE_ANON_KEY=<span style={{ color: DS.sky }}>sua_chave_aqui</span></div>
        </div>
        <ol style={{ fontSize: "13px", color: DS.t1, paddingLeft: "20px", lineHeight: 2 }}>
          <li>Acesse <strong>supabase.com</strong> e crie um projeto gratuito</li>
          <li>Vá em <strong>Settings → API</strong> e copie URL + anon key</li>
          <li>Cole no <code>.env.local</code> e execute o <strong>supabase-schema.sql</strong></li>
          <li>Reinicie o servidor com <code>npm run dev</code></li>
        </ol>
      </div>
    </div>
  );
}

// ── App principal ─────────────────────────────────────────────────
export default function App() {
  return supabaseConfigured ? <Jogo /> : <TelaSetup />;
}

// Para onde o botão voltar do celular leva em cada tela. As outras voltam para o início.
const TELA_ANTERIOR: Partial<Record<Tela, Tela>> = { cadastro: "login", criar_personagem: "perfil", planos: "perfil", admin: "perfil" };
const SEM_INTERNET = "Sem conexão. Seu avanço está guardado neste aparelho e vai para a conta quando a internet voltar.";
const SESSAO_ACABOU = "Sua sessão terminou. Entre de novo para continuar.";

function Jogo() {
  const [abertura, setAbertura] = useState<"abrindo" | "falhou" | "pronta">("abrindo");
  const [aviso, setAviso] = useState("");
  const [recadoLogin, setRecadoLogin] = useState("");
  const [tela, setTela] = useState<Tela>("login");
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const perfilRef = useRef<Perfil | null>(null); // sempre o mais novo, para o que termina depois de uma espera
  const diaAberto = useRef(""); // último dia em que iniciar_sessao contou a sequência
  const saindoDaConta = useRef(false);
  const trocandoSenha = useRef(veioTrocarSenha);
  const abrindoAgora = useRef(0); // número da última abertura. Uma mais velha que termina depois é ignorada
  const [vidasAtivas, setVidasAtivas] = useState(VIDAS_MAX);
  const [trilha, setTrilha] = useState<Trilha>("VT"); // última trilha aberta
  const [capitulo, setCapitulo] = useState<CapituloPronto | null>(null);
  const [progressoIds, setProgressoIds] = useState<Set<string>>(new Set());
  const [recordes, setRecordes] = useState<Record<string, number>>({});
  const [antigo, setAntigo] = useState<Record<string, number>>({});
  const progressoEtapas = contarEtapas(recordes, antigo);
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [lendoHistoria, setLendoHistoria] = useState(false);
  const [saindoDaLicao, setSaindoDaLicao] = useState(false);
  const [missoesCompletas, setMissoesCompletas] = useState<MissaoConcluida[]>([]);
  const [resultadoState, setResultadoState] = useState({ acertos: 0, total: 0, xp: 0, talentos: 0, repetido: false, novasPecas: [] as string[], nivelAntes: 1, capituloCompleto: false, pendente: false });

  const trocarPerfil = useCallback((p: Perfil) => {
    perfilRef.current = p;
    setPerfil(p);
    setVidasAtivas(calcularVidasAtuais(p));
    // Visitante não tem conta: os pontos ficam no aparelho
    if (p.id === ID_DEMO) gravarLocal("gq_perfil_demo", { xp: p.xp, talentos: p.talentos, armadura: p.armadura });
  }, []);

  const abrirPerfil = useCallback((p: Perfil, recs: Record<string, number>, completos: string[], missoes: MissaoConcluida[]) => {
    trocarPerfil(p);
    setRecordes(recs);
    setProgressoIds(new Set(completos));
    setMissoesCompletas(missoes);
    setAntigo(p.id === ID_DEMO ? {} : avancoAntigo(p));
    const salva = lerLocal<string>("gq_trilha", "VT");
    setTrilha(salva in TRILHAS ? salva as Trilha : "VT");
  }, [trocarPerfil]);

  const abrirDemo = useCallback((destino: Tela, recado = "") => {
    abrindoAgora.current++;
    const recs = lerLocal<Record<string, number>>(chaveLocal("gq_recordes", ID_DEMO), {});
    abrirPerfil(criarPerfilDemo(), recs, capitulosCompletos(contarEtapas(recs)), lerLocal<MissaoConcluida[]>(chaveLocal("gq_missoes", ID_DEMO), []));
    setRecadoLogin(recado);
    setAviso("");
    setTela(destino);
    setAbertura("pronta");
  }, [abrirPerfil]);

  // Envia o que ficou guardado. Se a sessão acabou, o que falta continua guardado para o próximo login.
  const sincronizar = useCallback(async (): Promise<boolean> => {
    const id = perfilRef.current?.id;
    if (!id || id === ID_DEMO) return true;
    const { perfil: novo, falha } = await enviarPendentes(id);
    if (perfilRef.current?.id !== id) return false; // saiu da conta durante a espera
    if (novo) trocarPerfil(novo);
    if (falha === "sessao") { apagarLocal("gq_conta"); abrirDemo("login", SESSAO_ACABOU); }
    else setAviso(falha === "rede" ? SEM_INTERNET : "");
    return !falha;
  }, [trocarPerfil, abrirDemo]);

  // Virou o dia com o app aberto: conta a sequência e o prêmio do dia sem mudar de tela
  const conferirDia = useCallback(async () => {
    const id = perfilRef.current?.id;
    if (!id || id === ID_DEMO || diaAberto.current === hojeBrasil()) return;
    const dia = hojeBrasil();
    const { perfil: novo } = await iniciarSessao();
    if (novo?.id !== id || perfilRef.current?.id !== id) return;
    diaAberto.current = dia;
    trocarPerfil(novo);
  }, [trocarPerfil]);

  // Abre a conta logada. Devolve false se não deu para carregar.
  const abrirConta = useCallback(async (): Promise<boolean> => {
    const minha = ++abrindoAgora.current, dia = hojeBrasil();
    const passada = () => minha !== abrindoAgora.current; // outra abertura começou e cuida do resto
    const { perfil: p } = await iniciarSessao();
    if (passada()) return true;
    if (!p) return false;
    diaAberto.current = dia;
    let dados;
    try {
      dados = await Promise.all([carregarProgresso(p.id), carregarEtapas(p.id), carregarMissoes(p.id).catch(() => [])]);
    } catch { return passada(); }
    if (passada()) return true;
    const [progresso, doBanco, missoes] = dados;

    // Conta nova leva o que a pessoa jogou como visitante. Conta com progresso fica como está.
    if (progresso.length === 0 && Object.keys(doBanco).length === 0) {
      const doVisitante = lerPendentes(p.id).length === 0 ? etapasDoVisitante() : [], avatar = lerLocal<Avatar | null>("gq_avatar_demo", null);
      if (doVisitante.length > 0) {
        guardarPendentes(p.id, ...doVisitante);
        apagarLocal(chaveLocal("gq_recordes", ID_DEMO), "gq_etapas_demo", "gq_perfil_demo");
      }
      if (avatar && !p.avatar) {
        p.avatar = avatar;
        if (await salvarAvatar(p.id, avatar)) apagarLocal("gq_avatar_demo");
        if (passada()) return true;
      }
    }

    const recs = juntarPendentes(doBanco, lerPendentes(p.id));
    abrirPerfil(p, recs, [
      ...progresso.filter(x => x.completo).map(x => `${x.trilha}_${x.capitulo_id}`),
      ...capitulosCompletos(contarEtapas(recs)),
    ], juntarMissoes(p, missoes));
    gravarLocal("gq_conta", 1);
    setRecadoLogin("");
    setTela(trocandoSenha.current ? "nova_senha" : lerLocal<number>("gq_novo_usuario", 0) === 1 ? "criar_personagem" : "home");
    setAbertura("pronta");
    sincronizar();
    return true;
  }, [abrirPerfil, sincronizar]);

  // Checa a sessão ao abrir. Quem nunca entrou começa como visitante.
  // Quem tem conta não vira visitante por causa de internet ruim.
  const abrirApp = useCallback(async () => {
    const minha = ++abrindoAgora.current;
    const tinhaConta = lerLocal<number>("gq_conta", 0) === 1; // lido antes, porque o aviso de saída do Supabase apaga
    const limite = setTimeout(() => setAbertura(a => a === "abrindo" ? "falhou" : a), 8000);
    const { estado, id } = await sessaoAtual().catch((): Sessao => ({ estado: "rede" }));
    // Decidido uma vez só, na primeira abertura desta versão
    if (estado !== "rede" && lerLocal("gq_missoes_dono", null) === null) gravarLocal("gq_missoes_dono", id ?? "");
    if (minha !== abrindoAgora.current) { clearTimeout(limite); return; }
    if (estado === "nenhuma") {
      apagarLocal("gq_conta");
      if (linkVencido) abrirDemo("login", "Esse link venceu ou já foi usado. Peça outro em Esqueci minha senha.");
      else if (trocandoSenha.current) { trocandoSenha.current = false; abrirDemo("login", "Não consegui abrir o link da senha nova. Confira a internet e toque nele de novo."); }
      else abrirDemo(tinhaConta ? "login" : "home", tinhaConta ? SESSAO_ACABOU : "");
    } else if (estado === "rede" || !(await abrirConta())) {
      setAbertura(a => a === "abrindo" ? "falhou" : a);
    }
    clearTimeout(limite);
  }, [abrirConta, abrirDemo]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- só muda o estado depois de falar com o banco
    abrirApp();
    const { data: sub } = supabase.auth.onAuthStateChange((event, sessao) => {
      const aberta = perfilRef.current?.id, ehConta = !!aberta && aberta !== ID_DEMO;
      // Outra pessoa entrou em outra aba. O Supabase pede para não o chamar de dentro deste aviso.
      if ((event === "SIGNED_IN" || event === "PASSWORD_RECOVERY") && ehConta && sessao?.user.id !== aberta) setTimeout(abrirConta);
      // O aviso chega em todas as abas, e só a que abriu o link troca a senha
      if (event === "PASSWORD_RECOVERY" && veioTrocarSenha) { trocandoSenha.current = true; setTela("nova_senha"); }
      if (event !== "SIGNED_OUT" || !ehConta) return; // na abertura quem decide é abrirApp
      apagarLocal("gq_conta");
      abrirDemo("login", saindoDaConta.current ? "" : SESSAO_ACABOU);
    });
    return () => sub.subscription.unsubscribe();
  }, [abrirApp, abrirConta, abrirDemo]);

  // A internet voltou ou a pessoa voltou para o app
  useEffect(() => {
    const voltou = () => {
      if (document.visibilityState !== "visible") return;
      conferirDia();
      const id = perfilRef.current?.id;
      if (id && lerPendentes(id).length > 0) sincronizar();
    };
    window.addEventListener("online", voltou);
    document.addEventListener("visibilitychange", voltou);
    return () => {
      window.removeEventListener("online", voltou);
      document.removeEventListener("visibilitychange", voltou);
    };
  }, [conferirDia, sincronizar]);

  // Botão voltar do celular. Fora do início existe sempre uma entrada a mais no histórico:
  // o voltar consome essa entrada em vez de fechar o app.
  const temEntrada = useRef(false);
  useEffect(() => {
    if (abertura !== "pronta") return;
    if (window.history.state?.discypulo) temEntrada.current = true; // sobrou de antes de recarregar a página
    const guardar = () => { window.history.pushState({ discypulo: true }, ""); temEntrada.current = true; };
    if (tela !== "home" && !temEntrada.current) guardar();
    const voltar = () => {
      if (window.history.state?.discypulo) { temEntrada.current = true; return; }
      if (!temEntrada.current) return;
      temEntrada.current = false;
      trocandoSenha.current = false;
      setRecadoLogin("");
      const semAvatar = tela === "criar_personagem" && lerLocal<number>("gq_novo_usuario", 0) === 1;
      if (semAvatar) apagarLocal("gq_novo_usuario");
      if (tela === "home") window.history.back();
      else if (tela === "jogo" && !lendoHistoria) { guardar(); setSaindoDaLicao(v => !v); }
      else setTela(semAvatar ? "home" : TELA_ANTERIOR[tela] ?? "home");
    };
    window.addEventListener("popstate", voltar);
    return () => window.removeEventListener("popstate", voltar);
  }, [tela, lendoHistoria, abertura]);

  // Desbloquear AudioContext no primeiro gesto (iOS exige ser síncrono)
  useEffect(() => {
    const unlock = () => { try { sfxClick(); } catch {} };
    document.addEventListener("touchstart", unlock, { once: true, passive: true });
    document.addEventListener("click", unlock, { once: true });
    return () => {
      document.removeEventListener("touchstart", unlock);
      document.removeEventListener("click", unlock);
    };
  }, []);

  // Recarrega vidas a cada minuto
  useEffect(() => {
    if (!perfil) return;
    const t = setInterval(() => setVidasAtivas(calcularVidasAtuais(perfil)), 60000);
    return () => clearInterval(t);
  }, [perfil]);

  // Se demorar, a tela segue e o envio termina por trás
  const salvarAgora = () => comLimite(conferirDia().then(sincronizar), 7000, false);

  async function handleConcluirQuiz(acertos: number) {
    if (!perfil || !capitulo) return;
    const chave = `${trilha}_${capitulo.id}`, chaveEtapa = `${chave}_${etapaAtual}`;
    const total = capitulo.etapas[etapaAtual].length;
    const ehConta = perfil.id !== ID_DEMO;

    // Guarda antes de qualquer espera: se o app fechar agora, a lição não se perde
    const jaEsperavam = lerPendentes(perfil.id).length > 0;
    if (ehConta) guardarPendentes(perfil.id, { tipo: "etapa", trilha, capitulo: capitulo.id, etapa: etapaAtual, acertos });

    // O prêmio mostrado usa o recorde do banco, que pode ter mudado em outro aparelho
    let recorde: number | undefined = recordes[chaveEtapa];
    if (ehConta && !jaEsperavam) {
      const doBanco = await comLimite(carregarRecorde(perfil.id, trilha, capitulo.id, etapaAtual).catch(() => undefined), 3000, undefined);
      if (doBanco !== undefined) recorde = Math.max(doBanco, recorde ?? 0);
    }
    const ganho = ganhoDoQuiz(acertos, total, recorde);
    const novosRecordes = { ...recordes, [chaveEtapa]: Math.max(acertos, recorde ?? 0) };

    // Refazer uma etapa antiga nunca reduz o avanço. O capítulo fecha quando todas estiverem feitas.
    const completo = (contarEtapas(novosRecordes)[chave] ?? 0) >= capitulo.etapas.length;
    const completos = new Set(progressoIds);
    if (completo) completos.add(chave);

    let salvou = true;
    const antes = perfilRef.current ?? perfil;
    if (ehConta) {
      salvou = await salvarAgora();
      if (!salvou) setAviso(""); // a tela de resultado já conta que ficou guardado
    }
    if (perfilRef.current?.id !== perfil.id) return; // a sessão acabou no meio: a tela de login já abriu
    if (!ehConta || !salvou) {
      const contagens = Object.fromEntries(Object.keys(TRILHAS).map(t => [t, 0])) as Record<Trilha, number>;
      completos.forEach(id => { contagens[id.split("_")[0] as Trilha]++; });
      const base = perfilRef.current;
      const local = { ...base, xp: base.xp + ganho.xp, talentos: base.talentos + ganho.talentos };
      trocarPerfil({ ...local, armadura: verificarArmaduraDesbloqueios(local, contagens) });
    }
    const depois = perfilRef.current;
    if (!ehConta) gravarLocal(chaveLocal("gq_recordes", ID_DEMO), novosRecordes);
    setRecordes(novosRecordes);
    setProgressoIds(completos);
    const novasPecas = (Object.keys(depois.armadura) as (keyof typeof depois.armadura)[]).filter(k => depois.armadura[k] && !antes.armadura[k]);
    setResultadoState({
      acertos, total, xp: ganho.xp, talentos: ganho.talentos, repetido: recorde !== undefined, novasPecas,
      nivelAntes: nivelDe(depois.xp - ganho.xp), capituloCompleto: completo, pendente: !salvou,
    });
    setTela("resultado");
  }

  async function handleConcluirMissao(mc: MissaoConcluida) {
    const { xp = 0, talentos = 0 } = MISSOES.find(m => m.id === mc.missaoId) ?? {};
    if (!perfil) return { xp, talentos, pendente: false };
    const novo = [...missoesCompletas, mc];
    setMissoesCompletas(novo);
    gravarLocal(chaveLocal("gq_missoes", perfil.id), novo);
    let salvou = true;
    if (perfil.id !== ID_DEMO) {
      guardarPendentes(perfil.id, { tipo: "missao", missaoId: mc.missaoId, data: mc.data });
      const feitas = await comLimite(carregarMissoes(perfil.id, false).catch(() => []), 3000, []);
      salvou = await salvarAgora();
      if (!salvou) setAviso("");
      if (feitas.some(m => m.data === mc.data)) return { xp: 0, talentos: 0, pendente: false };
    }
    const base = perfilRef.current;
    if (base?.id === perfil.id && (!salvou || base.id === ID_DEMO)) trocarPerfil({ ...base, xp: base.xp + xp, talentos: base.talentos + talentos });
    return { xp, talentos, pendente: !salvou };
  }

  // Desconta na hora do erro, para valer mesmo se a pessoa sair no meio do quiz
  async function handlePerderVida() {
    const atual = perfilRef.current;
    if (!atual) return;
    trocarPerfil({ ...atual, ...descontarVida(atual) });
    if (atual.id !== ID_DEMO) await perderVida();
  }

  function abrirTrilha(t: Trilha) {
    setTrilha(t);
    gravarLocal("gq_trilha", t);
    setTela("home");
  }

  function jogar() {
    if (!perfil) return;
    const vidas = calcularVidasAtuais(perfil); // a contagem da tela pode ter até um minuto de atraso
    setVidasAtivas(vidas);
    setSaindoDaLicao(false);
    setTela(vidas > 0 ? "jogo" : "sem_vidas");
  }

  async function handleSair() {
    saindoDaConta.current = true;
    trocandoSenha.current = false;
    abrindoAgora.current++;
    apagarLocal("gq_conta");
    await sairDaConta();
    abrirDemo("login");
    saindoDaConta.current = false;
  }

  // Fim da lição: os botões da tela nova ficam onde estava o Continuar
  const [telaAntes, setTelaAntes] = useState(tela), [trocaDaLicao, setTrocaDaLicao] = useState(0);
  if (telaAntes !== tela) {
    setTelaAntes(tela);
    if (tela === "sem_vidas" || telaAntes === "resultado") setTrocaDaLicao(trocaDaLicao + 1);
  }
  const ignorarToque = useIgnorarToqueDuplo(trocaDaLicao);

  // ── Roteamento ─────────────────────────────────────────────────
  if (abertura !== "pronta") return <TelaAbrindo falhou={abertura === "falhou"} onTentar={() => { setAbertura("abrindo"); abrirApp(); }} onSair={handleSair} />;

  if (tela === "nova_senha") return (
    <TelaNovaSenha onPronto={async () => {
      trocandoSenha.current = false;
      if (await abrirConta()) return true;
      trocandoSenha.current = true;
      return false;
    }} />
  );

  if (tela === "login") return (
    <TelaLogin
      key={recadoLogin}
      recado={recadoLogin}
      onLogin={abrirConta}
      onVisitante={() => { setRecadoLogin(""); setTela("home"); }}
      onCadastro={() => setTela("cadastro")}
    />
  );

  if (tela === "cadastro") return (
    <TelaCadastro
      onCadastrado={abrirConta}
      onVoltar={() => setTela("login")}
    />
  );

  if (tela === "criar_personagem" && perfil) return (
    <TelaCriarPersonagem
      perfil={perfil}
      onVoltar={lerLocal<number>("gq_novo_usuario", 0) === 1 ? undefined : () => setTela("perfil")}
      onConcluir={(avatar, salvou) => {
        const atual = perfilRef.current; // pode ter mudado enquanto o avatar era salvo
        if (atual?.id !== perfil.id) return;
        trocarPerfil({ ...atual, avatar });
        setAviso(salvou ? "" : "Não consegui salvar seu avatar. Confira a internet e salve de novo.");
        setTela("home");
      }}
    />
  );

  if (!perfil) return null;

  const missaoHojeObj = getMissaoHoje();
  const hoje = hojeBrasil();
  const missaoConcluidaHoje = missoesCompletas.some(mc => mc.missaoId === missaoHojeObj.id && mc.data === hoje);

  const mostrarNav = tela !== "jogo" && tela !== "resultado";

  let conteudo: React.ReactNode = null;
  if (tela === "home") conteudo = (
    <TelaHome
      key={trilha}
      perfil={perfil} vidas={vidasAtivas} trilha={trilha}
      completos={progressoIds} progressoEtapas={progressoEtapas} recordes={recordes} onTrilha={abrirTrilha}
      visitante={perfil.id === ID_DEMO}
      onTrilhas={() => setTela("trilhas")}
      onEntrar={() => setTela("login")}
      onEtapa={(cap, idx) => {
        setCapitulo(cap); setEtapaAtual(idx);
        setLendoHistoria(historiaDaEtapa(trilha, cap.id, idx).length > 0);
        jogar();
      }}
    />
  );
  else if (tela === "perfil") conteudo = (
    <TelaPerfil
      perfil={perfil} visitante={perfil.id === ID_DEMO}
      onPersonagem={() => setTela("criar_personagem")}
      onPlanos={() => setTela("planos")}
      onSair={handleSair}
      onEntrar={() => setTela("login")}
      onAdmin={ADMIN_EMAILS.includes(perfil.email) ? () => setTela("admin") : undefined}
    />
  );
  else if (tela === "armadura") conteudo = (
    <TelaArmadura perfil={perfil} />
  );
  else if (tela === "trilhas") conteudo = (
    <TelaTrilhas
      atual={trilha} completos={progressoIds}
      onEscolher={t => { abrirTrilha(t); }}
      onVoltar={() => setTela("home")}
    />
  );
  else if (tela === "ranking") conteudo = (
    perfil.id === ID_DEMO ? <RankingVisitante onEntrar={() => setTela("login")} /> : <TelaRanking perfil={perfil} />
  );
  else if (tela === "admin" && ADMIN_EMAILS.includes(perfil.email)) conteudo = (
    <TelaAdmin onVoltar={() => setTela("perfil")} />
  );
  else if (tela === "planos") conteudo = (
    <TelaPlanos onVoltar={() => setTela("perfil")} />
  );
  else if (tela === "sem_vidas") conteudo = (
    <TelaSemVidas
      perfil={perfil}
      onJogar={jogar}
      onVoltar={() => setTela("home")}
      onPremium={() => setTela("planos")}
    />
  );
  else if (tela === "missoes") conteudo = (
    <TelaMissoes
      perfil={perfil}
      missoesCompletas={missoesCompletas}
      onConcluir={handleConcluirMissao}
      onVoltar={() => setTela("home")}
    />
  );
  else if (tela === "jogo" && capitulo && lendoHistoria) conteudo = (
    <TelaHistoria
      titulo={capitulo.titulo}
      falas={historiaDaEtapa(trilha, capitulo.id, etapaAtual)}
      personagem={<PersonagemVivo nome={personagemDo(trilha, capitulo) ?? TRILHAS[trilha].rosto} gesto="fala" largura={260} />}
      onFim={() => { sfxClick(); setLendoHistoria(false); }}
      onFechar={() => setTela("home")}
    />
  );
  else if (tela === "jogo" && capitulo) conteudo = (
    <TelaQuiz
      capitulo={capitulo} trilha={trilha} perfil={perfil} vidas={vidasAtivas}
      questoes={capitulo.etapas[etapaAtual]}
      recorde={recordes[`${trilha}_${capitulo.id}_${etapaAtual}`]}
      saindo={saindoDaLicao} onSaindo={setSaindoDaLicao}
      onConcluir={handleConcluirQuiz}
      onPerderVida={handlePerderVida}
      onSemVidas={() => setTela("sem_vidas")}
      onFechar={() => setTela("home")}
    />
  );
  else if (tela === "resultado") conteudo = (
    <TelaResultado
      capitulo={capitulo!}
      narrador={personagemDo(trilha, capitulo!)}
      perfil={perfil}
      nivelAntes={resultadoState.nivelAntes}
      capituloCompleto={resultadoState.capituloCompleto}
      pendente={resultadoState.pendente}
      acertos={resultadoState.acertos}
      total={resultadoState.total}
      xpGanho={resultadoState.xp}
      streakDias={perfil.sequencia}
      talentosGanho={resultadoState.talentos}
      repetido={resultadoState.repetido}
      novasPecas={resultadoState.novasPecas}
      onReiniciar={jogar}
      onVoltar={() => setTela("home")}
    />
  );

  return (
    <div onClickCapture={ignorarToque}>
      <div key={tela} className="tela-entra">{conteudo}</div>
      {aviso && (
        <div role="alert" style={{ position: "fixed", top: 12, left: 16, right: 16, zIndex: 300, maxWidth: 418, margin: "0 auto", background: DS.errorBg, border: `1px solid ${DS.errorBorda}`, borderRadius: 10, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: DS.error }}>
          <span style={{ flex: 1 }}>{aviso}</span>
          <button onClick={() => setAviso("")} style={{ background: "none", border: "none", color: DS.error, fontWeight: 700, cursor: "pointer" }}>Fechar</button>
        </div>
      )}
      {mostrarNav && (
        <BarraNavGlobal tela={tela} onIr={setTela} missaoPendente={!missaoConcluidaHoje} perfil={perfil} />
      )}
    </div>
  );
}
