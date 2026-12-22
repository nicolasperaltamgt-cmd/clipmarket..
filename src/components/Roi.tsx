"use client";
import { useState } from "react";
import { useStore } from "../lib/store";
import { money } from "../lib/config";
import { roi, type RoiInput } from "../lib/roi";

export default function Roi() {
  const { cfg } = useStore();
  const [v, setV] = useState<RoiInput>(() => ({ inquiries: 45, quotes: 20, conversion: 10, ticket: cfg.demo.lead.value, margin: 18, extra: 0.25 }));
  const r = roi(v, cfg.offer);
  const fields: [keyof RoiInput, string, number][] = [
    ["inquiries", "Consultas mensuales", 1], ["quotes", "Presupuestos enviados por mes", 1], ["conversion", "Conversión actual (%)", 0.5],
    ["ticket", "Valor promedio de una venta (USD)", 500], ["margin", "Margen comercial (%)", 1], ["extra", "Ventas adicionales estimadas por mes", 0.05],
  ];
  const num = (n: number) => n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
  const rows: [string, string, string][] = [
    ["Ingresos adicionales", money(r.revenue), "Facturación, no ganancia"],
    ["Margen comercial adicional", money(r.grossMargin), "Ingresos × margen"],
    ["Beneficio tras el abono", money(r.net), `Margen menos ${money(cfg.offer.monthly)} por mes`],
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card grid content-start gap-4 p-5 sm:grid-cols-2">
        {fields.map(([k, label, step]) => (
          <label key={k} className="block min-w-0">
            <span className="label">{label}</span>
            <input type="number" min={0} step={step} className="field" value={Number.isNaN(v[k]) ? "" : v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value === "" ? NaN : Number(e.target.value) })} />
          </label>
        ))}
        <p className="text-xs text-muted sm:col-span-2">Hoy: {num(r.sales)} ventas por mes ({money(r.currentRevenue)}). Con la estimación, la conversión pasaría a {num(r.newConversion)}%.</p>
        {r.overQuoted && <p className="text-xs text-rose-700 sm:col-span-2">Hay más presupuestos que consultas: revisá los datos.</p>}
        {r.capped && <p className="text-xs text-rose-700 sm:col-span-2">Las ventas adicionales se limitaron a los presupuestos que hoy no se cierran.</p>}
      </div>
      <div className="rounded-xl bg-brand p-6 text-white">
        <div className="text-sm text-white/70">Escenario mensual, según tus supuestos</div>
        {rows.map(([l, val, note]) => (
          <div key={l} className="flex items-baseline justify-between gap-3 border-b border-white/15 py-3"><div><div className="text-sm">{l}</div><div className="text-xs text-white/60">{note}</div></div><div className="text-xl font-semibold whitespace-nowrap">{val}</div></div>
        ))}
        <div className="pt-4">
          <div className="text-sm text-white/70">Rentabilidad a 12 meses sobre el costo del servicio ({money(r.yearCost)})</div>
          <div className="mt-1 text-4xl font-semibold" data-testid="roi">{Math.round(r.returnPct).toLocaleString("es-AR")}%</div>
          <div className="mt-1 text-sm text-white/80">Resultado neto anual: {money(r.yearNet)}</div>
          {r.breakEvenSales !== null && <div className="mt-3 rounded-lg bg-white/10 p-3 text-sm">El servicio se paga con {num(r.breakEvenSales)} ventas adicionales en el año.</div>}
        </div>
        <p className="mt-4 text-xs text-white/60">Es una proyección, no una garantía de resultados. No contempla impuestos ni costos propios de atender más ventas.</p>
      </div>
    </div>
  );
}
