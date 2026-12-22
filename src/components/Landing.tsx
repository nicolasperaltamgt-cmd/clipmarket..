"use client";
import { useEffect } from "react";
import { useStore } from "../lib/store";
import { money } from "../lib/config";
import { Art, DemoTag, Logo } from "./ui";
import { Kpis } from "./Panel";
import Roi from "./Roi";
import Contact from "./Contact";

const nav = [["problema", "Problema"], ["funciona", "Cómo funciona"], ["roi", "Retorno"], ["implementacion", "Implementación"], ["faq", "Preguntas"]];

export default function Landing() {
  const { cfg } = useStore();
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.replace(/^#\/?/, "");
      if (id) document.getElementById(id)?.scrollIntoView();
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  const faq: [string, string][] = [
    ["¿El producto ya está terminado?", "No. Está en validación comercial. La demostración muestra el funcionamiento propuesto y la implementación se construye según el alcance acordado con cada empresa."],
    ["¿Envía mensajes solo a mis clientes?", "No. La propuesta es que sugiera el mensaje y que una persona de tu equipo lo revise y apruebe."],
    ["¿Tengo que cambiar de CRM?", "No es necesario para empezar. Se puede partir de una planilla o de la exportación de tu sistema actual."],
    ["¿Qué pasa con los datos de mis clientes?", "Se definen por escrito antes de recibirlos: qué se usa, dónde se guarda, quién accede y cómo se eliminan. Esta demo no usa datos reales."],
    ["¿Garantizan más ventas?", "No. RECOVER ayuda a ordenar y sostener el seguimiento; cerrar depende también de tu oferta, precio y equipo."],
    ["¿Cuánto cuesta?", `Valor de preventa: ${money(cfg.offer.setup)} de implementación y ${money(cfg.offer.monthly)} por mes.`],
  ];
  const section = "wrap scroll-mt-16 py-16 sm:py-24";
  return (
    <div>
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden gap-6 text-sm text-muted lg:flex">{nav.map(([id, l]) => <a key={id} href={`#/${id}`} className="hover:text-ink">{l}</a>)}</nav>
          <a href="#/contacto" className="btn-dark py-2">Solicitar reunión</a>
        </div>
      </header>

      <section className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
        <div className="fade">
          <p className="kicker">Inteligencia comercial para casas modulares y constructoras premium</p>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-brand sm:text-5xl lg:text-6xl">Tus próximas ventas podrían estar entre los clientes que ya te consultaron</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">RECOVER identifica oportunidades comerciales olvidadas, mejora el seguimiento de presupuestos y ayuda a convertir más consultas en ventas.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#/demo" className="btn-primary px-6 py-3">Explorar demostración</a><a href="#/contacto" className="btn-ghost px-6 py-3">Solicitar reunión comercial</a></div>
        </div>
        <div className="fade relative">
          <Art kind="casa" variant={2} className="aspect-[4/3] w-full rounded-2xl" />
          <div className="card relative mx-3 -mt-10 p-4 shadow-xl shadow-slate-900/10 sm:mx-8">
            <div className="flex items-center justify-between gap-2"><b className="text-sm">{cfg.demo.lead.name} · {money(cfg.demo.lead.value)}</b><DemoTag /></div>
            <p className="mt-1 text-sm text-muted">{cfg.demo.lead.days} días sin seguimiento. Acción sugerida: retomar hoy.</p>
          </div>
        </div>
      </section>

      <section id="problema" className="scroll-mt-16 border-y border-line bg-soft">
        <div className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div><p className="kicker">El problema</p><h2 className="h2">Una venta grande rara vez se cierra en el primer mensaje</h2></div>
          <div className="divide-y divide-line">
            {[["Presupuestos que se enfrían", "Se envía la cotización y el siguiente contacto queda librado a la memoria de alguien."], ["Sin prioridad clara", "Quien está por decidir recibe el mismo trato que quien solo preguntó un precio."], ["Dirección sin visibilidad", "No hay una respuesta simple a cuánto dinero está esperando seguimiento."]].map(([t, d]) => (
              <div key={t} className="py-5"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="funciona" className={section}>
        <p className="kicker">Cómo funciona RECOVER</p><h2 className="h2 max-w-2xl">De la consulta olvidada a una conversación reactivada</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {[["Reúne", "Consultas y presupuestos en una sola vista."], ["Detecta", "Las oportunidades sin seguimiento y las de mayor intención."], ["Propone", "La próxima acción y un mensaje acorde a cada caso."], ["Registra", "La respuesta y el estado, para que nada vuelva a perderse."]].map(([t, d], n) => (
            <li key={t} className="border-t-2 border-brand pt-4"><div className="text-sm text-accent">{n + 1}</div><h3 className="mt-1 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></li>
          ))}
        </ol>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div><h3 className="font-semibold">Para el dueño</h3><p className="mt-2 text-muted">Ve cuánto hay abierto y qué está frenado, sin pedir planillas.</p></div>
          <div><h3 className="font-semibold">Para la gerencia comercial</h3><p className="mt-2 text-muted">Ordena al equipo por prioridad y hace visible cada seguimiento pendiente.</p></div>
          <div><h3 className="font-semibold">Para el vendedor</h3><p className="mt-2 text-muted">Sabe a quién escribir hoy y parte de un borrador que puede ajustar.</p></div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-16 bg-soft">
        <div className="wrap py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="kicker">Demostración del producto</p><h2 className="h2">El panel de {cfg.company}</h2><p className="mt-2 text-muted">Empresa ficticia. Recuperá una oportunidad en menos de dos minutos.</p></div><a href="#/demo" className="btn-primary">Abrir demostración</a></div>
          <div className="mt-8"><Kpis /></div>
        </div>
      </section>

      <section id="roi" className={section}><p className="kicker">Calculadora de retorno</p><h2 className="h2 mb-8">Probalo con tus propios números</h2><Roi /></section>

      <section id="implementacion" className="scroll-mt-16 border-y border-line bg-soft">
        <div className="wrap py-16 sm:py-24">
          <p className="kicker">Proceso de implementación</p><h2 className="h2">Cuatro etapas, con alcance escrito</h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white">
            {[["Semana 1", "Diagnóstico", "Relevamos cómo entran las consultas y cómo se hace el seguimiento."], ["Semana 2", "Carga y configuración", "Productos, estados, criterios de prioridad y mensajes."], ["Semana 3", "Prueba con tu equipo", "Uso sobre un grupo acotado de oportunidades."], ["Desde la semana 4", "Operación y medición", "Revisión periódica contra una línea de base acordada."]].map(([w, t, d]) => (
              <div key={t} className="grid gap-1 border-b border-line p-5 last:border-0 sm:grid-cols-[150px_220px_1fr]"><div className="text-sm text-muted">{w}</div><div className="font-semibold">{t}</div><div className="text-sm text-muted">{d}</div></div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">Plazos orientativos; los definitivos se fijan en la propuesta.</p>
        </div>
      </section>

      <section id="faq" className={section}>
        <p className="kicker">Preguntas frecuentes</p><h2 className="h2 mb-6">Antes de la reunión</h2>
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {faq.map(([q, a]) => <details key={q} className="py-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-muted">{a}</p></details>)}
        </div>
      </section>

      <section id="contacto" className="scroll-mt-16 bg-brand text-white">
        <div className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Veamos cuántas oportunidades tenés abiertas</h2><p className="mt-4 text-white/75">Una reunión de 20 minutos para revisar tu proceso actual. Sin datos de clientes y sin compromiso.</p>{cfg.contact.seller && <p className="mt-4 text-white/75">Te atiende {cfg.contact.seller}.</p>}</div>
          <Contact />
        </div>
      </section>

      <footer className="wrap flex flex-wrap items-center justify-between gap-3 py-8 text-xs text-muted">
        <span>RECOVER · Proyecto en etapa de validación comercial. Datos y empresas de la demo son ficticios.</span>
        <span className="flex gap-4"><a href="#/presentacion">Modo presentación</a><a href="#/config">Configuración</a></span>
      </footer>
    </div>
  );
}
