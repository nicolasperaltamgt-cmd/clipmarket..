"use client";
import { useState } from "react";
import { useStore } from "../lib/store";
import { money, type Choice } from "../lib/config";
import { downloadQuote } from "../lib/pdf";
import { Art } from "./ui";

export default function Quoter() {
  const { cfg } = useStore();
  const [pi, setPi] = useState(0);
  const p = cfg.products[pi] ?? cfg.products[0];
  const [size, setSize] = useState(p.size);
  const [sel, setSel] = useState({ option: 0, finish: 0, transport: 0, install: 0 });
  const [extras, setExtras] = useState<number[]>([]);
  const min = Math.max(1, Math.round(p.size * 0.8)), max = Math.round(p.size * 1.6);

  const pick = <T,>(list: T[], i: number) => list[i] ?? list[0];
  const lines: [string, number][] = [
    [`${p.name} (base ${p.size})`, p.price],
    [`${cfg.sizeLabel}: ${size}`, (size - p.size) * p.unitPrice],
    [`${cfg.optionLabel}: ${pick(cfg.options, sel.option).name}`, pick(cfg.options, sel.option).price],
    [`Terminación: ${pick(cfg.finishes, sel.finish).name}`, pick(cfg.finishes, sel.finish).price],
    ...extras.filter((i) => cfg.extras[i]).map((i): [string, number] => [`Adicional: ${cfg.extras[i].name}`, cfg.extras[i].price]),
    [`Transporte: ${pick(cfg.transport, sel.transport).name}`, pick(cfg.transport, sel.transport).price],
    [`Instalación: ${pick(cfg.installation, sel.install).name}`, pick(cfg.installation, sel.install).price],
  ];
  const total = lines.reduce((a, [, v]) => a + v, 0);

  const select = (label: string, key: keyof typeof sel, list: Choice[]) => (
    <label className="block min-w-0">
      <span className="label">{label}</span>
      <select className="field" value={sel[key]} onChange={(e) => setSel({ ...sel, [key]: Number(e.target.value) })}>
        {list.map((c, i) => <option key={c.name} value={i}>{c.name}{c.price ? ` (+ ${money(c.price)})` : ""}</option>)}
      </select>
    </label>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {cfg.products.map((x, i) => (
          <button key={x.id + i} onClick={() => { setPi(i); setSize(x.size); }} aria-pressed={i === pi} className={`card cursor-pointer overflow-hidden text-left ${i === pi ? "ring-2 ring-accent" : ""}`}>
            <Art kind={cfg.art} variant={i % 3} className="aspect-[4/3] w-full" />
            <div className="p-2 sm:p-3"><div className="text-xs font-semibold sm:text-sm">{x.name}</div><div className="hidden text-xs text-muted sm:block">{x.blurb}</div><div className="mt-1 text-xs text-muted">Desde {money(x.price)}</div></div>
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card grid content-start gap-4 p-5 sm:grid-cols-2 lg:col-span-3">
          <label className="block sm:col-span-2">
            <span className="label">{cfg.sizeLabel}: <b className="text-ink">{size}</b></span>
            <input type="range" min={min} max={max} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
          </label>
          {select(cfg.optionLabel, "option", cfg.options)}
          {select("Terminaciones", "finish", cfg.finishes)}
          {select("Transporte", "transport", cfg.transport)}
          {select("Instalación", "install", cfg.installation)}
          <fieldset className="sm:col-span-2">
            <legend className="label">Adicionales</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {cfg.extras.map((x, i) => (
                <label key={x.name} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
                  <input type="checkbox" checked={extras.includes(i)} onChange={() => setExtras(extras.includes(i) ? extras.filter((e) => e !== i) : [...extras, i])} />
                  <span className="flex-1">{x.name}</span><span className="text-xs text-muted">{money(x.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-3 text-sm font-semibold">Presupuesto demostrativo</h3>
          <ul className="divide-y divide-line text-sm">{lines.map(([l, v]) => <li key={l} className="flex justify-between gap-3 py-2"><span className="text-muted">{l}</span><span className="whitespace-nowrap">{money(v)}</span></li>)}</ul>
          <div className="mt-3 flex items-baseline justify-between border-t-2 border-brand pt-3"><span className="font-medium">Total</span><span className="text-2xl font-semibold text-brand" data-testid="total">{money(total)}</span></div>
          <button className="btn-primary mt-4 w-full" onClick={() => downloadQuote(cfg, p.name, lines, total)}>Descargar PDF</button>
          <p className="mt-2 text-xs text-muted">Sin impuestos. Valores ficticios.</p>
        </div>
      </div>
    </div>
  );
}
