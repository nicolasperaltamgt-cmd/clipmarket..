import { jsPDF } from "jspdf";
import { money, type BusinessConfig } from "./config";

export function downloadQuote(cfg: BusinessConfig, title: string, lines: [string, number][], total: number) {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  pdf.setFillColor(cfg.brand); pdf.rect(0, 0, 210, 34, "F");
  pdf.setTextColor("#ffffff"); pdf.setFontSize(20); pdf.text(cfg.company, 18, 17);
  pdf.setFontSize(10); pdf.text("Presupuesto demostrativo - sin validez comercial", 18, 26);
  if (cfg.logo.startsWith("data:image/png") || cfg.logo.startsWith("data:image/jpeg")) {
    try { const p = pdf.getImageProperties(cfg.logo); const h = 18, w = Math.min(40, (p.width / p.height) * h); pdf.addImage(cfg.logo, 192 - w, 8, w, h); } catch {}
  }
  pdf.setTextColor("#0d1524"); pdf.setFontSize(14); pdf.text(title, 18, 48);
  pdf.setFontSize(10); pdf.setTextColor("#5b6577"); pdf.text("Fecha: " + new Date().toLocaleDateString("es-AR"), 18, 55);
  let y = 68;
  pdf.setTextColor("#0d1524");
  for (const [label, value] of lines) {
    pdf.text(label, 18, y); pdf.text(money(value), 192, y, { align: "right" });
    pdf.setDrawColor("#e3e7ee"); pdf.line(18, y + 3, 192, y + 3); y += 10;
  }
  pdf.setFontSize(15); pdf.text("Total estimado", 18, y + 8); pdf.text(money(total), 192, y + 8, { align: "right" });
  pdf.setFontSize(9); pdf.setTextColor("#5b6577");
  pdf.text(pdf.splitTextToSize("Valores ficticios para demostrar el funcionamiento. No incluyen impuestos ni constituyen una oferta. Generado con la demo de RECOVER.", 174), 18, y + 24);
  pdf.save(`presupuesto-demo-${cfg.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`);
}
