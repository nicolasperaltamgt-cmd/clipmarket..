export type RoiInput = { inquiries: number; quotes: number; conversion: number; ticket: number; margin: number; extra: number };
/** Separa ingresos, margen y rentabilidad sobre el costo del servicio. Base mensual. */
export function roi(i: RoiInput, offer: { setup: number; monthly: number }) {
  const n = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);
  const quotes = n(i.quotes), ticket = n(i.ticket), margin = Math.min(n(i.margin), 100) / 100;
  const sales = quotes * (Math.min(n(i.conversion), 100) / 100);
  const extra = Math.min(n(i.extra), Math.max(0, quotes - sales));
  const revenue = extra * ticket;
  const grossMargin = revenue * margin;
  const net = grossMargin - offer.monthly;
  const yearCost = offer.setup + offer.monthly * 12;
  const yearNet = grossMargin * 12 - yearCost;
  return {
    sales, extra, capped: n(i.extra) > extra,
    currentRevenue: sales * ticket, revenue, grossMargin, net, yearCost, yearNet,
    returnPct: yearCost ? (yearNet / yearCost) * 100 : 0,
    breakEvenSales: ticket * margin > 0 ? yearCost / (ticket * margin) : null,
    newConversion: quotes ? ((sales + extra) / quotes) * 100 : 0,
    overQuoted: n(i.quotes) > n(i.inquiries),
  };
}
