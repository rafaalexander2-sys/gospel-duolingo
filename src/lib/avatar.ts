import type { ArmaduraPecas, Perfil } from "@/lib/supabase";

// Os avatares de outros jogadores vêm do banco. Só ids conhecidos destas
// listas viram desenho ou cor; qualquer outro valor cai no padrão.

export const PELES = [
  { id: "1", hex: "#FBD299", boca: "#B9773A" },
  { id: "2", hex: "#F7C078", boca: "#B5702F" },
  { id: "3", hex: "#EAA750", boca: "#A15E22" },
  { id: "4", hex: "#AE6C30", boca: "#5E3210" },
  { id: "5", hex: "#814C1C", boca: "#43210A" },
  { id: "6", hex: "#552B07", boca: "#2A1404" },
] as const;

export const CABELOS = [
  { id: "curto_liso", nome: "Curto liso" },
  { id: "ondulado_curto", nome: "Ondulado curto" },
  { id: "cacheado_curto", nome: "Cacheado curto" },
  { id: "black_power", nome: "Black power" },
  { id: "chanel", nome: "Chanel" },
  { id: "liso_longo", nome: "Liso longo" },
  { id: "liso_longo_repartido", nome: "Longo repartido" },
  { id: "cacheado_longo", nome: "Cacheado longo" },
  { id: "coque", nome: "Coque" },
  { id: "cacheado_com_coque", nome: "Coque cacheado" },
] as const;

export const CORES_CABELO = [
  { id: "preto", nome: "Preto", hex: "#18181A" },
  { id: "castanho_escuro", nome: "Castanho escuro", hex: "#4E2A0C" },
  { id: "castanho", nome: "Castanho", hex: "#6B3A16" },
  { id: "ruivo", nome: "Ruivo", hex: "#C2541C" },
  { id: "loiro", nome: "Loiro", hex: "#F0A00C" },
] as const;

export const ROUPAS = [
  { id: "camiseta", nome: "Camiseta" },
  { id: "redonda", nome: "Gola redonda" },
  { id: "v", nome: "Gola V" },
  { id: "polo", nome: "Polo" },
] as const;

export const CORES_ROUPA = [
  { id: "azul", nome: "Azul", hex: "#1F55B5" },
  { id: "turquesa", nome: "Turquesa", hex: "#16A0B2" },
  { id: "verde", nome: "Verde", hex: "#3A842D" },
  { id: "amarelo", nome: "Amarelo", hex: "#F9B403" },
  { id: "laranja", nome: "Laranja", hex: "#F2640F" },
  { id: "rosa", nome: "Rosa", hex: "#EF5693" },
  { id: "roxo", nome: "Roxo", hex: "#5B33A8" },
  { id: "branco", nome: "Branco", hex: "#E9E9EC" },
] as const;

// Na ordem em que são desenhados, de baixo para cima
export const DETALHES = [
  { id: "cajado", nome: "Cajado" },
  { id: "manto_azul", nome: "Manto" },
  { id: "colar_medalhao", nome: "Medalhão" },
  { id: "bolsa_de_pastor", nome: "Bolsa de pastor" },
  { id: "cinto_couro", nome: "Cinto de couro" },
  { id: "alca_escura", nome: "Alça" },
  { id: "lenco_verde", nome: "Lenço" },
  { id: "faixa_laranja", nome: "Faixa laranja" },
  { id: "cinto_branco", nome: "Cinto branco" },
  { id: "listras_brancas_mangas", nome: "Listras" },
  { id: "faixa_dourada", nome: "Faixa dourada" },
] as const;

export const COMPANHEIROS = [
  { id: "cordeiro", nome: "Cordeiro" },
  { id: "leao", nome: "Leão" },
  { id: "pomba", nome: "Pomba" },
  { id: "peixe", nome: "Peixe" },
  { id: "aguia", nome: "Águia" },
] as const;

type Id<T extends readonly { id: string }[]> = T[number]["id"];

export interface Avatar {
  pele: Id<typeof PELES>;
  cabelo: Id<typeof CABELOS>;
  corCabelo: Id<typeof CORES_CABELO>;
  roupa: Id<typeof ROUPAS>;
  corRoupa: Id<typeof CORES_ROUPA>;
  detalhes: Id<typeof DETALHES>[];
  companheiro: Id<typeof COMPANHEIROS> | null;
  usarArmadura: boolean;
}

const base = { detalhes: [], companheiro: null, usarArmadura: true };
export const AVATARES_PRONTOS: Avatar[] = [
  { ...base, pele: "3", cabelo: "cacheado_curto", corCabelo: "castanho_escuro", roupa: "camiseta", corRoupa: "azul", detalhes: ["alca_escura"] },
  { ...base, pele: "2", cabelo: "liso_longo", corCabelo: "ruivo", roupa: "polo", corRoupa: "amarelo" },
  { ...base, pele: "5", cabelo: "black_power", corCabelo: "preto", roupa: "v", corRoupa: "turquesa" },
  { ...base, pele: "3", cabelo: "liso_longo_repartido", corCabelo: "preto", roupa: "camiseta", corRoupa: "roxo" },
  { ...base, pele: "2", cabelo: "liso_longo", corCabelo: "loiro", roupa: "v", corRoupa: "verde" },
  { ...base, pele: "2", cabelo: "coque", corCabelo: "preto", roupa: "v", corRoupa: "rosa" },
  { ...base, pele: "5", cabelo: "curto_liso", corCabelo: "preto", roupa: "v", corRoupa: "laranja" },
  { ...base, pele: "1", cabelo: "cacheado_longo", corCabelo: "castanho", roupa: "redonda", corRoupa: "branco" },
];

// Quem criou conta antes do novo avatar recebe um equivalente ao personagem antigo
const COR_ANTIGA = new Map<string, Avatar["corRoupa"]>([
  ["#b8860b", "amarelo"], ["#7a1515", "laranja"], ["#15407a", "azul"],
  ["#1a4a1a", "verde"], ["#4a1580", "roxo"], ["#c8c0a8", "branco"],
]);
const PRONTO_POR_TIPO: Record<Perfil["personagem_tipo"], number> = { peregrino: 0, profeta: 6, guerreiro: 2, sabia: 3 };

type DonoDeAvatar = Pick<Perfil, "personagem_tipo" | "personagem_cor"> & { avatar?: unknown };

export function avatarDoPerfil(p: DonoDeAvatar): Avatar {
  const padrao: Avatar = {
    ...AVATARES_PRONTOS[PRONTO_POR_TIPO[p.personagem_tipo] ?? 0],
    corRoupa: COR_ANTIGA.get(p.personagem_cor) ?? "azul",
  };
  return lerAvatar(p.avatar, padrao);
}

export function lerAvatar(valor: unknown, padrao: Avatar = AVATARES_PRONTOS[0]): Avatar {
  if (!valor || typeof valor !== "object") return padrao;
  const v = valor as Record<string, unknown>;
  const um = <T extends string>(lista: readonly { id: T }[], x: unknown, reserva: T): T =>
    lista.find(i => i.id === x)?.id ?? reserva;
  const pedidos = Array.isArray(v.detalhes) ? v.detalhes : [];
  return {
    pele: um(PELES, v.pele, padrao.pele),
    cabelo: um(CABELOS, v.cabelo, padrao.cabelo),
    corCabelo: um(CORES_CABELO, v.corCabelo, padrao.corCabelo),
    roupa: um(ROUPAS, v.roupa, padrao.roupa),
    corRoupa: um(CORES_ROUPA, v.corRoupa, padrao.corRoupa),
    detalhes: DETALHES.filter(d => pedidos.includes(d.id)).map(d => d.id),
    companheiro: COMPANHEIROS.find(c => c.id === v.companheiro)?.id ?? null,
    usarArmadura: v.usarArmadura !== false,
  };
}

// ── Nível e evolução ──────────────────────────────────────────────
// Maná total para chegar em cada nível: 2 = 55, 10 = 855, 20 = 2.755, 30 = 5.655, 40 = 9.555.
// Todo o conteúdo atual soma 5.600 e cada missão diária dá cerca de 80.
export const manaDoNivel = (nivel: number) => 5 * (nivel - 1) ** 2 + 50 * (nivel - 1);

export function nivelDe(xp: number) {
  let nivel = 1;
  while (xp >= manaDoNivel(nivel + 1)) nivel++;
  return nivel;
}

export const TITULOS_NIVEL = [
  { nivel: 1, nome: "Iniciante" },
  { nivel: 10, nome: "Buscando a verdade" },
  { nivel: 20, nome: "Firme na fé" },
  { nivel: 30, nome: "Guerreiro espiritual" },
  { nivel: 40, nome: "Luz do Reino" },
];

export const tituloDoNivel = (nivel: number) =>
  [...TITULOS_NIVEL].reverse().find(t => nivel >= t.nivel)!.nome;

// O avatar veste as peças que a pessoa desbloqueou. Os níveis altos completam o conjunto.
export function equipamento(armadura: ArmaduraPecas, nivel: number): ArmaduraPecas {
  if (nivel >= 30) return { calcados: true, cinto: true, escudo: true, espada: true, capacete: true, couraca: true };
  return nivel >= 20 ? { ...armadura, escudo: true } : armadura;
}
