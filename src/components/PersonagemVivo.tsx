import { useId, useMemo } from "react";
import { PERSONAGENS_SVG } from "@/lib/personagensSvg";

// O desenho original ganha braços, pernas, olhos e boca que se mexem.
// O movimento está em globals.css, no bloco "Personagens vivos".
export type Gesto = "calmo" | "acena" | "fala" | "feliz" | "triste";

interface Corpo {
  lados: [number, number]; // onde o corpo começa e termina
  base: number;            // chão do corpo
  ombro: number;
  manga: string;
  pele?: string;
  sapato?: string;
  naMao?: number;          // quantas linhas finais do SVG são a mão com o objeto (fica no lugar do braço direito)
  boca?: [number, number]; // para quem não tem boca no desenho
  ajuste?: [string, string][];
}

const PELE = "#F8C17D";
const CORPOS: Record<string, Corpo> = {
  daniel: { lados: [75, 515], base: 752, ombro: 570, manga: "#F8AC06" },
  davi: { lados: [52, 510], base: 858, ombro: 660, manga: "#34802B", naMao: 2 },
  elias: { lados: [33, 498], base: 752, ombro: 575, manga: "#DD4B18" },
  ester: { lados: [45, 500], base: 752, ombro: 570, manga: "#6F3998", boca: [275, 438] },
  jesus: {
    lados: [60, 548], base: 858, ombro: 690, manga: "#EBE3D6",
    // Fecha o canto direito da túnica, que no desenho original termina em curva, para caber a perna
    ajuste: [["M60,830 L60,390 A244,244 0 0 1 548,390 L548,670 C495,745 425,815 352,858 L92,858 C72,858 60,848 60,830 Z", "M60,820 L60,390 A244,244 0 0 1 548,390 L548,820 Q548,858 510,858 L98,858 Q60,858 60,820 Z"], ["#F5F3F1", "#F1EADF"]],
  },
  joao_batista: { lados: [65, 505], base: 752, ombro: 600, manga: "#9C6731" },
  jonas: { lados: [45, 500], base: 858, ombro: 650, manga: "#43B0CF", pele: "#38A5C7", sapato: "#157196", boca: [271, 512] },
  jose: { lados: [38, 485], base: 752, ombro: 565, manga: "#559728" },
  maria: { lados: [45, 545], base: 752, ombro: 575, manga: "#2B8DBC", boca: [291, 450], ajuste: [["#F6F6F6", "#EDF0F7"]] },
  moises: { lados: [62, 522], base: 858, ombro: 655, manga: "#9D6020" },
  noe: { lados: [55, 515], base: 862, ombro: 660, manga: "#B77F40" },
  paulo: { lados: [68, 512], base: 752, ombro: 570, manga: "#C52F10", naMao: 5 },
  pedro: { lados: [60, 512], base: 752, ombro: 575, manga: "#2E79AF", pele: "#C28447", boca: [285, 446] },
  samuel: { lados: [55, 515], base: 750, ombro: 560, manga: "#278D8F", naMao: 3 },
  sansao: { lados: [33, 495], base: 752, ombro: 565, manga: PELE },
  joao: { lados: [55, 515], base: 862, ombro: 660, manga: "#3F5FA8" },
  andre: { lados: [60, 512], base: 752, ombro: 575, manga: "#1F8A70", pele: "#EDB47C", boca: [285, 446] },
  mateus: { lados: [38, 485], base: 752, ombro: 565, manga: "#8A2F52" },
  tome: { lados: [75, 515], base: 752, ombro: 570, manga: "#C4682B", pele: "#D69A5F" },
  profeta: { lados: [62, 522], base: 858, ombro: 655, manga: "#6B4A9E" },
};

export const temDesenho = (nome: string) => nome in CORPOS;

const em = (x: number, y: number, classe: string, dentro: string) =>
  `<g transform="translate(${x},${y})"><g class="${classe}"><g transform="translate(${-x},${-y})">${dentro}</g></g></g>`;

function bocas(x: number, y: number, x2: number, normal: string) {
  const m = (x + x2) / 2;
  return `<g class="boca-normal">${normal}</g>`
    + `<g class="boca-aberta"><path d="M${x - 10},${y - 6} H${x2 + 10} Q${x2 + 6},${y + 48} ${m},${y + 48} Q${x - 6},${y + 48} ${x - 10},${y - 6}Z" fill="#6B1F1F"/><path d="M${x + 8},${y + 34} Q${m},${y + 8} ${x2 - 8},${y + 34} Q${m},${y + 56} ${x + 8},${y + 34}Z" fill="#F0697A"/></g>`
    + `<g class="boca-triste"><path d="M${x},${y + 22} Q${m},${y - 8} ${x2},${y + 22}" fill="none" stroke="#6B3F1D" stroke-width="10" stroke-linecap="round"/></g>`;
}

const numero = (tag: string, atributo: string) => Number(tag.match(new RegExp(` ${atributo}="([^"]+)"`))![1]);

function montar(nome: string, id: string) {
  const c = CORPOS[nome], original = PERSONAGENS_SVG[nome];
  const topo = Number(original.match(/viewBox="\S+ (\S+)/)![1]);
  const linhas = original.replace(/<svg[^>]*>|<\/svg>/g, "").trim().split("\n");
  const naMao = c.naMao ? linhas.splice(-c.naMao).join("") : "";
  let s = linhas.join("");
  for (const [de, para] of c.ajuste ?? []) s = s.replaceAll(de, para);
  const recorte = s.match(/clipPath id="([^"]+)"/)?.[1];
  if (recorte) s = s.replaceAll(recorte, id);

  // A boca é a única curva que desce entre dois pontos na mesma altura
  s = s.replace(/<path d="M(\d+),(\d+) Q([\d.]+),(\d+) (\d+),(\d+)[^>]*\/>/g, (tag, x, y, _m, fundo, x2, y2) =>
    y === y2 && fundo - y > 10 ? bocas(+x, +y, +x2, tag) : tag);

  s = s.replace(/<g>(<ellipse[^>]*\/>)(<ellipse[^>]*\/>)(<circle[^>]*\/>)(<circle[^>]*\/>)<\/g>/, (_t, e1: string, e2: string, p1: string, p2: string) => {
    const [a, b] = [numero(e1, "cx"), numero(e2, "cx")], y = numero(e1, "cy");
    const brilho = [p1, p2].map(p => `<circle cx="${numero(p, "cx") + 13}" cy="${y - 14}" r="11" fill="#fff"/>`).join("");
    const arco = (x: number) => `M${x - 42},${y + 18} Q${x},${y - 48} ${x + 42},${y + 18}`;
    return em(0, y, "olhos", `${e1}${e2}<g class="pupilas">${p1}${p2}${brilho}</g>`)
      + `<path class="olhos-felizes" d="${arco(a)} ${arco(b)}" fill="none" stroke="#0B0B0B" stroke-width="17" stroke-linecap="round"/>`
      + `<path class="sobrancelhas" d="M${a - 50},${y - 56} L${a + 32},${y - 82} M${b + 50},${y - 56} L${b - 32},${y - 82}" stroke="#3B2411" stroke-width="14" stroke-linecap="round"/>`;
  });
  if (c.boca) s += bocas(c.boca[0] - 30, c.boca[1], c.boca[0] + 30, "");

  const [e, d] = c.lados, meio = (e + d) / 2, pele = c.pele ?? PELE;
  const x0 = e - 175, y0 = topo - 95, largura = d - e + 350, altura = c.base + 100 - y0;
  const braco = (lado: "esq" | "dir", x: number) =>
    `<g transform="translate(${x},${c.ombro})"><g class="braco-${lado}"><path d="M0,0V112" stroke="${c.manga}" stroke-width="74" stroke-linecap="round"/><path d="M0,92V146" stroke="${pele}" stroke-width="58" stroke-linecap="round"/></g></g>`;
  const perna = (lado: "esq" | "dir", x: number) =>
    `<g transform="translate(${x},${c.base - 20})"><g class="perna-${lado}"><path d="M0,0V72" stroke="${pele}" stroke-width="54"/><path d="M${lado === "esq" ? -46 : -34},92a40,34 0 0 1 80,0z" fill="${c.sapato ?? "#7A4A1F"}"/></g></g>`;
  const chao = c.base + 72;
  return {
    caixa: `0 0 ${largura} ${altura}`, proporcao: largura / altura,
    html: `<g transform="translate(${-x0},${-y0})"><g transform="translate(${meio},${chao})"><g class="chao"><ellipse rx="215" ry="20" fill="#22314E" fill-opacity=".13"/></g></g>`
      + em(meio, chao, "corpo", perna("esq", meio - 88) + perna("dir", meio + 88) + braco("esq", e + 16) + (naMao ? "" : braco("dir", d - 16))
        + em(meio, c.base, "tronco", `${s}<g class="na-mao">${naMao}</g>`))
      + "</g>",
  };
}

// Sem largura, ocupa todo o espaço do pai
export function PersonagemVivo({ nome, gesto = "calmo", largura }: { nome: string; gesto?: Gesto; largura?: number }) {
  const id = "p" + useId().replace(/[^\w]/g, "");
  const { caixa, html, proporcao } = useMemo(() => montar(nome, id), [nome, id]);
  return (
    <svg viewBox={caixa} aria-hidden className={`vivo vivo-${gesto}`} style={{ display: "block", width: largura ?? "100%", aspectRatio: proporcao, flexShrink: 0 }}
      dangerouslySetInnerHTML={{ __html: html }} />
  );
}
