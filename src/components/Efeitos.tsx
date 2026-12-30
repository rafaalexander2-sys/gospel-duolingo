"use client";
import { useEffect, useState } from "react";

const CORES = ["#F7B52C", "#69A9FF", "#3DDC97", "#EF5693", "#C0A6FF", "#FF7B84"];

export function Confete({ quantidade = 46 }: { quantidade?: number }) {
  const [pedacos] = useState(() => Array.from({ length: quantidade }, (_, i) => ({
    left: Math.random() * 100, atraso: Math.random() * 0.7, dura: 2 + Math.random() * 1.6,
    lado: 7 + Math.random() * 7, cor: CORES[i % CORES.length], redondo: i % 3 === 0,
  })));
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 60 }}>
      {pedacos.map((p, i) => (
        <span key={i} style={{
          position: "absolute", top: -20, left: `${p.left}%`, width: p.lado, height: p.redondo ? p.lado : p.lado * 1.6,
          borderRadius: p.redondo ? "50%" : 2, background: p.cor, animation: `confetti-fall ${p.dura}s ease-in ${p.atraso}s both`,
        }} />
      ))}
    </div>
  );
}

// Faíscas que saem de um ponto. O pai precisa ter position relative ou absolute.
export function Estouro({ quantidade = 14 }: { quantidade?: number }) {
  const [pedacos] = useState(() => Array.from({ length: quantidade }, (_, i) => {
    const angulo = (i / quantidade) * Math.PI * 2 + Math.random() * 0.5, distancia = 44 + Math.random() * 50;
    return { dx: Math.cos(angulo) * distancia, dy: Math.sin(angulo) * distancia, lado: 6 + Math.random() * 7, cor: CORES[i % CORES.length], atraso: Math.random() * 0.08, redondo: i % 3 !== 0 };
  }));
  return (
    <span aria-hidden style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, pointerEvents: "none", zIndex: 5 }}>
      {pedacos.map((p, i) => (
        <span key={i} style={{
          position: "absolute", left: -p.lado / 2, top: -p.lado / 2, width: p.lado, height: p.lado, borderRadius: p.redondo ? "50%" : 2, background: p.cor,
          "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, animation: `estouro .75s cubic-bezier(.1,.7,.3,1) ${p.atraso}s both`,
        } as React.CSSProperties} />
      ))}
    </span>
  );
}

export function Chama({ size = 16 }: { size?: number }) {
  return (
    <svg className="anima-chama" width={size} height={size * 60 / 52} viewBox="0 0 52 60" aria-hidden>
      <path d="M27 2C29 14 46 20 46 38A20 20 0 0 1 6 38C6 28 12 24 14 16C18 18 20 21 20 25C25 20 28 12 27 2Z" fill="#FF8A2A"/>
      <path d="M27 26C28 33 36 35 36 44A10 10 0 0 1 16 44C16 38 20 36 21 32C23 33 24 34 24 37C26 34 27 31 27 26Z" fill="#FFD56B"/>
    </svg>
  );
}

// De uma a três estrelas, que entram uma por vez
export function Estrelas({ ganhas }: { ganhas: number }) {
  return (
    <div role="img" aria-label={`${ganhas} de 3 estrelas`} style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{ position: "relative", display: "flex", marginBottom: i === 1 ? 10 : 0 }}>
          <svg width={i === 1 ? 54 : 44} height={i === 1 ? 54 : 44} viewBox="0 0 24 24" style={i < ganhas ? { animation: `estrela .5s cubic-bezier(.34,1.56,.64,1) ${0.3 + i * 0.3}s both`, filter: "drop-shadow(0 3px 0 #B97C0B)" } : undefined}>
            <path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7-6.3-3.5-6.300 3.500 1.300-7L1.800 9.200l7.100-.9z" fill={i < ganhas ? "#FFC849" : "#1D3058"} stroke={i < ganhas ? "#FFE08A" : "#2A4273"} strokeWidth="1" strokeLinejoin="round" />
          </svg>
        </span>
      ))}
    </div>
  );
}

// Número que sobe de zero até o valor final
export function Contador({ ate, prefixo = "" }: { ate: number; prefixo?: string }) {
  const [valor, setValor] = useState(0);
  useEffect(() => {
    const inicio = performance.now();
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let quadro = requestAnimationFrame(function passo(agora) {
      const t = semMovimento ? 1 : Math.min(1, (agora - inicio) / 800);
      setValor(Math.round(ate * (1 - (1 - t) ** 3)));
      if (t < 1) quadro = requestAnimationFrame(passo);
    });
    return () => cancelAnimationFrame(quadro);
  }, [ate]);
  return <>{prefixo}{valor.toLocaleString("pt-BR")}</>;
}

const MAX_ERROS_PARES = 2;

// Toque em um item de cada coluna. Ao fechar todos os pares, avisa se passou.
export function CombinarPares({ pares, onFim, onToque }: {
  pares: [string, string][]; onFim: (certa: boolean) => void; onToque: (certo: boolean) => void;
}) {
  const [direita] = useState(() => {
    const ids = pares.map((_, i) => i);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    return ids;
  });
  const [escolha, setEscolha] = useState<{ lado: 0 | 1; id: number } | null>(null);
  const [feitos, setFeitos] = useState<number[]>([]);
  const [erro, setErro] = useState<[number, number] | null>(null);
  const [erros, setErros] = useState(0);

  function tocar(lado: 0 | 1, id: number) {
    if (erro || feitos.includes(id)) return;
    if (!escolha || escolha.lado === lado) { setEscolha({ lado, id }); return; }
    const esq = lado === 0 ? id : escolha.id, dir = lado === 1 ? id : escolha.id;
    setEscolha(null);
    if (esq === dir) {
      const novos = [...feitos, esq];
      setFeitos(novos);
      onToque(true);
      if (novos.length === pares.length) onFim(erros <= MAX_ERROS_PARES);
    } else {
      onToque(false);
      setErros(e => e + 1);
      setErro([esq, dir]);
      setTimeout(() => setErro(null), 450);
    }
  }
  const estado = (lado: 0 | 1, id: number) =>
    feitos.includes(id) ? "certa" : erro?.[lado] === id ? "errada" : escolha?.lado === lado && escolha.id === id ? "escolhida" : undefined;

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {pares.map((_, linha) => ([[0, linha], [1, direita[linha]]] as [0 | 1, number][]).map(([lado, id]) => (
          <button key={`${lado}${id}`} className="opcao" data-estado={estado(lado, id)} disabled={feitos.includes(id)}
            onClick={() => tocar(lado, id)} style={{ justifyContent: "center", textAlign: "center", fontSize: 14, minHeight: 62, padding: "10px 8px" }}>
            {pares[id][lado]}
          </button>
        )))}
      </div>
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-2)", marginTop: 14 }}>
        {erros === 0 ? `Você pode errar até ${MAX_ERROS_PARES} vezes.` : erros <= MAX_ERROS_PARES ? `Erros: ${erros} de ${MAX_ERROS_PARES}` : "Passou do limite, mas termine os pares para aprender."}
      </p>
    </div>
  );
}

// O personagem conta a história antes das perguntas
export function TelaHistoria({ personagem, titulo, falas, onFim, onFechar }: {
  personagem: React.ReactNode; titulo: string; falas: string[]; onFim: () => void; onFechar: () => void;
}) {
  const [i, setI] = useState(0);
  const ultima = i === falas.length - 1;
  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--bg)", display: "flex", justifyContent: "center" }}>
      <main style={{ width: "100%", maxWidth: 450, display: "flex", flexDirection: "column", padding: "16px 20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onFechar} aria-label="Sair da história" style={{ background: "none", border: "none", color: "var(--text-2)", fontSize: 20, cursor: "pointer", padding: 4 }}>✕</button>
          <div style={{ flex: 1, display: "flex", gap: 6 }}>
            {falas.map((_, n) => <span key={n} style={{ flex: 1, height: 6, borderRadius: 9, background: n <= i ? "#F7B52C" : "var(--border-lt)", transition: "background .3s" }} />)}
          </div>
        </div>
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 26 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-0)", letterSpacing: "-0.02em", textAlign: "center" }}>{titulo}</h1>
          <div key={i} className="anima-surge" aria-live="polite" style={{ position: "relative", width: "100%", background: "var(--card)", border: "2px solid var(--border)", borderRadius: 22, padding: "20px 22px" }}>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: "var(--text-0)", textAlign: "center" }}>
              {falas[i].split(" ").map((palavra, n) => <span key={n} style={{ animation: `aparece .3s ease-out ${0.15 + n * 0.05}s both` }}>{palavra} </span>)}
            </p>
            <span aria-hidden style={{ position: "absolute", bottom: -11, left: "50%", width: 20, height: 20, background: "var(--card)", borderRight: "2px solid var(--border)", borderBottom: "2px solid var(--border)", transform: "translateX(-50%) rotate(45deg)" }} />
          </div>
          <div className="anima-flutuar">{personagem}</div>
        </div>
        <button onClick={() => ultima ? onFim() : setI(i + 1)} className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16 }}>
          {ultima ? "Começar" : "Continuar"}
        </button>
        {!ultima && (
          <button onClick={onFim} style={{ background: "none", border: "none", color: "var(--text-2)", fontSize: 14, fontWeight: 600, padding: "14px 0 0", cursor: "pointer" }}>Pular história</button>
        )}
      </main>
    </div>
  );
}
