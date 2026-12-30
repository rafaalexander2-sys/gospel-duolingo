import { PECAS_AVATAR } from "@/lib/avatarPecas";
import {
  CORES_CABELO, CORES_ROUPA, PELES, DETALHES, equipamento, type Avatar,
} from "@/lib/avatar";
import type { ArmaduraPecas } from "@/lib/supabase";

function escurecer(hex: string, fator: number) {
  return "#" + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * fator).toString(16).padStart(2, "0")).join("");
}

const NA_CABECA = "faixa_dourada";

export type Humor = "calmo" | "feliz" | "triste";

// Pálpebras por cima dos olhos. O CSS (.avatar-vivo) faz piscar.
const PALPEBRAS = '<g class="palpebras"><circle cx="205" cy="322" r="57" fill="{pele}"/><circle cx="348" cy="322" r="57" fill="{pele}"/></g>'
  // Olhos sorrindo no acerto e pálpebra caída no erro
  + '<g class="olho-feliz"><circle cx="205" cy="322" r="57" fill="{pele}"/><circle cx="348" cy="322" r="57" fill="{pele}"/><path d="M162 338Q205 286 248 338M305 338Q348 286 391 338" fill="none" stroke="#2B1A0E" stroke-width="15" stroke-linecap="round"/></g>'
  + '<g class="olho-triste"><path d="M146 318A59 59 0 0 1 264 318ZM289 318A59 59 0 0 1 407 318Z" fill="{pele}"/></g>';

function montarCamadas(a: Avatar, armadura: ArmaduraPecas, nivel: number, humor?: Humor): string {
  const eq = a.usarArmadura ? equipamento(armadura, nivel) : {};
  const versao = nivel >= 40 ? 40 : 30;
  const pele = PELES.find(p => p.id === a.pele)!;
  const roupa = CORES_ROUPA.find(c => c.id === a.corRoupa)!.hex;
  const usaDetalhe = (id: string) => (a.detalhes as string[]).includes(id);

  const camadas = [
    eq.couraca && "capa_azul",
    !eq.capacete && `cabelo_${a.cabelo}_tras`,
    usaDetalhe("cajado") && !eq.escudo && !eq.couraca && "cajado",
    "sapato", "calca", "base",
    ...(eq.couraca
      ? [`armadura_corpo_${versao}`]
      : [
          `roupa_${a.roupa}`,
          ...DETALHES.filter(d => d.id !== "cajado" && d.id !== NA_CABECA && usaDetalhe(d.id)).map(d => d.id),
          eq.cinto && !usaDetalhe("cinto_couro") && "cinto_couro",
        ]),
    eq.calcados && `pernas_armadura_${versao}`,
    !eq.capacete && `cabelo_${a.cabelo}_frente`,
    !eq.capacete && usaDetalhe(NA_CABECA) && NA_CABECA,
    eq.capacete && `capacete_${versao}`,
    eq.espada && `espada_${versao}`,
    eq.escudo && "escudo_cruz",
  ];

  const cores: Record<string, string> = {
    pele: pele.hex, boca: pele.boca,
    cabelo: CORES_CABELO.find(c => c.id === a.corCabelo)!.hex,
    roupa, roupaSombra: escurecer(roupa, 0.89), roupaGola: escurecer(roupa, 0.84),
    calca: a.corRoupa === "azul" ? "#22232A" : "#1E4FA6", sapato: "#E9E9EC",
  };
  return camadas
    .map(c => ((c && PECAS_AVATAR[c]) || "") + (c === "base" && humor ? PALPEBRAS : ""))
    .join("")
    .replace(/\{(\w+)\}/g, (_, c) => cores[c]);
}

// Com `humor`, o avatar respira, pisca e reage. Sem, fica parado (miniaturas e listas).
export function AvatarSvg({ avatar, armadura = {}, nivel = 1, altura = 80, rosto = false, humor }: {
  avatar: Avatar; armadura?: ArmaduraPecas; nivel?: number; altura?: number; rosto?: boolean; humor?: Humor;
}) {
  const caixa = rosto ? "-26 -50 606 606" : "-40 -110 700 980";
  const desenho = (
    <svg
      viewBox={caixa} height={altura} width={Math.round(altura * (rosto ? 1 : 700 / 980))}
      role="img" aria-label="Avatar" className={humor && `avatar-vivo avatar-${humor}`}
      style={{ display: "block", flexShrink: 0, overflow: humor ? "visible" : undefined }}
      dangerouslySetInnerHTML={{ __html: montarCamadas(avatar, armadura, nivel, humor) }}
    />
  );
  // O palco põe a sombra no chão, que encolhe quando o avatar pula
  return humor ? <span className="palco">{desenho}</span> : desenho;
}

// Rosto dentro de um círculo, para barras, listas e quiz
export function AvatarRosto({ size = 40, ...resto }: {
  avatar: Avatar; armadura?: ArmaduraPecas; nivel?: number; size?: number;
}) {
  return (
    <span style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", flexShrink: 0, display: "inline-flex", alignItems: "flex-end", justifyContent: "center", background: "linear-gradient(160deg, #6FB4FF, #3767C9)" }}>
      <AvatarSvg {...resto} altura={size} rosto />
    </span>
  );
}
