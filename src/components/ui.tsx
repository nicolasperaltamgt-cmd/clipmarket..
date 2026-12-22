"use client";
import { useStore } from "../lib/store";
import type { BusinessConfig } from "../lib/config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#/" className={`flex items-center gap-2 font-semibold tracking-tight ${light ? "text-white" : "text-brand"}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M20 12a8 8 0 1 1-2.6-5.9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><path d="M18 2v5h-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      RECOVER
    </a>
  );
}

export function CompanyMark() {
  const { cfg } = useStore();
  return (
    <span className="flex min-w-0 items-center gap-2">
      {cfg.logo ? <img src={cfg.logo} alt="" className="h-7 w-7 rounded object-contain" /> : <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-brand text-xs font-semibold text-white">{cfg.company.slice(0, 1)}</span>}
      <span className="truncate text-sm font-semibold">{cfg.company}</span>
    </span>
  );
}

export const DemoTag = () => <span className="pill border border-amber-300 bg-amber-50 text-amber-800">Datos simulados</span>;

/** Ilustraciones vectoriales originales: sin fotos de terceros ni licencias. */
export function Art({ kind, variant = 1, className = "" }: { kind: BusinessConfig["art"]; variant?: number; className?: string }) {
  const b = "var(--brand)", a = "var(--accent)";
  const glass = (x: number, y: number, w: number, h: number) => (
    <g key={x + "-" + y}><rect x={x} y={y} width={w} height={h} fill="#cfe0f5" /><path d={`M${x} ${y + h}L${x + w * 0.6} ${y}h${w * 0.25}L${x + w * 0.25} ${y + h}z`} fill="#fff" opacity=".45" /><rect x={x} y={y} width={w} height={h} fill="none" stroke={b} strokeWidth="3" /></g>
  );
  const scenes: Record<BusinessConfig["art"], React.ReactNode> = {
    casa: (
      <g>
        <path d="M0 210Q110 165 230 195T400 180V300H0z" fill="#dbe4ee" />
        {variant === 0 && <><path d="M95 232V128l105-48 105 48v104z" fill={b} />{glass(130, 140, 140, 92)}</>}
        {variant === 1 && <><rect x="55" y="140" width="290" height="92" fill="#b98d62" /><rect x="45" y="126" width="310" height="16" fill={b} />{glass(75, 156, 70, 76)}{glass(147, 156, 70, 76)}<rect x="250" y="164" width="34" height="68" fill={b} /></>}
        {variant === 2 && <><rect x="35" y="160" width="330" height="72" fill="#e9edf2" /><rect x="120" y="98" width="210" height="62" fill="#a87c55" /><rect x="112" y="90" width="226" height="10" fill={b} /><rect x="27" y="154" width="346" height="8" fill={b} />{glass(140, 110, 80, 50)}{glass(55, 174, 120, 58)}{glass(230, 174, 110, 58)}</>}
        <rect x="30" y="232" width="340" height="9" fill="#8d6b4c" />
        {[28, 372].map((x) => <path key={x} d={`M${x} 95l24 70h-14l20 62h-60l20-62h-14z`} fill="#2f4f46" />)}
      </g>
    ),
    maquina: <g><rect x="60" y="120" width="190" height="110" rx="6" fill={b} /><rect x="80" y="140" width="90" height="60" fill="#cfe0f5" /><rect x="250" y="160" width="90" height="70" fill="#9aa7b8" /><circle cx="295" cy="142" r="30" fill="none" stroke={a} strokeWidth="14" strokeDasharray="10 6" /><rect x="185" y="140" width="45" height="10" fill={a} /><rect x="40" y="230" width="320" height="12" fill="#6b778a" /></g>,
    solar: <g><circle cx="320" cy="70" r="30" fill="#f2b84b" /><path d="M50 160l150-70 150 70v80H50z" fill="#e9edf2" /><path d="M70 157l125-58 0 45-125 58z" fill={b} /><path d="M205 99l125 58 0 45-125-58z" fill={a} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${95 + i * 28} ${146 - i * 13}v45M${230 + i * 28} ${111 + i * 13}v45`} stroke="#fff" strokeWidth="2" />)}<rect x="175" y="180" width="50" height="60" fill="#9aa7b8" /></g>,
    auto: <g><path d="M45 200q10-35 55-40l55-42q15-10 40-10h45q30 3 55 35l15 15q45 5 50 42v15H45z" fill={b} /><path d="M130 158l40-32q10-7 25-7h15v39zm95-39h20q25 2 45 39h-65z" fill="#cfe0f5" />{[115, 290].map((x) => <g key={x}><circle cx={x} cy="215" r="32" fill="#12161f" /><circle cx={x} cy="215" r="14" fill="#c5ccd6" /></g>)}</g>,
    piscina: <g><rect x="30" y="70" width="340" height="190" rx="10" fill="#d9c6ab" /><rect x="70" y="105" width="260" height="120" rx="14" fill={a} /><path d="M95 145q30-14 60 0t60 0t60 0M95 185q30-14 60 0t60 0t60 0" stroke="#fff" strokeWidth="4" fill="none" opacity=".6" /><path d="M295 105v55M315 105v55M295 125h20M295 143h20" stroke="#fff" strokeWidth="5" /></g>,
    desarrollo: <g><rect x="70" y="60" width="120" height="185" fill={b} /><rect x="200" y="110" width="130" height="135" fill="#a9b4c4" />{[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => glass(83 + c * 35, 75 + r * 33, 24, 22)))}{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => glass(213 + c * 38, 124 + r * 30, 28, 18)))}<rect x="30" y="245" width="340" height="8" fill="#6b778a" /></g>,
    nautica: <g><path d="M0 215q50-20 100 0t100 0t100 0t100 0v85H0z" fill={a} opacity=".35" /><path d="M55 180h290l-45 50H95z" fill={b} /><path d="M120 180l25-45h105l45 45z" fill="#e9edf2" />{glass(155, 145, 80, 25)}<path d="M200 135V70l55 50z" fill={a} /></g>,
  };
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Ilustración del producto" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#eef3f9" />
      {scenes[kind]}
    </svg>
  );
}
