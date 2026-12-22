/** Toda la personalización vive en un único objeto BusinessConfig. */
export type Product = { id: string; name: string; blurb: string; price: number; size: number; unitPrice: number };
export type Choice = { name: string; price: number };

export type BusinessConfig = {
  company: string;
  industry: string;
  art: "casa" | "maquina" | "solar" | "auto" | "piscina" | "desarrollo" | "nautica";
  logo: string; // data URL opcional
  brand: string;
  accent: string;
  productNoun: string; // "vivienda", "equipo"...
  sizeLabel: string;
  optionLabel: string;
  options: Choice[];
  finishes: Choice[];
  extras: Choice[];
  transport: Choice[];
  installation: Choice[];
  products: Product[];
  demo: {
    inquiries: number;
    pending: number;
    stale: number;
    priority: number;
    pipeline: number;
    lead: { name: string; productIndex: number; value: number; days: number; objections: string[] };
  };
  contact: { seller: string; whatsapp: string; email: string };
  offer: { setup: number; monthly: number };
};

const choices = (...c: [string, number][]): Choice[] => c.map(([name, price]) => ({ name, price }));
const product = (name: string, blurb: string, price: number, size: number, unitPrice: number): Product => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, blurb, price, size, unitPrice,
});

export const nova: BusinessConfig = {
  company: "NOVA Modular",
  industry: "Viviendas modulares premium",
  art: "casa",
  logo: "",
  brand: "#0b2a5b",
  accent: "#2457d6",
  productNoun: "vivienda",
  sizeLabel: "Metros cuadrados",
  optionLabel: "Habitaciones",
  options: choices(["1 habitación", 0], ["2 habitaciones", 4500], ["3 habitaciones", 9000], ["4 habitaciones", 14500]),
  finishes: choices(["Esencial", 0], ["Premium", 7800], ["Signature", 15600]),
  extras: choices(["Deck exterior", 4200], ["Paneles solares", 6900], ["Domótica", 2800], ["Calefacción central", 3600]),
  transport: choices(["Retiro en planta", 0], ["Hasta 100 km", 1800], ["De 100 a 500 km", 4300]),
  installation: choices(["Sin instalación", 0], ["Montaje estándar", 5200], ["Llave en mano", 11800]),
  products: [
    product("Nova Loft", "Un ambiente amplio para escapadas o renta.", 38000, 45, 720),
    product("Nova Patagonia", "Dos habitaciones, gran ventanal y galería.", 52000, 72, 690),
    product("Nova Horizonte", "Casa principal de líneas largas y doble ala.", 79000, 118, 650),
  ],
  demo: {
    inquiries: 124, pending: 38, stale: 17, priority: 8, pipeline: 420000,
    lead: {
      name: "Federico", productIndex: 1, value: 65000, days: 12,
      objections: ["Plazo de entrega antes del invierno", "Forma de pago: consultó por cuotas", "Costo de traslado al terreno"],
    },
  },
  contact: { seller: "", whatsapp: "", email: "" },
  offer: { setup: 1000, monthly: 300 },
};

type Preset = Partial<Omit<BusinessConfig, "demo">> & { demo: BusinessConfig["demo"] };
const make = (p: Preset): BusinessConfig => ({ ...nova, ...p });
const demo = (pipeline: number, value: number, name: string, objections: string[], n = [96, 31, 14, 6]): BusinessConfig["demo"] => ({
  inquiries: n[0], pending: n[1], stale: n[2], priority: n[3], pipeline,
  lead: { name, productIndex: 1, value, days: 11, objections },
});

export const presets: Record<string, BusinessConfig> = {
  "Casas modulares": nova,
  "Maquinaria industrial": make({
    company: "Vector Industrial", industry: "Maquinaria industrial", art: "maquina", brand: "#1c2430", accent: "#c2560c",
    productNoun: "equipo", sizeLabel: "Potencia (kW)", optionLabel: "Automatización",
    options: choices(["Manual", 0], ["Semiautomática", 6500], ["Automática", 15000]),
    finishes: choices(["Estándar", 0], ["Uso intensivo", 5400], ["Grado alimentario", 9800]),
    extras: choices(["Repuestos críticos", 2900], ["Capacitación", 1500], ["Garantía extendida", 3800], ["Monitoreo remoto", 2400]),
    installation: choices(["Sin instalación", 0], ["Puesta en marcha", 3900], ["Integración a línea", 9500]),
    products: [product("Compresor VX", "Aire comprimido para planta mediana.", 24000, 30, 210), product("Envasadora L4", "Línea de envasado de cuatro cabezales.", 48000, 18, 600), product("Centro CNC M7", "Mecanizado de precisión.", 96000, 22, 900)],
    demo: demo(610000, 58000, "Laura", ["Plazo de importación de repuestos", "Financiación a 12 meses", "Capacitación del operario"]),
  }),
  "Energía solar": make({
    company: "Helio Sur", industry: "Energía solar", art: "solar", brand: "#0c3b3a", accent: "#0f8a6d",
    productNoun: "sistema", sizeLabel: "Potencia (kWp)", optionLabel: "Almacenamiento",
    options: choices(["Sin batería", 0], ["5 kWh", 3200], ["10 kWh", 5900]),
    finishes: choices(["Estándar", 0], ["Alta eficiencia", 1400], ["Bifacial", 2600]),
    extras: choices(["Cargador vehicular", 1100], ["Monitoreo", 350], ["Mantenimiento anual", 480]),
    installation: choices(["Techo inclinado", 1200], ["Techo plano", 1600], ["Sobre suelo", 2900]),
    products: [product("Hogar 5", "Autoconsumo residencial.", 5800, 5, 850), product("Comercio 20", "Locales y pymes.", 17500, 20, 700), product("Industria 100", "Cubiertas industriales.", 68000, 100, 560)],
    demo: demo(186000, 22500, "Martina", ["Plazo de recupero de la inversión", "Estado de la cubierta", "Trámite con la distribuidora"]),
  }),
  "Concesionarias premium": make({
    company: "Austral Motors", industry: "Concesionaria premium", art: "auto", brand: "#111318", accent: "#4b5cc4",
    productNoun: "vehículo", sizeLabel: "Potencia (CV)", optionLabel: "Plazas",
    options: choices(["5 plazas", 0], ["7 plazas", 3500]),
    finishes: choices(["Pintura sólida", 0], ["Metalizada", 900], ["Edición especial", 4200]),
    extras: choices(["Paquete de asistencia", 2600], ["Techo panorámico", 1800], ["Audio premium", 1400]),
    transport: choices(["Retiro en salón", 0], ["Entrega a domicilio", 400]),
    installation: choices(["Sin gestoría", 0], ["Gestoría y patentamiento", 1900]),
    products: [product("Sedán S", "Sedán ejecutivo.", 46000, 190, 60), product("SUV Gran Tour", "SUV familiar premium.", 68000, 250, 80), product("Coupé RS", "Deportivo de serie limitada.", 94000, 380, 90)],
    demo: demo(1240000, 74000, "Gonzalo", ["Valor de su usado", "Plazo de entrega del color", "Tasa de financiación"]),
  }),
  "Fabricantes de piscinas": make({
    company: "Azur Piscinas", industry: "Fabricación de piscinas", art: "piscina", brand: "#083a55", accent: "#0a7ea4",
    productNoun: "piscina", sizeLabel: "Superficie (m²)", optionLabel: "Profundidad",
    options: choices(["Uniforme", 0], ["Con desnivel", 900], ["Con playa húmeda", 2100]),
    finishes: choices(["Gel coat", 0], ["Venecita", 2800], ["Piedra natural", 5200]),
    extras: choices(["Climatización", 3400], ["Cubierta de seguridad", 1600], ["Iluminación LED", 550]),
    installation: choices(["Solo casco", 0], ["Instalación completa", 4800]),
    products: [product("Azur Compact", "Para patios urbanos.", 7900, 12, 380), product("Azur Family", "Formato clásico familiar.", 13500, 28, 340), product("Azur Infinity", "Borde infinito.", 28000, 45, 420)],
    demo: demo(214000, 21000, "Paula", ["Llegar instalada antes del verano", "Acceso de la grúa al fondo", "Pago en etapas"]),
  }),
  "Desarrolladoras inmobiliarias": make({
    company: "Trama Desarrollos", industry: "Desarrollo inmobiliario", art: "desarrollo", brand: "#24201c", accent: "#8a6a2f",
    productNoun: "unidad", sizeLabel: "Metros cuadrados", optionLabel: "Dormitorios",
    options: choices(["1 dormitorio", 0], ["2 dormitorios", 9000], ["3 dormitorios", 21000]),
    finishes: choices(["Base", 0], ["Premium", 8500]),
    extras: choices(["Cochera", 18000], ["Baulera", 4500], ["Amoblamiento", 7200]),
    transport: choices(["No aplica", 0]),
    installation: choices(["Entrega estándar", 0], ["Entrega amoblada", 6500]),
    products: [product("Estudio Norte", "Ideal inversión.", 72000, 38, 1800), product("Residencia Parque", "Dos dormitorios con balcón.", 128000, 72, 1750), product("Penthouse Río", "Terraza propia.", 265000, 140, 1900)],
    demo: demo(2860000, 132000, "Ricardo", ["Fecha de posesión", "Anticipo y cuotas en pesos", "Orientación de la unidad"]),
  }),
  "Empresas de náutica": make({
    company: "Delta Náutica", industry: "Náutica", art: "nautica", brand: "#0a2342", accent: "#1f6fb2",
    productNoun: "embarcación", sizeLabel: "Eslora (pies)", optionLabel: "Motorización",
    options: choices(["Motor simple", 0], ["Doble motor", 18000]),
    finishes: choices(["Estándar", 0], ["Sport", 3800], ["Lujo", 9200]),
    extras: choices(["Electrónica de navegación", 2900], ["Tráiler", 4100], ["Toldo completo", 1200]),
    installation: choices(["Entrega en astillero", 0], ["Botadura y prueba", 1500]),
    products: [product("Delta 19", "Lancha abierta.", 27000, 19, 1300), product("Delta 26 Cabin", "Cabina para fines de semana.", 62000, 26, 2100), product("Delta 34 Fly", "Crucero con flybridge.", 185000, 34, 4200)],
    demo: demo(980000, 68000, "Hernán", ["Disponibilidad antes de la temporada", "Toma de su lancha actual", "Amarra y mantenimiento"]),
  }),
};

export const money = (n: number) => "USD " + Math.round(n).toLocaleString("es-AR");
