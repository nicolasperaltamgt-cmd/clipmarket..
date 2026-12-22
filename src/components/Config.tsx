"use client";
import { useState } from "react";
import { normalize, useStore } from "../lib/store";
import { presets, type BusinessConfig, type Choice } from "../lib/config";
import { Logo } from "./ui";

export default function Config() {
  const { cfg, setCfg } = useStore();
  const [note, setNote] = useState("");
  const [json, setJson] = useState("");
  const set = (patch: Partial<BusinessConfig>) => setCfg({ ...cfg, ...patch });
  const setDemo = (patch: Partial<BusinessConfig["demo"]>) => set({ demo: { ...cfg.demo, ...patch } });
  const setLead = (patch: Partial<BusinessConfig["demo"]["lead"]>) => setDemo({ lead: { ...cfg.demo.lead, ...patch } });

  const text = (label: string, value: string, on: (v: string) => void, ph = "") => (
    <label className="block min-w-0"><span className="label">{label}</span><input className="field" value={value} placeholder={ph} onChange={(e) => on(e.target.value)} /></label>
  );
  const num = (label: string, value: number, on: (v: number) => void) => (
    <label className="block min-w-0"><span className="label">{label}</span><input type="number" min={0} className="field" value={value} onChange={(e) => on(Math.max(0, Number(e.target.value)))} /></label>
  );
  const list = (title: string, key: "options" | "finishes" | "extras" | "transport" | "installation") => (
    <div>
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      {cfg[key].map((c: Choice, i) => {
        const upd = (p: Partial<Choice>) => set({ [key]: cfg[key].map((x, j) => (j === i ? { ...x, ...p } : x)) });
        return (
          <div key={i} className="mb-2 flex gap-2">
            <input className="field" aria-label="Nombre" value={c.name} onChange={(e) => upd({ name: e.target.value })} />
            <input className="field !w-28" type="number" aria-label="Precio" value={c.price} onChange={(e) => upd({ price: Number(e.target.value) })} />
            <button className="btn-ghost" aria-label="Quitar" disabled={cfg[key].length === 1} onClick={() => set({ [key]: cfg[key].filter((_, j) => j !== i) })}>×</button>
          </div>
        );
      })}
      <button className="text-sm font-medium text-accent cursor-pointer" onClick={() => set({ [key]: [...cfg[key], { name: "Nuevo ítem", price: 0 }] })}>Agregar</button>
    </div>
  );
  const box = (title: string, children: React.ReactNode, cols = "sm:grid-cols-2") => (
    <section className="card p-5"><h2 className="mb-4 font-semibold text-brand">{title}</h2><div className={`grid gap-4 ${cols}`}>{children}</div></section>
  );

  return (
    <div className="min-h-screen bg-soft">
      <header className="border-b border-line bg-white"><div className="wrap flex h-14 items-center justify-between"><Logo /><div className="flex gap-2"><a className="btn-ghost py-1.5" href="#/demo">Ver demo</a><a className="btn-dark py-1.5" href="#/presentacion">Presentar</a></div></div></header>
      <main className="wrap space-y-4 py-6">
        <div><h1 className="text-xl font-semibold text-brand">Configuración comercial</h1><p className="text-sm text-muted">Los cambios se guardan solos en este navegador. Para llevarlos a otro dispositivo, exportá el archivo.</p></div>
        {box("Rubro de partida", <div className="flex flex-wrap gap-2 sm:col-span-2">{Object.entries(presets).map(([name, p]) => <button key={name} className={p.company === cfg.company ? "btn-dark" : "btn-ghost"} onClick={() => { setCfg({ ...p, contact: cfg.contact, offer: cfg.offer }); setNote(`Cargado: ${name}`); }}>{name}</button>)}</div>)}
        {box("Empresa", <>
          {text("Nombre", cfg.company, (v) => set({ company: v }))}
          {text("Rubro", cfg.industry, (v) => set({ industry: v }))}
          <label className="block"><span className="label">Logo (PNG o JPG, hasta 500 KB)</span><input type="file" accept="image/png,image/jpeg" className="field" onChange={(e) => {
            const f = e.target.files?.[0]; if (!f) return;
            if (f.size > 500_000) return setNote("El logo supera los 500 KB.");
            const r = new FileReader(); r.onload = () => set({ logo: String(r.result) }); r.readAsDataURL(f);
          }} />{cfg.logo && <button className="mt-1 cursor-pointer text-xs text-accent" onClick={() => set({ logo: "" })}>Quitar logo</button>}</label>
          <div className="flex gap-4">
            <label><span className="label">Color principal</span><input type="color" value={cfg.brand} onChange={(e) => set({ brand: e.target.value })} className="h-10 w-20" /></label>
            <label><span className="label">Color de acento</span><input type="color" value={cfg.accent} onChange={(e) => set({ accent: e.target.value })} className="h-10 w-20" /></label>
          </div>
          {text("Cómo llamar al producto", cfg.productNoun, (v) => set({ productNoun: v }))}
          {text("Etiqueta de tamaño", cfg.sizeLabel, (v) => set({ sizeLabel: v }))}
          {text("Etiqueta de opción", cfg.optionLabel, (v) => set({ optionLabel: v }))}
        </>)}
        {box("Productos y precios", cfg.products.map((p, i) => {
          const upd = (x: Partial<typeof p>) => set({ products: cfg.products.map((y, j) => (j === i ? { ...y, ...x } : y)) });
          return <div key={i} className="space-y-2 rounded-lg border border-line p-3">{text("Producto", p.name, (v) => upd({ name: v }))}{text("Descripción", p.blurb, (v) => upd({ blurb: v }))}{num("Precio base (USD)", p.price, (v) => upd({ price: v }))}{num("Tamaño base", p.size, (v) => upd({ size: Math.max(1, v) }))}{num("Precio por unidad extra", p.unitPrice, (v) => upd({ unitPrice: v }))}</div>;
        }), "md:grid-cols-3")}
        {box("Opciones del cotizador", <>{list(cfg.optionLabel, "options")}{list("Terminaciones", "finishes")}{list("Adicionales", "extras")}{list("Transporte", "transport")}{list("Instalación", "installation")}</>)}
        {box("Datos demostrativos", <>
          {num("Consultas recibidas", cfg.demo.inquiries, (v) => setDemo({ inquiries: v }))}
          {num("Presupuestos pendientes", cfg.demo.pending, (v) => setDemo({ pending: Math.min(200, v) }))}
          {num("Sin seguimiento", cfg.demo.stale, (v) => setDemo({ stale: v }))}
          {num("Compradores prioritarios", cfg.demo.priority, (v) => setDemo({ priority: v }))}
          {num("Monto abierto (USD)", cfg.demo.pipeline, (v) => setDemo({ pipeline: v }))}
          {text("Nombre del comprador ficticio", cfg.demo.lead.name, (v) => setLead({ name: v }))}
          {num("Monto del comprador (USD)", cfg.demo.lead.value, (v) => setLead({ value: v }))}
          {num("Días sin seguimiento", cfg.demo.lead.days, (v) => setLead({ days: v }))}
          <label className="block"><span className="label">Producto consultado</span><select className="field" value={cfg.demo.lead.productIndex} onChange={(e) => setLead({ productIndex: Number(e.target.value) })}>{cfg.products.map((p, i) => <option key={i} value={i}>{p.name}</option>)}</select></label>
          <label className="block sm:col-span-2"><span className="label">Objeciones (una por línea)</span><textarea className="field min-h-24" value={cfg.demo.lead.objections.join("\n")} onChange={(e) => setLead({ objections: e.target.value.split("\n") })} /></label>
        </>)}
        {box("Tus datos y tu oferta", <>
          {text("Tu nombre", cfg.contact.seller, (v) => set({ contact: { ...cfg.contact, seller: v } }))}
          {text("WhatsApp con código de país", cfg.contact.whatsapp, (v) => set({ contact: { ...cfg.contact, whatsapp: v } }), "54911...")}
          {text("Correo", cfg.contact.email, (v) => set({ contact: { ...cfg.contact, email: v } }))}
          {num("Implementación (USD)", cfg.offer.setup, (v) => set({ offer: { ...cfg.offer, setup: v } }))}
          {num("Abono mensual (USD)", cfg.offer.monthly, (v) => set({ offer: { ...cfg.offer, monthly: v } }))}
        </>)}
        {box("Exportar o importar", <div className="space-y-2 sm:col-span-2">
          <div className="flex flex-wrap gap-2">
            <button className="btn-dark" onClick={() => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" })); a.download = `recover-${cfg.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`; a.click(); }}>Exportar archivo</button>
            <button className="btn-ghost" onClick={() => setJson(JSON.stringify(cfg))}>Ver como texto</button>
            <button className="btn-ghost" disabled={!json.trim()} onClick={() => { try { setCfg(normalize(JSON.parse(json))); setNote("Configuración importada."); } catch { setNote("El texto no es un JSON válido."); } }}>Importar texto</button>
          </div>
          <textarea className="field min-h-24 font-mono text-xs" placeholder="Pegá acá una configuración exportada" value={json} onChange={(e) => setJson(e.target.value)} />
        </div>)}
        {note && <p role="status" className="text-sm text-accent">{note}</p>}
      </main>
    </div>
  );
}
