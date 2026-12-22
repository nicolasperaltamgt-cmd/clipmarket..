"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { nova, type BusinessConfig } from "./config";
import { buildOpportunities, type Opportunity } from "./data";

const KEY = "recover.config.v1";
type Store = {
  cfg: BusinessConfig; setCfg: (c: BusinessConfig) => void;
  opportunities: Opportunity[]; recovered: string | null;
  recover: (message: string) => void; reset: () => void; resetCount: number;
};
const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;

/** Valida una configuración externa (import o localStorage) completando lo que falte. */
export function normalize(raw: unknown): BusinessConfig {
  const r = (raw ?? {}) as Partial<BusinessConfig>;
  const c = { ...nova, ...r, demo: { ...nova.demo, ...r.demo, lead: { ...nova.demo.lead, ...r.demo?.lead } }, contact: { ...nova.contact, ...r.contact }, offer: { ...nova.offer, ...r.offer } };
  for (const k of ["products", "options", "finishes", "extras", "transport", "installation"] as const)
    if (!Array.isArray(c[k]) || c[k].length === 0) (c[k] as unknown) = nova[k];
  return c;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cfg, set] = useState<BusinessConfig>(nova);
  const [recovered, setRecovered] = useState<string | null>(null);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) set(normalize(JSON.parse(s))); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.style.setProperty("--brand", cfg.brand);
    document.documentElement.style.setProperty("--accent", cfg.accent);
  }, [cfg.brand, cfg.accent]);

  const reset = () => { setRecovered(null); setResetCount((n) => n + 1); };
  const setCfg = (c: BusinessConfig) => {
    set(c); reset();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  };
  const base = useMemo(() => buildOpportunities(cfg), [cfg]);
  const opportunities = useMemo(
    () => base.map((o) => (o.isLead && recovered ? { ...o, status: "Negociación reactivada" as const, days: 0 } : o)),
    [base, recovered],
  );
  return <Ctx.Provider value={{ cfg, setCfg, opportunities, recovered, recover: setRecovered, reset, resetCount }}>{children}</Ctx.Provider>;
}
