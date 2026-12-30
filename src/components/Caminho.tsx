"use client";
import { useEffect, useRef, useState } from "react";
import { TRILHAS, dadosDaEtapa, type CapituloPronto, type TrilhaId } from "@/data";
import { Ico, type NomeIcone } from "@/components/Icones";

const CORES = [["#B8530A", "#853B05"], ["#0B7A74", "#075551"], ["#7A4CDB", "#5A33AD"], ["#C2364D", "#8F2437"], ["#2A63F0", "#1F4FCC"], ["#BF3480", "#8E235D"]];
const DESVIOS = [0, 46, 74, 46, 0, -10];
const ICONES: NomeIcone[] = ["estrela", "livro", "coroa", "estrela", "coroa"];

const rolarAte = (el: HTMLElement | null) => {
  if (!el) return;
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ block: "center", behavior: suave ? "smooth" : "auto" });
};

// A tela inicial: todos os capítulos da trilha em um caminho só, e cada bola é uma etapa
export function Caminho({ trilha, completos, etapasFeitas, recordes, mascote, onEtapa, aviso, fim }: {
  trilha: TrilhaId; completos: Set<string>; etapasFeitas: Record<string, number>;
  mascote: (cap: CapituloPronto) => React.ReactNode;
  onEtapa: (cap: CapituloPronto, etapa: number) => void;
  recordes: Record<string, number>;
  aviso?: React.ReactNode;
  fim: React.ReactNode; // aparece quando a trilha inteira está feita
}) {
  const { capitulos, titulo, grupo } = TRILHAS[trilha];
  const [aberta, setAberta] = useState<string | null>(null);
  const atualRef = useRef<HTMLDivElement>(null);
  const idxAtual = capitulos.findIndex(c => !completos.has(`${trilha}_${c.id}`));

  useEffect(() => { if (idxAtual > 0 || atualRef.current?.dataset.etapa !== "0") atualRef.current?.scrollIntoView({ block: "center" }); }, [idxAtual]);

  return (
    <div className="caminho" onClick={() => setAberta(null)} onKeyDown={e => { if (e.key === "Escape") setAberta(null); }}>
      {aviso}
      {idxAtual === -1 && fim}
      {capitulos.map((cap, c) => {
        const chave = `${trilha}_${cap.id}`, completo = completos.has(chave);
        const total = cap.etapas.length;
        const feitas = completo ? total : Math.min(etapasFeitas[chave] ?? 0, total - 1);
        const liberado = c === 0 || grupo === "tema" || completo || completos.has(`${trilha}_${capitulos[c - 1].id}`);
        const lado = c % 2 ? 1 : -1;
        const [cor, sombra] = CORES[c % CORES.length];
        return (
          <section key={cap.id} className={`unidade${aberta?.startsWith(`${cap.id}_`) ? " unidade-aberta" : ""}`} style={{ "--c": cor, "--c2": sombra, containIntrinsicSize: `auto ${178 + (total + 1) * 100}px` } as React.CSSProperties}>
            <header className="faixa"><div><small>{titulo}, capítulo {c + 1}</small><h2>{cap.titulo}</h2></div></header>
            <div className="trilho">
              <div className="mascote" style={{ [lado > 0 ? "left" : "right"]: 0 }}>{mascote(cap)}</div>
              {[...cap.etapas, null].map((etapa, i) => {
                const trofeu = etapa === null, id = `${cap.id}_${i}`;
                const feita = trofeu ? completo : i < feitas;
                const atual = !trofeu && liberado && !completo && i === feitas;
                const destaque = atual && c === idxAtual; // num tema há vários capítulos abertos, e só um leva o Começar
                const aceso = feita || atual;
                const melhor = recordes[`${chave}_${i}`];
                const { nome, dificuldade } = trofeu ? { nome: "Troféu", dificuldade: "" } : dadosDaEtapa(cap, i);
                return (
                  <div key={i} ref={destaque ? atualRef : undefined} data-etapa={c === 0 ? i : undefined}
                    className={`no${destaque && i > 0 ? " no-atual" : ""}${aceso ? "" : " no-off"}${trofeu && feita ? " no-ouro" : ""}`}
                    style={{ "--dx": `${DESVIOS[i % DESVIOS.length] * lado}px`, zIndex: aberta === id ? 20 : undefined } as React.CSSProperties}>
                    {destaque && <svg className="aro" viewBox="0 0 108 104" aria-hidden><ellipse cx="54" cy="52" rx="50" ry="48" fill="none" stroke="#E3E8F0" strokeWidth="8" /></svg>}
                    {destaque && aberta !== id && <div className="chamada">Começar</div>}
                    <button className="bola" aria-expanded={aberta === id}
                      aria-label={trofeu ? `Troféu de ${cap.titulo}` : `Etapa ${i + 1} de ${cap.titulo}${feita ? ", feita" : atual ? "" : ", bloqueada"}`}
                      onClick={e => { e.stopPropagation(); setAberta(aberta === id ? null : id); }}>
                      <Ico nome={trofeu ? "taca" : feita ? "certo" : atual ? ICONES[i % ICONES.length] : "cadeado"} size={40} cor={aceso ? "#FFFFFF" : "#A3AEC0"} />
                    </button>
                    {aberta === id && (
                      <div ref={rolarAte} className="ficha" onClick={e => e.stopPropagation()}>
                        <strong>{trofeu ? cap.titulo : nome}</strong>
                        <p>{trofeu ? (feita ? "Capítulo completo. Parabéns!" : "Termine todas as etapas para ganhar.")
                          : aceso ? `Etapa ${i + 1} de ${total}. Nível ${dificuldade.toLowerCase()}, ${etapa.length} questões.`
                          : "Termine as etapas anteriores para abrir."}</p>
                        {!trofeu && melhor !== undefined && <p>Seu melhor: {melhor} de {etapa.length}</p>}
                        {!trofeu && aceso && <button onClick={() => onEtapa(cap, i)}>{feita ? "Refazer" : "Começar"}</button>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
