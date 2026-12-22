"use client";
import { useEffect, useState } from "react";
import { useStore } from "../lib/store";
import { money } from "../lib/config";
import { buyerReply, defaultMessage } from "../lib/data";
import { DemoTag } from "./ui";

type Step = "ficha" | "analizando" | "mensaje" | "aprobado" | "enviando" | "respuesta";

/** Momento central: análisis, mensaje editable, aprobación, envío y respuesta simulados. */
export default function Recovery({ onDone }: { onDone?: () => void }) {
  const { cfg, recovered, recover } = useStore();
  const lead = cfg.demo.lead;
  const product = cfg.products[lead.productIndex] ?? cfg.products[0];
  const [step, setStep] = useState<Step>(recovered ? "respuesta" : "ficha");
  const [msg, setMsg] = useState(recovered ?? defaultMessage(cfg));

  useEffect(() => {
    if (step === "analizando") { const t = setTimeout(() => setStep("mensaje"), 1400); return () => clearTimeout(t); }
    if (step === "enviando") { const t = setTimeout(() => { setStep("respuesta"); recover(msg); onDone?.(); }, 2200); return () => clearTimeout(t); }
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const analysis: [string, string][] = [
    ["Intención de compra", "Alta: pidió precio, plazos y forma de pago"],
    ["Presupuesto declarado", money(lead.value)],
    ["Modelo consultado", product.name],
    ["Días sin seguimiento", `${lead.days} días`],
  ];

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-soft px-5 py-3">
        <div>
          <div className="font-semibold">{lead.name} · {money(lead.value)}</div>
          <div className="text-xs text-muted">Consultó por {product.name} hace {lead.days} días</div>
        </div>
        <div className="flex gap-2">
          <span className={`pill ${recovered ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>{recovered ? "Negociación reactivada" : "Sin seguimiento"}</span>
          <DemoTag />
        </div>
      </div>

      <div className="space-y-4 p-5" aria-live="polite">
        {step === "ficha" && (
          <div className="fade">
            <p className="mb-4 text-sm text-muted">Historial: consulta por WhatsApp, presupuesto enviado y ningún contacto posterior.</p>
            <button className="btn-primary w-full py-3 text-base" onClick={() => setStep("analizando")}>Recuperar oportunidad</button>
          </div>
        )}
        {step === "analizando" && (
          <div className="py-6 text-center text-sm text-muted">
            <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-line border-t-accent" />
            Analizando el historial comercial simulado…
          </div>
        )}
        {step !== "ficha" && step !== "analizando" && (
          <div className="fade">
            <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {analysis.map(([k, v]) => <div key={k} className="bg-white p-3"><dt className="text-xs text-muted">{k}</dt><dd className="text-sm font-medium">{v}</dd></div>)}
            </dl>
            <div className="mt-3 text-sm"><span className="text-muted">Objeciones: </span>{lead.objections.join(" · ")}</div>
            <div className="mt-3 rounded-lg border-l-4 border-accent bg-soft p-3 text-sm"><b>Acción recomendada:</b> escribir hoy, responder la primera objeción y proponer una llamada de 15 minutos.</div>
          </div>
        )}
        {(step === "mensaje" || step === "aprobado") && (
          <div className="fade">
            <label className="label" htmlFor="msg">Mensaje sugerido (editable)</label>
            <textarea id="msg" className="field min-h-36" value={msg} disabled={step === "aprobado"} onChange={(e) => setMsg(e.target.value)} />
            <div className="mt-3 flex flex-wrap gap-2">
              {step === "mensaje" ? (
                <button className="btn-dark" disabled={!msg.trim()} onClick={() => setStep("aprobado")}>Aprobar mensaje</button>
              ) : (
                <>
                  <button className="btn-primary" onClick={() => setStep("enviando")}>Simular envío por WhatsApp</button>
                  <button className="btn-ghost" onClick={() => setStep("mensaje")}>Volver a editar</button>
                </>
              )}
            </div>
            <p className="mt-2 text-xs text-muted">Simulación: no se envía ningún mensaje real.</p>
          </div>
        )}
        {(step === "enviando" || step === "respuesta") && (
          <div className="fade rounded-lg bg-[#eef1ea] p-4">
            <div className="mb-3 text-center text-xs font-medium text-muted">Chat simulado · no es WhatsApp real</div>
            <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#d9f5c8] p-3 text-sm">{msg}<div className="mt-1 text-right text-[11px] text-muted">{step === "enviando" ? "Enviando…" : "Entregado (simulado)"}</div></div>
            {step === "respuesta" && <div className="fade mt-3 max-w-[85%] rounded-xl rounded-tl-sm bg-white p-3 text-sm">{buyerReply(cfg)}<div className="mt-1 text-[11px] text-muted">Respuesta ficticia de {lead.name}</div></div>}
          </div>
        )}
        {step === "respuesta" && <p className="fade rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900"><b>Negociación reactivada.</b> El panel se actualizó automáticamente.</p>}
      </div>
    </div>
  );
}
