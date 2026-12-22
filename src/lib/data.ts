/** Datos demostrativos deterministas derivados de la configuración. Reemplazar por un repositorio real. */
import type { BusinessConfig } from "./config";

export type Status = "Sin seguimiento" | "En seguimiento" | "Negociación reactivada";
export type Priority = "Alta" | "Media" | "Baja";
export type Opportunity = {
  id: string; name: string; product: string; value: number; days: number;
  status: Status; priority: Priority; channel: string; isLead: boolean;
};

const names = ["Sofía R.", "Julián M.", "Camila T.", "Nicolás B.", "Valentina G.", "Mateo L.", "Lucía P.", "Tomás A.", "Agustina F.", "Bruno S.",
  "Carolina D.", "Diego H.", "Elena V.", "Franco Q.", "Gabriela N.", "Ignacio C.", "Josefina E.", "Lautaro K.", "Micaela O.", "Pablo Z.",
  "Renata I.", "Santiago U.", "Florencia Y.", "Joaquín W.", "Antonella J.", "Emiliano R.", "Milagros T.", "Facundo M.", "Daniela B.", "Ramiro G.",
  "Victoria L.", "Ezequiel P.", "Clara A.", "Marcos F.", "Abril S.", "Leandro D.", "Pilar H."];
const channels = ["WhatsApp", "Sitio web", "Instagram", "Referido", "Exposición"];

export function buildOpportunities(cfg: BusinessConfig): Opportunity[] {
  const d = cfg.demo;
  const total = Math.max(1, Math.round(d.pending));
  const stale = Math.min(Math.max(1, d.stale), total);
  const priority = Math.min(Math.max(1, d.priority), total);
  const rest = Math.max(0, d.pipeline - d.lead.value);
  const weights = Array.from({ length: total - 1 }, (_, i) => 70 + ((i * 37) % 61));
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  const values = weights.map((w) => Math.round((rest * w) / sum / 100) * 100);
  if (values.length) values[values.length - 1] += rest - values.reduce((a, b) => a + b, 0);

  const lead: Opportunity = {
    id: "lead", name: d.lead.name, product: cfg.products[d.lead.productIndex]?.name ?? cfg.products[0].name,
    value: d.lead.value, days: d.lead.days, status: "Sin seguimiento", priority: "Alta", channel: "WhatsApp", isLead: true,
  };
  const others = values.map((value, i): Opportunity => {
    const isStale = i < stale - 1;
    return {
      id: "op" + i, name: names[i % names.length], product: cfg.products[(i * 2 + 1) % cfg.products.length].name, value,
      days: isStale ? 8 + ((i * 5) % 23) : 1 + (i % 6),
      status: isStale ? "Sin seguimiento" : "En seguimiento",
      // prioritarios repartidos entre abandonadas y activas
      priority: i % 4 === 0 && i / 4 < priority - 1 ? "Alta" : i % 3 === 0 ? "Baja" : "Media",
      channel: channels[(i * 3) % channels.length], isLead: false,
    };
  });
  let missing = priority - 1 - others.filter((o) => o.priority === "Alta").length;
  for (const o of others) if (missing > 0 && o.priority !== "Alta") { o.priority = "Alta"; missing--; }
  return [lead, ...others];
}

export function defaultMessage(cfg: BusinessConfig): string {
  const d = cfg.demo.lead;
  const p = cfg.products[d.productIndex]?.name ?? cfg.products[0].name;
  const obj = (d.objections[0] ?? "los plazos").toLowerCase();
  return `Hola ${d.name}, ¿cómo estás? Te escribo de ${cfg.company}. Hace unos días consultaste por ${p} y quedó pendiente responderte. Preparé la información sobre ${obj} y las alternativas de pago. ¿Te queda bien una llamada de 15 minutos esta semana para revisarlo?`;
}

export const buyerReply = (cfg: BusinessConfig) =>
  `¡Hola! Sí, sigo interesado en la ${cfg.productNoun}. Pensé que ya no me iban a contestar. ¿Podemos hablar el jueves por la tarde?`
    .replace(/en la (equipo|sistema|vehículo)/, "en el $1");
