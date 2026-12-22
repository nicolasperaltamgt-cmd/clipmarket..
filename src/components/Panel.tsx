"use client";
import { useState } from "react";
import { useStore } from "../lib/store";
import { money } from "../lib/config";
import type { Opportunity } from "../lib/data";

const statusStyle: Record<Opportunity["status"], string> = {
  "Sin seguimiento": "bg-rose-100 text-rose-800",
  "En seguimiento": "bg-slate-100 text-slate-700",
  "Negociación reactivada": "bg-emerald-100 text-emerald-800",
};
type Filter = "todas" | "sin" | "prioritarias" | "reactivadas";

export function Kpis({ filter, setFilter }: { filter?: Filter; setFilter?: (f: Filter) => void }) {
  const { cfg, opportunities: ops } = useStore();
  const re = ops.filter((o) => o.status === "Negociación reactivada");
  const cards: { label: string; value: string; note: string; f?: Filter }[] = [
    { label: "Consultas recibidas", value: String(cfg.demo.inquiries), note: "Último trimestre" },
    { label: "Presupuestos pendientes", value: String(ops.length), note: "Sin decisión del cliente", f: "todas" },
    { label: "Sin seguimiento", value: String(ops.filter((o) => o.status === "Sin seguimiento").length), note: "Más de 7 días sin contacto", f: "sin" },
    { label: "Compradores prioritarios", value: String(ops.filter((o) => o.priority === "Alta").length), note: "Mayor intención detectada", f: "prioritarias" },
    { label: "Oportunidades abiertas", value: money(ops.reduce((a, o) => a + o.value, 0)), note: "No son ventas aseguradas" },
    { label: "Reactivadas", value: String(re.length), note: money(re.reduce((a, o) => a + o.value, 0)), f: "reactivadas" },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
      {cards.map((c) => (
        <button key={c.label} disabled={!c.f || !setFilter} onClick={() => setFilter?.(c.f!)}
          className={`bg-white p-4 text-left transition enabled:cursor-pointer enabled:hover:bg-soft ${filter && c.f === filter ? "shadow-[inset_0_-3px_0_var(--accent)]" : ""}`}>
          <div className="text-xs text-muted">{c.label}</div>
          <div key={c.value} className="fade mt-1 text-2xl font-semibold tracking-tight text-brand">{c.value}</div>
          <div className="mt-0.5 text-xs text-muted">{c.note}</div>
        </button>
      ))}
    </div>
  );
}

function Charts() {
  const { cfg, opportunities: ops } = useStore();
  const byProduct = cfg.products.map((p) => ({ label: p.name, v: ops.filter((o) => o.product === p.name).reduce((a, o) => a + o.value, 0) }));
  const max = Math.max(1, ...byProduct.map((x) => x.v));
  const funnel = [
    { label: "Consultas", v: cfg.demo.inquiries },
    { label: "Presupuestos pendientes", v: ops.length },
    { label: "Sin seguimiento", v: ops.filter((o) => o.status === "Sin seguimiento").length },
    { label: "Prioritarios", v: ops.filter((o) => o.priority === "Alta").length },
  ];
  const fmax = Math.max(1, ...funnel.map((f) => f.v));
  const block = (title: string, rows: { label: string; v: number }[], top: number, fmt: (n: number) => string) => (
    <div className="card p-5">
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.label} title={`${r.label}: ${fmt(r.v)}`}>
            <div className="mb-1 flex justify-between gap-2 text-xs"><span className="truncate text-muted">{r.label}</span><span className="font-medium">{fmt(r.v)}</span></div>
            <div className="h-2 rounded bg-soft"><div className="h-2 rounded bg-accent transition-all duration-700" style={{ width: `${(r.v / top) * 100}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {block("Monto abierto por producto", byProduct, max, money)}
      {block("Del interés al seguimiento", funnel, fmax, String)}
    </div>
  );
}

function Table({ filter, setFilter, onOpen }: { filter: Filter; setFilter: (f: Filter) => void; onOpen: () => void }) {
  const { opportunities: ops } = useStore();
  const [q, setQ] = useState("");
  const [product, setProduct] = useState("");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const rows = ops
    .filter((o) => filter === "todas" || (filter === "sin" && o.status === "Sin seguimiento") || (filter === "prioritarias" && o.priority === "Alta") || (filter === "reactivadas" && o.status === "Negociación reactivada"))
    .filter((o) => (!product || o.product === product) && o.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => Number(b.isLead) - Number(a.isLead) || Number(b.priority === "Alta") - Number(a.priority === "Alta") || b.days - a.days);
  const shown = all ? rows : rows.slice(0, 8);
  const sel = ops.find((o) => o.id === open);
  return (
    <div className="card">
      <div className="grid gap-2 border-b border-line p-4 sm:grid-cols-3">
        <input className="field" placeholder="Buscar por nombre" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar por nombre" />
        <select className="field" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} aria-label="Filtrar por estado">
          <option value="todas">Todas las oportunidades</option><option value="sin">Sin seguimiento</option><option value="prioritarias">Prioritarias</option><option value="reactivadas">Reactivadas</option>
        </select>
        <select className="field" value={product} onChange={(e) => setProduct(e.target.value)} aria-label="Filtrar por producto">
          <option value="">Todos los productos</option>
          {[...new Set(ops.map((o) => o.product))].map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted">
            <tr><th className="px-4 py-2 font-medium">Comprador</th><th className="hidden px-4 py-2 font-medium md:table-cell">Producto</th><th className="px-4 py-2 text-right font-medium">Monto</th><th className="hidden px-4 py-2 text-right font-medium sm:table-cell">Días</th><th className="px-4 py-2 font-medium">Estado</th></tr>
          </thead>
          <tbody>
            {shown.map((o) => (
              <tr key={o.id} onClick={() => (o.isLead ? onOpen() : setOpen(o.id))} className={`cursor-pointer border-t border-line hover:bg-soft ${o.isLead ? "bg-accent/5" : ""}`}>
                <td className="px-4 py-3"><button className="cursor-pointer text-left font-medium">{o.name}</button><div className="text-xs text-muted">{o.channel} · Prioridad {o.priority.toLowerCase()}</div></td>
                <td className="hidden px-4 py-3 md:table-cell">{o.product}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap">{money(o.value)}</td>
                <td className="hidden px-4 py-3 text-right sm:table-cell">{o.days}</td>
                <td className="px-4 py-3"><span className={`pill ${statusStyle[o.status]}`}>{o.status}</span></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="px-4 py-8 text-center text-muted">No hay oportunidades con estos filtros.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-line px-4 py-3 text-xs text-muted">
        <span>{shown.length} de {rows.length}</span>
        {rows.length > 8 && <button className="cursor-pointer font-medium text-accent" onClick={() => setAll(!all)}>{all ? "Ver menos" : "Ver todas"}</button>}
      </div>
      {sel && (
        <div className="fade flex items-start justify-between gap-3 border-t border-line bg-soft p-4 text-sm">
          <div><b>{sel.name}</b> · {sel.product} · {money(sel.value)}<div className="text-muted">{sel.days} días desde el último contacto. Acción sugerida: {sel.status === "Sin seguimiento" ? "retomar el contacto esta semana." : "mantener el seguimiento acordado."}</div></div>
          <button className="btn-ghost shrink-0 py-1" onClick={() => setOpen(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}

export default function Panel({ onOpenLead }: { onOpenLead: () => void }) {
  const [filter, setFilter] = useState<Filter>("todas");
  return (
    <div className="space-y-4">
      <Kpis filter={filter} setFilter={setFilter} />
      <Charts />
      <Table filter={filter} setFilter={setFilter} onOpen={onOpenLead} />
    </div>
  );
}
