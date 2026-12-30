// Ícones cheios e grossos. `cor` pinta os que mudam de cor no caminho.
const P: Record<string, (cor: string) => React.ReactNode> = {
  estrela: c => <path d="M24 5l5.800 12.400 13.200 1.700-9.700 9.300 2.500 13.300L24 35.200l-11.800 6.500 2.500-13.300L5 19.100l13.200-1.700z" fill={c} stroke={c} strokeWidth="4" strokeLinejoin="round" />,
  livro: c => <><path d="M5 10c7-3 13-2 17 1.500v30C18 38 12 37 5 40zM43 10c-7-3-13-2-17 1.500v30C30 38 36 37 43 40z" fill={c} stroke={c} strokeWidth="2" strokeLinejoin="round" /></>,
  coroa: c => <><path d="M6 14l9 8 9-14 9 14 9-8-4 22H10z" fill={c} stroke={c} strokeWidth="4" strokeLinejoin="round" /><path d="M11 42h26" stroke={c} strokeWidth="5" strokeLinecap="round" /></>,
  certo: c => <path d="M9 26l11 11 20-24" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />,
  errado: c => <path d="M12 12l24 24M36 12L12 36" stroke={c} strokeWidth="8" strokeLinecap="round" />,
  cadeado: c => <><rect x="9" y="21" width="30" height="22" rx="6" fill={c} /><path d="M15 22v-6a9 9 0 0 1 18 0v6" fill="none" stroke={c} strokeWidth="6" /></>,
  taca: c => <><path d="M13 6h22v13a11 11 0 0 1-22 0z" fill={c} /><path d="M13 10H6c0 9 3 12 9 13M35 10h7c0 9-3 12-9 13" fill="none" stroke={c} strokeWidth="4" /><path d="M21 28h6v7h7v7H14v-7h7z" fill={c} /></>,
  vida: () => <><path d="M24 43S4 31 4 17A11 11 0 0 1 24 11a11 11 0 0 1 20 6c0 14-20 26-20 26z" fill="#F2495C" /><path d="M11 17a5 5 0 0 1 5-5" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" fill="none" /></>,
  chama: () => <><path d="M24 2c3 9 17 15 17 28a17 17 0 0 1-34 0c0-7 4-11 7-14l4 5c4-5 6-11 6-19z" fill="#FF8A1F" /><path d="M24 24c2 5 8 6 8 12a8 8 0 0 1-16 0c0-6 6-7 8-12z" fill="#FFD23D" /></>,
  chamaApagada: () => <path d="M24 2c3 9 17 15 17 28a17 17 0 0 1-34 0c0-7 4-11 7-14l4 5c4-5 6-11 6-19z" fill="#C3CCDA" />,
  inicio: () => <><path d="M6 22L24 6l18 16v17a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#FFC21A" /><path d="M4 23L24 5l20 18" stroke="#F2495C" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /><rect x="18" y="27" width="12" height="16" rx="3" fill="#A65A1E" /></>,
  missoes: () => <><path d="M6 9c7-3 13-2 18 2 5-4 11-5 18-2v30c-7-3-13-2-18 2-5-4-11-5-18-2z" fill="#2F6BFF" /><path d="M24 11v30" stroke="#1F4FCC" strokeWidth="4" /><path d="M12 18h6M12 25h6M30 18h6M30 25h6" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" /></>,
  armadura: () => <><path d="M24 4l17 6v13c0 11-8 18-17 21C15 41 7 34 7 23V10z" fill="#7A4AD8" /><path d="M24 4v40C15 41 7 34 7 23V10z" fill="#A47CF2" /><path d="M24 13v20M16 21h16" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></>,
  ranking: () => <><path d="M13 6h22v13a11 11 0 0 1-22 0z" fill="#FFC21A" /><path d="M13 10H6c0 9 3 12 9 13M35 10h7c0 9-3 12-9 13" fill="none" stroke="#DB9B00" strokeWidth="4" /><path d="M21 28h6v7h7v7H14v-7h7z" fill="#DB9B00" /></>,
  som: () => <><path d="M6 18h8l11-9v30l-11-9H6z" fill="#2F6BFF" /><path d="M32 17c4 4 4 10 0 14M37 11c7 7 7 19 0 26" stroke="#7FA6FF" strokeWidth="4" strokeLinecap="round" fill="none" /></>,
  semSom: () => <><path d="M6 18h8l11-9v30l-11-9H6z" fill="#A9B3C4" /><path d="M32 19l10 10M42 19L32 29" stroke="#A9B3C4" strokeWidth="4" strokeLinecap="round" /></>,
  sair: () => <><path d="M27 6H11a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h16" fill="none" stroke="#A9B3C4" strokeWidth="6" strokeLinecap="round" /><path d="M20 24h21M33 15l9 9-9 9" fill="none" stroke="#F2495C" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></>,
  ajustes: () => <><path d="M6 14h36M6 34h36" stroke="#C3CCDA" strokeWidth="6" strokeLinecap="round" /><circle cx="17" cy="14" r="7" fill="#2F6BFF" /><circle cx="32" cy="34" r="7" fill="#FFC21A" /></>,
  relogio: () => <><circle cx="24" cy="24" r="19" fill="#E8F1FF" stroke="#2F6BFF" strokeWidth="5" /><path d="M24 14v11l7 4" fill="none" stroke="#1F4FCC" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
  voltar: c => <path d="M30 8L14 24l16 16" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />,
  avancar: c => <path d="M18 8l16 16-16 16" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />,
};
export type NomeIcone = "estrela" | "livro" | "coroa" | "certo" | "errado" | "cadeado" | "taca" | "vida" | "chama" | "chamaApagada" | "inicio" | "missoes" | "armadura" | "ranking" | "som" | "semSom" | "sair" | "ajustes" | "relogio" | "voltar" | "avancar";

export function Ico({ nome, size = 26, cor = "#FFFFFF" }: { nome: NomeIcone; size?: number; cor?: string }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden style={{ display: "block", flexShrink: 0 }}>{P[nome](cor)}</svg>;
}
