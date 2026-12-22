"use client";
import { useEffect, useState } from "react";
import { useStore } from "../lib/store";
import { money } from "../lib/config";
import { CompanyMark, DemoTag, Logo } from "./ui";
import { Kpis } from "./Panel";
import Recovery from "./Recovery";
import Roi from "./Roi";

const titles = ["El problema", "El panel comercial", "Una oportunidad abandonada", "Seguimiento personalizado", "El comprador vuelve", "Impacto potencial", "La propuesta"];

export default function Presentation() {
  const { cfg, recovered, reset, resetCount } = useStore();
  const [i, setI] = useState(0);
  const lead = cfg.demo.lead;
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (e.key === "ArrowRight") setI((x) => Math.min(x + 1, titles.length - 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(x - 1, 0));
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  // Los pasos 3 a 5 comparten el mismo componente para no perder el estado.
  const body =
    i === 0 ? (
      <div className="mx-auto max-w-2xl py-8">
        <h2 className="h2">El interés ya lo pagaste. ¿Quién le está respondiendo?</h2>
        <ul className="mt-6 divide-y divide-line text-lg">
          {["Llegan consultas por varios canales y no quedan en un solo lugar.", "Se envía el presupuesto y nadie agenda el siguiente paso.", "Las objeciones quedan en el teléfono de cada vendedor.", "Nadie sabe cuánto dinero está esperando respuesta."].map((t) => <li key={t} className="py-4">{t}</li>)}
        </ul>
      </div>
    ) : i === 1 ? <Kpis />
    : i >= 2 && i <= 4 ? (
      <div className="mx-auto max-w-2xl space-y-3">
        {i === 2 && <p className="text-muted">{lead.name} consultó hace {lead.days} días por {money(lead.value)} y nadie volvió a escribirle.</p>}
        <Recovery />
      </div>
    ) : i === 5 ? (
      <div className="space-y-4"><p className="text-muted">Completalo con los números reales de la empresa.</p><Roi /></div>
    ) : (
      <div className="card mx-auto max-w-2xl p-6 sm:p-8">
        <h2 className="h2">Preventa de RECOVER para {cfg.company}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div><div className="text-3xl font-semibold text-brand">{money(cfg.offer.setup)}</div><div className="text-sm text-muted">Implementación, pago único</div></div>
          <div><div className="text-3xl font-semibold text-brand">{money(cfg.offer.monthly)}</div><div className="text-sm text-muted">Por mes de servicio</div></div>
        </div>
        <ul className="mt-6 list-disc space-y-1 pl-5 text-sm">
          <li>Diagnóstico de su proceso de seguimiento y carga inicial de oportunidades.</li>
          <li>Primera versión configurada con sus productos y mensajes.</li>
          <li>Revisión semanal de oportunidades junto a su equipo comercial.</li>
          <li>Alcance, plazos y condiciones de salida por escrito antes de pagar.</li>
        </ul>
        <p className="mt-4 rounded-lg bg-soft p-3 text-sm text-muted">Estamos en validación comercial. Lo que vio es una demostración; el producto se implementa según el acuerdo firmado. No garantizamos ventas.</p>
        <a className="btn-primary mt-5 w-full" href="#/contacto">Avanzar con un diagnóstico</a>
      </div>
    );

  return (
    <div className="flex min-h-screen flex-col bg-soft">
      <header className="border-b border-line bg-white">
        <div className="wrap flex h-14 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3"><Logo /><span className="h-5 w-px bg-line" /><CompanyMark /></div>
          <div className="flex gap-2"><button className="btn-ghost py-1.5" onClick={() => { reset(); setI(0); }}>Reiniciar</button><a className="btn-ghost py-1.5" href="#/demo">Salir</a></div>
        </div>
        <div className="h-1 bg-line"><div className="h-1 bg-accent transition-all duration-500" style={{ width: `${((i + 1) / titles.length) * 100}%` }} /></div>
      </header>
      <main className="wrap flex-1 py-6">
        <div className="mb-4 flex items-center justify-between gap-2"><h1 className="text-sm font-medium text-muted">{i + 1} de {titles.length} · {titles[i]}</h1><DemoTag /></div>
        <div key={`${resetCount}-${i >= 2 && i <= 4 ? "r" : i}`} className="fade">{body}</div>
      </main>
      <footer className="sticky bottom-0 border-t border-line bg-white">
        <div className="wrap flex justify-between gap-3 py-3">
          <button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Anterior</button>
          <button className="btn-dark" disabled={i === titles.length - 1 || (i === 4 && !recovered)} onClick={() => setI(i + 1)}>{i === 4 && !recovered ? "Completá el envío" : "Siguiente"}</button>
        </div>
      </footer>
    </div>
  );
}
