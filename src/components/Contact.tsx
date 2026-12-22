"use client";
import { useState } from "react";
import { useStore } from "../lib/store";

/** Sin backend: arma el pedido y lo abre en el correo o WhatsApp del visitante. */
export default function Contact() {
  const { cfg } = useStore();
  const [f, setF] = useState({ name: "", company: "", reach: "", note: "" });
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const wa = cfg.contact.whatsapp.replace(/\D/g, "");
  const input = (k: keyof typeof f, label: string, required = true) => (
    <label className="block"><span className="label">{label}</span><input required={required} className="field" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>
  );
  return (
    <form className="card grid gap-3 p-5 text-ink" onSubmit={(e) => { e.preventDefault(); setCopied(false); setText(`Hola, quiero coordinar una reunión sobre RECOVER.\nNombre: ${f.name}\nEmpresa: ${f.company}\nContacto: ${f.reach}${f.note ? `\nComentario: ${f.note}` : ""}`); }}>
      {input("name", "Nombre")}
      {input("company", "Empresa")}
      {input("reach", "Correo o teléfono")}
      {input("note", "¿Qué te gustaría resolver? (opcional)", false)}
      <button className="btn-primary">Preparar solicitud</button>
      {text && (
        <div className="fade rounded-lg bg-soft p-3 text-sm">
          <p className="mb-2 font-medium">Tu solicitud está lista. Todavía no se envió: elegí cómo mandarla.</p>
          <pre className="mb-3 font-sans whitespace-pre-wrap text-muted">{text}</pre>
          <div className="flex flex-wrap gap-2">
            {wa && <a className="btn-dark" target="_blank" rel="noreferrer" href={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`}>Abrir WhatsApp</a>}
            {cfg.contact.email && <a className="btn-ghost" href={`mailto:${cfg.contact.email}?subject=${encodeURIComponent("Reunión RECOVER")}&body=${encodeURIComponent(text)}`}>Abrir correo</a>}
            <button type="button" className="btn-ghost" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {})}>{copied ? "Copiado" : "Copiar texto"}</button>
          </div>
        </div>
      )}
      <p className="text-xs text-muted">Este formulario no guarda datos.</p>
    </form>
  );
}
