"use client";
import { useState, useEffect, useCallback } from "react";
import type { Questao, Capitulo } from "@/types";
import { TRILHAS, historiaDaEtapa, prepararQuestao, semPontuacao, type TrilhaId, type CapituloPronto } from "@/data";
import { Confete, Contador, CombinarPares, TelaHistoria, Estouro, Estrelas, Chama } from "@/components/Efeitos";
import { supabase, supabaseConfigured, Perfil } from "@/lib/supabase";
import {
  VIDAS_MAX, XP_REPETICAO, PECAS_ARMADURA, ganhoDoQuiz,
  calcularVidasAtuais, minutosProxVida,
  descontarVida, hojeBrasil, iniciarSessao, perderVida, concluirEtapa, concluirMissao,
  carregarProgresso, carregarEtapas, carregarMissaoDoDia, salvarAvatar, verificarArmaduraDesbloqueios,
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
  success: "#1E8A50", successBg: "#DDF6E8", warn: "#FFC21A",
  error: "#D92F44", errorBg: "#FFE9EB", errorBorda: "#FFA9B3", errorForte: "#D92F44",
  t0: "#2B3A55", t1: "#4A5874", t2: "#64718C", t3: "#6F7C96",
  border: "#DEE4EE", borderLt: "#E9EDF4",
};

type Tela = "login" | "cadastro" | "criar_personagem" | "home" | "trilhas" | "perfil" | "jogo" | "resultado" | "armadura" | "ranking" | "missoes" | "admin" | "planos" | "sem_vidas";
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

// Visitante e conta logada guardam o progresso local em chaves separadas
const chaveLocal = (base: "gq_etapas" | "gq_missoes" | "gq_recordes", perfilId: string) => perfilId === ID_DEMO ? `${base}_demo` : base;

// Etapas feitas por capítulo. Junta o que está na conta com o que ficou só no aparelho antes de existir no banco.
function contarEtapas(recordes: Record<string, number>, local: Record<string, number>) {
  const total = { ...local };
  for (const chave of Object.keys(recordes)) {
    const corte = chave.lastIndexOf("_");
    const capitulo = chave.slice(0, corte);
    total[capitulo] = Math.max(total[capitulo] ?? 0, Number(chave.slice(corte + 1)) + 1);
  }
  return total;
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

// ── Tela LOGIN ────────────────────────────────────────────────────
function TelaLogin({ onLogin, onCadastro, onVisitante }: { onLogin: () => Promise<boolean>; onCadastro: () => void; onVisitante: () => void }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (!email || !senha) { setErro("Preencha email e senha."); return; }
    setCarregando(true); setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) setErro("Email ou senha incorretos.");
    else if (!(await onLogin())) setErro("Não consegui carregar seu perfil. Tente de novo em instantes.");
    setCarregando(false);
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center", padding: "20px", overflowY: "auto" }}>
      <main style={{ width: "100%", maxWidth: "400px", margin: "auto 0" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 0, margin: "0 -10px 12px" }}>
            <PersonagemVivo nome="davi" largura={104} />
            <PersonagemVivo nome="jesus" largura={138} gesto="acena" />
            <PersonagemVivo nome="ester" largura={104} />
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: "900", color: DS.blueDk, marginTop: "0", letterSpacing: "-0.03em", lineHeight: 1 }}>
            Discypulo
          </h1>
          <p style={{ color: DS.t2, fontSize: "16px", fontWeight: 700, marginTop: "6px" }}>Uma jornada pela Palavra de Deus</p>
        </div>

        <div className="card-verbum" style={{ padding: "28px 24px" }}>
          <h2 style={{ fontSize: "17px", fontWeight: "700", color: DS.t0, marginBottom: "20px", textAlign: "center", letterSpacing: "-0.01em" }}>
            Entrar
          </h2>

          {erro && (
            <div style={{ background: DS.errorBg, border: `1px solid ${DS.errorBorda}`, borderRadius: "8px", padding: "10px 12px", marginBottom: "14px", color: DS.error, fontSize: "13px" }}>
              {erro}
            </div>
          )}

          <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: DS.t1, marginBottom: "6px", letterSpacing: "0.02em" }}>E-mail</label>
          <input
            type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="input-verbum"
            style={{ marginBottom: "14px" }}
          />

          <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: DS.t1, marginBottom: "6px", letterSpacing: "0.02em" }}>Senha</label>
          <input
            type="password" value={senha} onChange={e => setSenha(e.target.value)}
            onKeyDown={e => e.key === "Enter" && entrar()}
            placeholder="••••••••"
            className="input-verbum"
            style={{ marginBottom: "20px" }}
          />

          <button
            onClick={entrar} disabled={carregando}
            className="btn-primary"
            style={{ width: "100%", padding: "14px", fontSize: "15px", marginBottom: "12px" }}
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>

          <button
            onClick={onCadastro}
            className="btn-outline"
            style={{ width: "100%", padding: "13px", fontSize: "14px" }}
          >
            Criar conta grátis
          </button>
          <button
            onClick={onVisitante}
            style={{ width: "100%", padding: "12px 0 0", fontSize: "13px", background: "none", border: "none", color: DS.t2, cursor: "pointer" }}
          >
            Continuar como visitante
          </button>
        </div>
      </main>
    </div>
  );
}

// ── Tela CADASTRO ─────────────────────────────────────────────────
function TelaCadastro({ onCadastrado, onVoltar }: { onCadastrado: () => Promise<boolean>; onVoltar: () => void }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    if (!nome || !email || !senha) { setErro("Preencha todos os campos."); return; }
    if (senha.length < 6) { setErro("Senha deve ter ao menos 6 caracteres."); return; }
    setCarregando(true); setErro("");
    const { error } = await supabase.auth.signUp({
      email, password: senha,
      options: { data: { nome } },
    });
    if (error) setErro(error.message);
    else {
      localStorage.setItem("gq_novo_usuario", "1");
      if (!(await onCadastrado())) setErro("Conta criada, mas não consegui entrar. Volte e faça login com seu email e senha.");
    }
    setCarregando(false);
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center", padding: "20px", overflowY: "auto" }}>
      <main style={{ width: "100%", maxWidth: "400px", margin: "auto 0" }}>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 900, color: DS.t0, letterSpacing: "-0.03em" }}>
            Criar Conta
          </h1>
          <p style={{ fontSize: "14px", color: DS.t2, marginTop: "4px" }}>Comece sua jornada bíblica hoje</p>
        </div>

        <div className="card-verbum" style={{ padding: "28px 24px" }}>
          {erro && (
            <div style={{ background: DS.errorBg, border: `1px solid ${DS.errorBorda}`, borderRadius: "8px", padding: "10px 12px", marginBottom: "14px", color: DS.error, fontSize: "13px" }}>
              {erro}
            </div>
          )}

          {([["Nome", "text", "Seu nome na jornada"], ["E-mail", "email", "seu@email.com"], ["Senha", "password", "Mínimo 6 caracteres"]] as const).map(([label, type, placeholder], i) => (
            <div key={label}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: DS.t1, marginBottom: "6px", letterSpacing: "0.02em" }}>{label}</label>
              <input
                type={type}
                value={[nome, email, senha][i]}
                onChange={e => [setNome, setEmail, setSenha][i](e.target.value)}
                placeholder={placeholder}
                className="input-verbum"
                style={{ marginBottom: "14px" }}
              />
            </div>
          ))}

          <button onClick={cadastrar} disabled={carregando} className="btn-primary"
            style={{ width: "100%", padding: "14px", fontSize: "15px", marginBottom: "12px" }}>
            {carregando ? "Criando conta..." : "Criar Conta"}
          </button>
          <button onClick={onVoltar} className="btn-outline"
            style={{ width: "100%", padding: "13px", fontSize: "14px" }}>
            Voltar
          </button>
        </div>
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
    localStorage.removeItem("gq_novo_usuario");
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
    <div style={{ position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center" }}>
      <main style={{ width: "100%", maxWidth: "450px", display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "14px 16px 6px", minHeight: "52px" }}>
          {onVoltar && (
            <button onClick={onVoltar} aria-label="Voltar" style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", color: "var(--text-2)" }}>
              {SETA}
            </button>
          )}
          <h1 style={{ fontSize: "20px", fontWeight: 900, color: DS.t0, letterSpacing: "-0.01em" }}>{onVoltar ? "Seu avatar" : "Crie seu avatar"}</h1>
        </div>

        <div style={{ margin: "0 16px", padding: "12px 0 10px", borderRadius: "var(--r-xl)", background: DS.blueTint, display: "flex", justifyContent: "center", alignItems: "flex-end", flexShrink: 0 }}>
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

        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "4px 16px 20px" }}>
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

        <div style={{ padding: "12px 16px 24px", borderTop: `1px solid ${DS.borderLt}`, flexShrink: 0 }}>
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
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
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
function TelaHome({ perfil, vidas, trilha, completos, progressoEtapas, visitante, onTrilhas, onEntrar, onEtapa }: {
  perfil: Perfil; vidas: number; trilha: Trilha; completos: Set<string>; progressoEtapas: Record<string, number>;
  visitante: boolean; onTrilhas: () => void; onEntrar: () => void; onEtapa: (c: CapituloPronto, etapa: number) => void;
}) {
  const contador = (icone: React.ReactNode, valor: number, cor: string, nome: string) => (
    <span aria-label={`${nome}: ${valor}`} style={{ display: "flex", alignItems: "center", gap: 5, color: cor, fontWeight: 900, fontSize: 16 }}>{icone}{valor.toLocaleString("pt-BR")}</span>
  );
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", justifyContent: "center", background: DS.bg }}>
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div className="status-bar" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 16px" }}>
          <button onClick={() => { sfxClick(); onTrilhas(); }} aria-label={`Trocar trilha. Atual: ${TRILHAS[trilha].titulo}`} style={{ height: 44, width: 52, display: "flex", justifyContent: "center", alignItems: "flex-end", overflow: "hidden", paddingTop: 4, border: `2px solid ${DS.border}`, borderBottomWidth: 4, borderRadius: 13, background: DS.blueTint, cursor: "pointer" }}>
            <span style={{ alignSelf: "flex-start" }}><Personagem nome={TRILHAS[trilha].rosto} altura={48} /></span>
          </button>
          {contador(<Ico nome={perfil.sequencia > 0 ? "chama" : "chamaApagada"} size={24} />, perfil.sequencia, perfil.sequencia > 0 ? "#B85000" : DS.t2, "Dias seguidos")}
          {contador(<Icone nome="talento" size={23} />, perfil.talentos, DS.goldDk, "Talentos")}
          {contador(<Icone nome="mana" size={23} />, perfil.xp, DS.blue, "Maná")}
          {contador(<Ico nome="vida" size={24} />, vidas, DS.error, "Vidas")}
        </div>
        <Caminho
          trilha={trilha} completos={completos} etapasFeitas={progressoEtapas} onEtapa={(c, i) => { sfxClick(); onEtapa(c, i); }}
          mascote={cap => {
            const nome = PERSONAGEM_DO_CAPITULO[`${trilha}_${cap.id}`];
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
  onConcluir: (mc: MissaoConcluida, xp: number, talentos: number) => void;
  onVoltar: () => void;
}) {
  const missao = getMissaoHoje();
  const hoje = hojeBrasil();
  const jaConcluidaHoje = missoesCompletas.find(mc => mc.missaoId === missao.id && mc.data === hoje);
  const [reflexao, setReflexao] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [concluido, setConcluido] = useState(false);
  const [recompensas, setRecompensas] = useState({ xp: 0, talentos: 0 });

  function handleConcluir() {
    if (!reflexao.trim()) return;
    setEnviando(true);
    sfxCapituloCompleto();
    const mc: MissaoConcluida = { missaoId: missao.id, data: hoje, reflexao: reflexao.trim(), xpGanho: missao.xp };
    setTimeout(() => {
      onConcluir(mc, missao.xp, missao.talentos);
      setRecompensas({ xp: missao.xp, talentos: missao.talentos });
      setConcluido(true);
      setEnviando(false);
      setConfirmando(false);
    }, 400);
  }

  if (concluido) return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", justifyContent: "center", zIndex: 110 }}>
      <Confete />
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px 104px" }}>
        <div className="anima-surge" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={190} humor="feliz" />
          <h2 style={{ fontSize: 29, fontWeight: 900, color: DS.goldDk }}>Missão concluída!</h2>
          <p style={{ color: DS.t1, fontSize: 17, fontWeight: 700 }}>{missao.titulo}</p>
          <div style={{ display: "flex", gap: 18, fontSize: 21, fontWeight: 900 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 7, color: DS.blue }}><Icone nome="mana" size={26} />+{recompensas.xp} Maná</span>
            <span style={{ display: "flex", alignItems: "center", gap: 7, color: DS.goldDk }}><Icone nome="talento" size={26} />+{recompensas.talentos} Talentos</span>
          </div>
          <p style={{ fontFamily: "var(--font-verse)", fontSize: 16, color: DS.t1, lineHeight: 1.6 }}>{missao.versiculo}<br /><span style={{ fontSize: 14, fontWeight: 700, color: DS.t2 }}>{missao.referencia}</span></p>
        </div>
        <button onClick={onVoltar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17, marginBottom: 5 }}>Continuar</button>
      </main>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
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
                      "{mc.reflexao}"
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

// ── Tela QUIZ ─────────────────────────────────────────────────────
function TelaQuiz({
  capitulo, trilha, perfil, vidas, questoes: questoesProp, recorde,
  onConcluir, onPerderVida, onSemVidas, onFechar,
}: {
  capitulo: Capitulo; trilha: Trilha; perfil: Perfil; vidas: number;
  questoes: Questao[];
  recorde?: number;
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
  const [feedback, setFeedback] = useState<{ certa: boolean; frase: string } | null>(null);
  const [pistaIdx, setPistaIdx] = useState(1);
  const [ordemToque, setOrdemToque] = useState<number[]>([]);
  const [wrongList, setWrongList] = useState<Questao[]>([]);
  const [phase, setPhase] = useState<"main" | "review-intro" | "review">("main");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [saindo, setSaindo] = useState(false);
  const xpGanho = ganhoDoQuiz(acertos, questoesPrincipais.length, recorde).xp;

  const isReview = phase === "review";
  const questoes = isReview ? wrongList : questoesPrincipais;
  const questaoAtual = isReview ? reviewIdx : idx;
  const q = questoes[questaoAtual];
  const opcoes = getOpcoes(q);
  const correta = getCorreta(q);
  const progressoPct = ((questaoAtual + (confirmada ? 1 : 0)) / questoes.length) * 100;
  const podeVerificar = q.tipo === "ordenar_eventos" ? ordemToque.length === opcoes.length
    : q.tipo === "montar_versiculo" ? ordemToque.length > 0 : selecionada !== null;

  function confirmar() {
    if (confirmada) return;
    if (q.tipo === "ordenar_eventos") corrigir(ordemToque.every((v, i) => v === q.ordemCorreta[i]));
    else if (q.tipo === "montar_versiculo") corrigir(ordemToque.map(i => opcoes[i]).join(" ") === semPontuacao(q.versiculo).join(" "));
    else if (selecionada !== null) corrigir(selecionada === correta);
  }

  function corrigir(certa: boolean) {
    setConfirmada(true);
    const lista = certa ? FRASES_ACERTO : FRASES_ERRO;
    setFeedback({ certa, frase: lista[Math.floor(Math.random() * lista.length)] });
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
    if (vidasRestantes <= 0 && !isReview) { onSemVidas(); return; }
    setFeedback(null); setSelecionada(null); setConfirmada(false); setPistaIdx(1); setOrdemToque([]);
    if (questaoAtual + 1 < questoes.length) {
      if (isReview) setReviewIdx(i => i + 1); else setIdx(i => i + 1);
    } else if (!isReview && wrongList.length > 0) {
      sfxRevisao(); setCombo(0); setPhase("review-intro");
    } else {
      sfxCapituloCompleto();
      onConcluir(acertos);
    }
  }

  const eu = (altura: number, humor: Humor) =>
    <AvatarSvg avatar={avatarDoPerfil(perfil)} armadura={perfil.armadura} nivel={nivelDe(perfil.xp)} altura={altura} humor={humor} />;

  if (phase === "review-intro") return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", justifyContent: "center" }}>
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px" }}>
        <div className="anima-surge" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, textAlign: "center" }}>
          {eu(200, "calmo")}
          <h2 style={{ fontSize: 24, fontWeight: 900, color: DS.t0, letterSpacing: "-0.01em" }}>Vamos rever o que faltou</h2>
          <p style={{ color: DS.t1, fontSize: 16, lineHeight: 1.6 }}>
            {wrongList.length === 1 ? "Uma questão volta agora." : `${wrongList.length} questões voltam agora.`} Aqui você não perde vidas.
          </p>
        </div>
        <button onClick={() => { sfxClick(); setPhase("review"); }} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16 }}>Continuar</button>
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
    } else if (q.tipo === "ordenar_eventos" || q.tipo === "combinar_pares") fala = q.enunciado;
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
          <button key={i} className="opcao" data-estado={estadoDe(i)} disabled={confirmada} onClick={() => escolher(i)}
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
            <button key={i} className="opcao" data-estado={estado} disabled={confirmada}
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
          <button key={i} className={emBloco ? "opcao opcao-bloco" : "opcao"} data-estado={estadoDe(i)} disabled={confirmada} onClick={() => escolher(i)}>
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
          <button onClick={() => setSaindo(true)} aria-label="Sair do quiz" style={{ background: "none", border: "none", color: DS.t2, fontSize: 20, cursor: "pointer", padding: 2 }}><Ico nome="errado" size={30} cor="#A5AFC0" /></button>
          <div className="barra-quiz" role="progressbar" aria-valuenow={Math.round(progressoPct)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso da lição"><div style={{ width: `${Math.max(progressoPct, 4)}%` }} /></div>
          <span key={vidasRestantes} className={vidasRestantes < vidas ? "anima-quebra" : undefined} aria-label={`${vidasRestantes} vidas`} style={{ position: "relative", display: "flex", alignItems: "center", gap: 5, color: DS.error, fontWeight: 900, fontSize: 19 }}>
            <Ico nome="vida" size={27} />
            {vidasRestantes}
            {vidasRestantes < vidas && <span aria-hidden className="sobe-some" style={{ position: "absolute", right: 0, top: 18, fontSize: 15 }}>-1</span>}
          </span>
        </div>

        <div key={`${phase}${questaoAtual}`} className="licao anima-lado">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 26, marginBottom: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: isReview ? DS.goldDk : DS.t2 }}>{isReview ? "Revisão" : capitulo.titulo}</span>
            {combo >= 2
              ? <span key={combo} className="anima-surge" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 900, color: "#B85000", background: "#FFF1E3", borderRadius: 99, padding: "3px 11px" }}><Chama size={13} />{combo} seguidas{combo >= 4 ? ", em chamas!" : "!"}</span>
              : xpGanho > 0 && <span style={{ fontSize: 13, fontWeight: 700, color: DS.blue }}>+{xpGanho} Maná</span>}
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: DS.t0, marginBottom: 6, lineHeight: 1.2 }}>{getTitulo(q)}</h2>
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
            <button autoFocus className="afunda" onClick={() => { sfxClick(); proximo(); }} style={{ width: "100%", padding: 16, fontSize: 17, fontWeight: 900, border: "none", borderRadius: 16, cursor: "pointer", flexShrink: 0, boxShadow: `0 5px 0 ${feedback.certa ? "#146B3B" : "#A62235"}`, marginBottom: 5, color: "#FFFFFF", background: corFeedback }}>
              Continuar
            </button>
          </div>
        ) : q.tipo !== "combinar_pares" && (
          <div style={{ padding: "12px 20px 22px", borderTop: `2px solid ${DS.borderLt}` }}>
            <button onClick={confirmar} disabled={!podeVerificar} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 17, marginBottom: 5 }}>Verificar</button>
          </div>
        )}

        {saindo && (
          <div role="dialog" aria-modal="true" aria-label="Sair da lição" style={{ position: "absolute", inset: 0, zIndex: 90, background: "rgba(34,49,78,0.5)", display: "flex", alignItems: "flex-end" }}>
            <div className="anima-sobe" style={{ width: "100%", background: DS.card, borderRadius: "24px 24px 0 0", padding: "22px 20px 26px", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>{eu(120, "triste")}</div>
              <p style={{ fontSize: 19, fontWeight: 900, color: DS.t0, marginBottom: 6 }}>Já vai embora?</p>
              <p style={{ fontSize: 15, color: DS.t1, marginBottom: 20 }}>Se sair agora, o avanço desta etapa se perde.</p>
              <button autoFocus onClick={() => setSaindo(false)} className="btn-primary" style={{ width: "100%", padding: 15, fontSize: 16 }}>Continuar aprendendo</button>
              <button onClick={onFechar} style={{ background: "none", border: "none", color: DS.error, fontSize: 15, fontWeight: 700, padding: "16px 0 0", cursor: "pointer" }}>Sair da lição</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ── Tela RESULTADO ────────────────────────────────────────────────
function TelaResultado({
  capitulo, narrador, perfil, nivelAntes, acertos, total, xpGanho, talentosGanho, repetido, novasPecas, streakDias, capituloCompleto,
  onReiniciar, onVoltar,
}: {
  capitulo: Capitulo; narrador?: string; perfil: Perfil; nivelAntes: number; acertos: number; total: number;
  xpGanho: number; talentosGanho: number; repetido: boolean;
  novasPecas: string[]; streakDias: number; capituloCompleto: boolean;
  onReiniciar: () => void; onVoltar: () => void;
}) {
  const pct = Math.round((acertos / total) * 100);
  const perfeito = acertos === total;
  const nivel = nivelDe(perfil.xp);
  const [versiculo] = useState(() => VERSICULOS_FINAIS[Math.floor(Math.random() * VERSICULOS_FINAIS.length)]);
  const [mostrarChama] = useState(() => streakDias > 0 && lerLocal<string>("gq_chama", "") !== hojeBrasil());
  const passos = ["pontos", nivel > nivelAntes && "nivel", novasPecas.length > 0 && "armadura", mostrarChama && "sequencia"].filter(Boolean) as string[];
  const [i, setI] = useState(0);
  const passo = passos[i];
  useEffect(() => { if (passo === "sequencia") gravarLocal("gq_chama", hojeBrasil()); }, [passo]);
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
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "24px 20px" }}>
        <div key={passo} className="anima-surge" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", gap: "clamp(8px, 2.2vh, 18px)", textAlign: "center" }}>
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
            <p style={{ fontFamily: "var(--font-verse)", fontSize: 16, color: DS.t1, lineHeight: 1.6, marginTop: 6 }}>
              {versiculo.texto}<br /><span style={{ fontSize: 13, fontWeight: 700, color: DS.t2 }}>{versiculo.ref}</span>
            </p>
          </>}
          {passo === "nivel" && <>
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden className="raios" />
              <div style={{ position: "relative" }}>{eu(240, "feliz")}</div>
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
        {passo === "pontos" && !perfeito && (
          <button onClick={onReiniciar} style={{ background: "none", border: "none", color: DS.blue, fontSize: 15, fontWeight: 700, padding: "16px 0 0", cursor: "pointer" }}>Tentar melhorar</button>
        )}
      </main>
    </div>
  );
}

// ── Tela TRILHAS ──────────────────────────────────────────────────
const COR_DA_TRILHA: Record<Trilha, [string, string]> = {
  VT: ["#2F6BFF", "#1F4FCC"], NT: ["#12908A", "#0B6B66"], JESUS: ["#8A5BE8", "#6439BD"], HEROIS: ["#D9660F", "#A84A05"],
};
function TelaTrilhas({ atual, completos, onEscolher, onVoltar }: { atual: Trilha; completos: Set<string>; onEscolher: (t: Trilha) => void; onVoltar: () => void }) {
  return (
    <div className="tela-scroll">
      <main style={{ width: "100%", maxWidth: 450, paddingBottom: 120 }}>
        <Topo titulo="Escolha sua trilha" onVoltar={onVoltar} />
        <div style={{ padding: "18px 18px 0" }}>
          {(Object.keys(TRILHAS) as Trilha[]).map(t => {
            const { titulo, sub: resumo, rosto, capitulos } = TRILHAS[t], [cor, sombra] = COR_DA_TRILHA[t];
            const feitos = capitulos.filter(c => completos.has(`${t}_${c.id}`)).length;
            return (
              <button key={t} className="afunda" onClick={() => { sfxClick(); onEscolher(t); }} style={{ width: "100%", marginBottom: 20, padding: "10px 18px 14px 4px", border: "none", borderRadius: 20, cursor: "pointer", background: cor, boxShadow: `0 6px 0 ${sombra}`, color: "#fff", display: "flex", alignItems: "center", gap: 6, textAlign: "left" }}>
                <PersonagemVivo nome={rosto} largura={112} />
                <span style={{ flex: 1 }}>
                  <span style={{ display: "block", fontSize: 20, fontWeight: 900, lineHeight: 1.2 }}>{titulo}</span>
                  <span style={{ display: "block", fontSize: 14, fontWeight: 700, margin: "3px 0 10px", lineHeight: 1.35 }}>{t === atual ? "Você está aqui" : resumo}</span>
                  <span style={{ display: "block", height: 12, borderRadius: 9, background: "rgba(255,255,255,.3)" }}><span style={{ display: "block", height: "100%", width: `${100 * feitos / capitulos.length}%`, borderRadius: 9, background: "#FFC21A" }} /></span>
                  <span style={{ display: "block", fontSize: 13, fontWeight: 900, marginTop: 5 }}>{feitos} de {capitulos.length} capítulos</span>
                </span>
              </button>
            );
          })}
        </div>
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
    pos === 1 ? "#DB9B00"
    : pos === 2 ? "#7F8CA3"
    : pos === 3 ? "#B0652A"
    : "#64718C";

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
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
                    background: medalha(pos),
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: pos <= 3 ? "14px" : "12px", fontWeight: "700", color: "white",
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
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: DS.bg }}>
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
          <p style={{ fontSize: "13px", fontWeight: "700", color: DS.t3, marginBottom: "8px" }}>O plano gratuito inclui</p>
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
function TelaSemVidas({ minutosProxima, onVoltar, onPremium }: {
  minutosProxima: number;
  onVoltar: () => void;
  onPremium: () => void;
}) {
  return (
    <div style={{ position: "fixed", inset: 0, background: DS.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px 20px 90px", overflowY: "auto" }}>
      <div style={{ width: "100%", maxWidth: "380px", margin: "auto 0", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><PersonagemVivo nome="jonas" gesto="triste" largura={170} /></div>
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
          <span style={{ color: DS.t2, fontWeight: "400" }}>{minutosProxima} min</span>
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
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: DS.bg }}>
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

function Jogo() {
  const [iniciando, setIniciando] = useState(true);
  const [falhaSalvar, setFalhaSalvar] = useState(false);
  const [tela, setTela] = useState<Tela>("login");
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  // Visitante não tem conta: os pontos ficam no aparelho
  useEffect(() => {
    if (perfil?.id === ID_DEMO) gravarLocal("gq_perfil_demo", { xp: perfil.xp, talentos: perfil.talentos, armadura: perfil.armadura });
  }, [perfil]);
  const [vidasAtivas, setVidasAtivas] = useState(VIDAS_MAX);
  const [trilha, setTrilha] = useState<Trilha>("VT"); // última trilha aberta
  const [capitulo, setCapitulo] = useState<CapituloPronto | null>(null);
  const [progressoIds, setProgressoIds] = useState<Set<string>>(new Set());
  const [progressoEtapas, setProgressoEtapas] = useState<Record<string, number>>({});
  const [recordes, setRecordes] = useState<Record<string, number>>({});
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [lendoHistoria, setLendoHistoria] = useState(false);
  const [missoesCompletas, setMissoesCompletas] = useState<MissaoConcluida[]>([]);
  const [resultadoState, setResultadoState] = useState({ acertos: 0, total: 0, xp: 0, talentos: 0, repetido: false, novasPecas: [] as string[], nivelAntes: 1, capituloCompleto: false });

  const atualizarVidas = useCallback((p: Perfil) => {
    setVidasAtivas(calcularVidasAtuais(p));
  }, []);

  const abrirPerfil = useCallback((p: Perfil, recs: Record<string, number>) => {
    setPerfil(p);
    atualizarVidas(p);
    setRecordes(recs);
    setProgressoEtapas(contarEtapas(recs, lerLocal<Record<string, number>>(chaveLocal("gq_etapas", p.id), {})));
    const salva = lerLocal<string>("gq_trilha", "VT");
    setTrilha(salva in TRILHAS ? salva as Trilha : "VT");
    setMissoesCompletas(lerLocal<MissaoConcluida[]>(chaveLocal("gq_missoes", p.id), []));
  }, [atualizarVidas]);

  const abrirDemo = useCallback((destino: Tela) => {
    abrirPerfil(criarPerfilDemo(), lerLocal<Record<string, number>>(chaveLocal("gq_recordes", ID_DEMO), {}));
    const feitas = contarEtapas(lerLocal<Record<string, number>>(chaveLocal("gq_recordes", ID_DEMO), {}), lerLocal<Record<string, number>>(chaveLocal("gq_etapas", ID_DEMO), {}));
    setProgressoIds(new Set((Object.keys(TRILHAS) as Trilha[]).flatMap(t => TRILHAS[t].capitulos.filter(c => (feitas[`${t}_${c.id}`] ?? 0) >= c.etapas.length).map(c => `${t}_${c.id}`))));
    setTela(destino);
  }, [abrirPerfil]);

  // Abre a conta logada. Devolve false se não deu para carregar o perfil.
  const abrirConta = useCallback(async (): Promise<boolean> => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return false;
    const p = await iniciarSessao();
    if (!p) return false;
    const [prog, missaoHoje, recs] = await Promise.all([carregarProgresso(p.id), carregarMissaoDoDia(p.id), carregarEtapas(p.id)]);
    abrirPerfil(p, recs);
    setProgressoIds(new Set(prog.filter(r => r.completo).map(r => `${r.trilha}_${r.capitulo_id}`)));
    if (missaoHoje) {
      const hoje = hojeBrasil();
      setMissoesCompletas(lista => lista.some(m => m.missaoId === missaoHoje && m.data === hoje)
        ? lista : [...lista, { missaoId: missaoHoje, data: hoje, reflexao: "", xpGanho: 0 }]);
    }
    setTela(localStorage.getItem("gq_novo_usuario") === "1" ? "criar_personagem" : "home");
    return true;
  }, [abrirPerfil]);

  // Checa sessão ao montar. Sem conta, entra como visitante.
  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!data.session) abrirDemo("home");
        else if (!(await abrirConta())) abrirDemo("login");
      } catch {
        abrirDemo("home");
      }
      setIniciando(false);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") abrirDemo("login");
    });
    return () => sub.subscription.unsubscribe();
  }, [abrirConta, abrirDemo]);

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
    const t = setInterval(() => atualizarVidas(perfil), 60000);
    return () => clearInterval(t);
  }, [perfil, atualizarVidas]);

  async function handleConcluirQuiz(acertos: number) {
    if (!perfil || !capitulo) return;
    const chave = `${trilha}_${capitulo.id}`;
    const totalQuestoes = capitulo.etapas[etapaAtual].length;
    const recorde = recordes[`${chave}_${etapaAtual}`];
    const ganho = ganhoDoQuiz(acertos, totalQuestoes, recorde);
    const novosRecordes = { ...recordes, [`${chave}_${etapaAtual}`]: Math.max(acertos, recorde ?? 0) };
    setRecordes(novosRecordes);
    if (perfil.id === ID_DEMO) gravarLocal(chaveLocal("gq_recordes", ID_DEMO), novosRecordes);

    // Refazer uma etapa antiga nunca reduz o avanço. O capítulo fecha quando todas estiverem feitas.
    const novaContagem = Math.min(Math.max(progressoEtapas[chave] ?? 0, etapaAtual + 1), capitulo.etapas.length);
    const novoProgresso = { ...progressoEtapas, [chave]: novaContagem };
    setProgressoEtapas(novoProgresso);
    gravarLocal(chaveLocal("gq_etapas", perfil.id), novoProgresso);
    const completo = novaContagem >= capitulo.etapas.length;
    if (completo) setProgressoIds(prev => new Set([...prev, chave]));

    // Verifica armadura
    const contagens: Record<Trilha, number> = { VT: 0, NT: 0, JESUS: 0, HEROIS: 0 };
    progressoIds.forEach(id => {
      const partes = id.split("_");
      const t = partes[0] as Trilha;
      contagens[t] = (contagens[t] || 0) + 1;
    });
    if (completo && !progressoIds.has(chave)) contagens[trilha]++;

    const local = { ...perfil, xp: perfil.xp + ganho.xp, talentos: perfil.talentos + ganho.talentos };
    local.armadura = verificarArmaduraDesbloqueios(local, contagens);
    let atualizado: Perfil = local;
    if (perfil.id !== ID_DEMO) {
      const salvo = await concluirEtapa(trilha, capitulo.id, etapaAtual, acertos);
      setFalhaSalvar(!salvo);
      if (salvo) atualizado = salvo;
    }
    const novasPecas = (Object.keys(atualizado.armadura) as (keyof typeof atualizado.armadura)[])
      .filter(k => atualizado.armadura[k] && !perfil.armadura[k]);
    setPerfil(atualizado);
    atualizarVidas(atualizado);

    setResultadoState({ acertos, total: totalQuestoes, xp: ganho.xp, talentos: ganho.talentos, repetido: recorde !== undefined, novasPecas, nivelAntes: nivelDe(perfil.xp), capituloCompleto: completo });
    setTela("resultado");
  }

  async function handleConcluirMissao(mc: MissaoConcluida, xpGanho: number, talentosGanho: number) {
    if (!perfil) return;
    const novo = [...missoesCompletas, mc];
    setMissoesCompletas(novo);
    gravarLocal(chaveLocal("gq_missoes", perfil.id), novo);
    if (perfil.id !== ID_DEMO) {
      const salvo = await concluirMissao(mc.missaoId);
      setFalhaSalvar(!salvo);
      if (salvo) { setPerfil(salvo); return; }
    }
    setPerfil(p => p ? { ...p, xp: p.xp + xpGanho, talentos: p.talentos + talentosGanho } : p);
  }

  // Desconta na hora do erro, para valer mesmo se a pessoa sair no meio do quiz
  async function handlePerderVida() {
    if (!perfil) return;
    const local = { ...perfil, ...descontarVida(perfil) };
    setPerfil(local);
    atualizarVidas(local);
    if (perfil.id !== ID_DEMO) setFalhaSalvar(!(await perderVida()));
  }

  function abrirTrilha(t: Trilha) {
    setTrilha(t);
    gravarLocal("gq_trilha", t);
    setTela("home");
  }

  async function handleSair() {
    await supabase.auth.signOut({ scope: "local" });
    abrirDemo("login");
  }

  // ── Roteamento ─────────────────────────────────────────────────
  if (iniciando) return <div style={{ position: "fixed", inset: 0, background: "var(--bg)" }} />;

  if (tela === "login") return (
    <TelaLogin
      onLogin={abrirConta}
      onVisitante={() => setTela("home")}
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
      onVoltar={localStorage.getItem("gq_novo_usuario") === "1" ? undefined : () => setTela("perfil")}
      onConcluir={(avatar, salvou) => {
        setPerfil(p => p ? { ...p, avatar } : p);
        setFalhaSalvar(!salvou);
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
      completos={progressoIds} progressoEtapas={progressoEtapas}
      visitante={perfil.id === ID_DEMO}
      onTrilhas={() => setTela("trilhas")}
      onEntrar={() => setTela("login")}
      onEtapa={(cap, idx) => {
        if (vidasAtivas <= 0) { setTela("sem_vidas"); return; }
        setCapitulo(cap); setEtapaAtual(idx);
        setLendoHistoria(historiaDaEtapa(trilha, cap.id, idx).length > 0);
        setTela("jogo");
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
      minutosProxima={minutosProxVida(perfil)}
      onVoltar={() => setTela("home")}
      onPremium={() => setTela("planos")}
    />
  );
  else if (tela === "missoes") conteudo = (
    <TelaMissoes
      perfil={perfil}
      missoesCompletas={missoesCompletas}
      onConcluir={(mc, xp, talentos) => { handleConcluirMissao(mc, xp, talentos); }}
      onVoltar={() => setTela("home")}
    />
  );
  else if (tela === "jogo" && capitulo && lendoHistoria) conteudo = (
    <TelaHistoria
      titulo={capitulo.titulo}
      falas={historiaDaEtapa(trilha, capitulo.id, etapaAtual)}
      personagem={<PersonagemVivo nome={PERSONAGEM_DO_CAPITULO[`${trilha}_${capitulo.id}`] ?? TRILHAS[trilha].rosto} gesto="fala" largura={260} />}
      onFim={() => { sfxClick(); setLendoHistoria(false); }}
      onFechar={() => setTela("home")}
    />
  );
  else if (tela === "jogo" && capitulo) conteudo = (
    <TelaQuiz
      capitulo={capitulo} trilha={trilha} perfil={perfil} vidas={vidasAtivas}
      questoes={capitulo.etapas[etapaAtual]}
      recorde={recordes[`${trilha}_${capitulo.id}_${etapaAtual}`]}
      onConcluir={handleConcluirQuiz}
      onPerderVida={handlePerderVida}
      onSemVidas={() => setTela("sem_vidas")}
      onFechar={() => setTela("home")}
    />
  );
  else if (tela === "resultado") conteudo = (
    <TelaResultado
      capitulo={capitulo!}
      narrador={PERSONAGEM_DO_CAPITULO[`${trilha}_${capitulo!.id}`]}
      perfil={perfil}
      nivelAntes={resultadoState.nivelAntes}
      capituloCompleto={resultadoState.capituloCompleto}
      acertos={resultadoState.acertos}
      total={resultadoState.total}
      xpGanho={resultadoState.xp}
      streakDias={perfil.sequencia}
      talentosGanho={resultadoState.talentos}
      repetido={resultadoState.repetido}
      novasPecas={resultadoState.novasPecas}
      onReiniciar={() => setTela(vidasAtivas <= 0 ? "sem_vidas" : "jogo")}
      onVoltar={() => setTela("home")}
    />
  );

  return (
    <>
      <div key={tela} className="tela-entra">{conteudo}</div>
      {falhaSalvar && (
        <div role="alert" style={{ position: "fixed", top: 12, left: 16, right: 16, zIndex: 300, maxWidth: 418, margin: "0 auto", background: DS.errorBg, border: `1px solid ${DS.errorBorda}`, borderRadius: 10, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: DS.error }}>
          <span style={{ flex: 1 }}>Não foi possível salvar sua última alteração. Confira sua conexão.</span>
          <button onClick={() => setFalhaSalvar(false)} style={{ background: "none", border: "none", color: DS.error, fontWeight: 700, cursor: "pointer" }}>Fechar</button>
        </div>
      )}
      {mostrarNav && (
        <BarraNavGlobal tela={tela} onIr={setTela} missaoPendente={!missaoConcluidaHoje} perfil={perfil} />
      )}
    </>
  );
}
