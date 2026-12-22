"use client";
import { useState } from "react";
import { useStore } from "../lib/store";
import { CompanyMark, DemoTag, Logo } from "./ui";
import Panel from "./Panel";
import Recovery from "./Recovery";
import Quoter from "./Quoter";

const tabs = { panel: "Panel comercial", oportunidad: "Oportunidad", cotizador: "Cotizador" } as const;
type Tab = keyof typeof tabs;

export default function Demo() {
  const { cfg, reset, resetCount, recovered } = useStore();
  const [tab, setTab] = useState<Tab>("panel");
  return (
    <div className="min-h-screen bg-soft">
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="wrap flex h-14 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3"><Logo /><span className="h-5 w-px bg-line" /><CompanyMark /></div>
          <div className="flex gap-2">
            <button className="btn-ghost py-1.5" onClick={() => { reset(); setTab("panel"); }}>Reiniciar</button>
            <a className="btn-dark hidden py-1.5 sm:inline-flex" href="#/presentacion">Presentar</a>
          </div>
        </div>
        <nav className="wrap flex gap-5 overflow-x-auto">
          {(Object.keys(tabs) as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`cursor-pointer border-b-2 py-2.5 text-sm whitespace-nowrap ${tab === t ? "border-accent font-medium text-ink" : "border-transparent text-muted"}`}>{tabs[t]}</button>
          ))}
        </nav>
      </header>
      <main className="wrap space-y-4 py-6" key={resetCount}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><h1 className="text-xl font-semibold text-brand">{tabs[tab]}</h1><p className="text-sm text-muted">{cfg.industry}</p></div>
          <DemoTag />
        </div>
        {tab === "panel" && !recovered && (
          <button onClick={() => setTab("oportunidad")} className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-left">
            <span className="text-sm"><b>Oportunidad abandonada:</b> {cfg.demo.lead.name} lleva {cfg.demo.lead.days} días sin respuesta.</span>
            <span className="text-sm font-medium whitespace-nowrap text-rose-800">Revisar</span>
          </button>
        )}
        {tab === "panel" && <Panel onOpenLead={() => setTab("oportunidad")} />}
        {tab === "oportunidad" && <div className="mx-auto max-w-2xl space-y-3"><Recovery />{recovered && <button className="btn-ghost w-full" onClick={() => setTab("panel")}>Ver el panel actualizado</button>}</div>}
        {tab === "cotizador" && <Quoter />}
      </main>
    </div>
  );
}
