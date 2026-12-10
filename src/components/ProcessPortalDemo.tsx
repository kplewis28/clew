"use client";

import { useState } from "react";

// Demo de un portal de seguimiento de procesos para una firma de abogados.
// Todos los datos son inventados: sirve para mostrar cómo se vería, no consulta nada real.

type Step = { date: string; official: string; plain: string };
type Case = {
  id: string;
  client: string;
  kind: string;
  court: string;
  lawyer: string;
  status: "movimiento" | "quieto" | "audiencia";
  next?: string;
  steps: Step[];
};

const cases: Case[] = [
  {
    id: "08001-31-05-003-2025-00412-00",
    client: "María C.",
    kind: "Laboral · despido sin justa causa",
    court: "Juzgado 3 Laboral del Circuito de Barranquilla",
    lawyer: "Dra. Andrea Ruiz",
    status: "audiencia",
    next: "Audiencia de conciliación: martes 20 de enero, 9:00 a. m. (virtual)",
    steps: [
      { date: "9 dic", official: "Auto fija fecha audiencia art. 77 CPTSS", plain: "El juez ya puso fecha para la primera audiencia. Te avisamos dos días antes con el enlace." },
      { date: "18 nov", official: "Contestación de la demanda", plain: "La empresa respondió la demanda. Es normal: ahora la revisamos y preparamos la audiencia." },
      { date: "2 oct", official: "Auto admite demanda", plain: "El juzgado aceptó la demanda. El proceso arrancó oficialmente." },
    ],
  },
  {
    id: "08001-40-03-011-2024-00987-00",
    client: "Transportes del Caribe SAS",
    kind: "Civil · cobro de factura",
    court: "Juzgado 11 Civil Municipal de Barranquilla",
    lawyer: "Dr. Camilo Ortega",
    status: "movimiento",
    steps: [
      { date: "10 dic", official: "Auto decreta embargo y secuestro", plain: "El juez aprobó el embargo que pedimos. Es una buena noticia para recuperar el dinero." },
      { date: "15 oct", official: "Mandamiento de pago", plain: "El juzgado le ordenó al deudor pagar. Ahora se le notifica." },
    ],
  },
  {
    id: "08001-31-10-002-2025-00133-00",
    client: "Luis P.",
    kind: "Familia · sucesión",
    court: "Juzgado 2 de Familia de Barranquilla",
    lawyer: "Dra. Andrea Ruiz",
    status: "quieto",
    steps: [
      { date: "1 sep", official: "Al despacho", plain: "El expediente está en manos del juez para decidir. No depende de nosotros, pero lo vigilamos todos los días." },
    ],
  },
];

const badge: Record<Case["status"], string> = {
  movimiento: "bg-lime text-ink",
  audiencia: "bg-ink text-lime",
  quieto: "bg-white text-ink/70 border border-ink/15",
};
const badgeText: Record<Case["status"], string> = {
  movimiento: "Se movió hoy",
  audiencia: "Audiencia programada",
  quieto: "Quieto hace 100 días",
};

export function ProcessPortalDemo() {
  const [view, setView] = useState<"cliente" | "firma">("cliente");
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Case | null>(null);
  const [tried, setTried] = useState(false);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const q = query.replace(/\D/g, "");
    setTried(true);
    setFound(cases.find((c) => c.id.replace(/\D/g, "").includes(q) && q.length >= 4) ?? null);
  }

  return (
    <div className="rounded-3xl bg-paper p-5 shadow-sm ring-1 ring-ink/10 md:p-8">
      <div className="mb-6 inline-flex rounded-full bg-sand p-1 text-sm font-medium">
        {(["cliente", "firma"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`min-h-11 rounded-full px-5 transition-colors ${view === v ? "bg-ink text-lime" : "text-ink/70 hover:text-ink"}`}
          >
            {v === "cliente" ? "Lo que ve el cliente" : "Lo que ve la firma"}
          </button>
        ))}
      </div>

      {view === "cliente" ? (
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-slate uppercase">Ruiz &amp; Ortega Abogados · ejemplo</p>
          <h2 className="mt-2 text-2xl font-medium md:text-3xl">Consulte su proceso</h2>
          <form onSubmit={search} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Número de radicado (prueba con 00412)"
              className="min-h-12 flex-1 rounded-2xl border border-ink/15 bg-white px-4 text-base outline-none focus:border-ink"
            />
            <button className="min-h-12 rounded-2xl bg-ink px-6 font-medium text-lime">Consultar</button>
          </form>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {cases.map((c) => (
              <button key={c.id} onClick={() => { setQuery(c.id.slice(-8, -3)); setFound(c); setTried(true); }} className="rounded-full bg-sand px-3 py-1 text-ink/70 hover:text-ink">
                {c.kind.split(" · ")[0]} …{c.id.slice(-8, -3)}
              </button>
            ))}
          </div>

          {tried && !found && <p className="mt-6 text-ink/70">No encontramos ese radicado. Revisa el número o escríbele a tu abogado.</p>}

          {found && (
            <div className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-ink/10 md:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[found.status]}`}>{badgeText[found.status]}</span>
                <span className="text-sm text-ink/60">{found.court}</span>
              </div>
              <h3 className="mt-3 text-xl font-medium">{found.kind}</h3>
              <p className="text-sm text-ink/60">Tu abogada o abogado: {found.lawyer}</p>
              {found.next && <p className="mt-4 rounded-xl bg-lime/40 px-4 py-3 font-medium">{found.next}</p>}
              <ol className="mt-6 space-y-5 border-l-2 border-ink/10 pl-5">
                {found.steps.map((s) => (
                  <li key={s.date + s.official}>
                    <p className="text-sm text-ink/50">{s.date} · {s.official}</p>
                    <p className="mt-1 text-base leading-relaxed">{s.plain}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : (
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-slate uppercase">Resumen de hoy · 10 dic</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[["148", "procesos vigilados"], ["2", "se movieron hoy"], ["1", "quieto más de 60 días"]].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white p-4 ring-1 ring-ink/10">
                <p className="text-3xl font-medium">{n}</p>
                <p className="text-sm text-ink/60">{l}</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {cases.map((c) => (
              <li key={c.id} className="flex flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-ink/10 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-medium">{c.client} · {c.kind}</p>
                  <p className="text-sm text-ink/60">{c.steps[0].date}: {c.steps[0].official}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[c.status]}`}>{badgeText[c.status]}</span>
                  {c.status !== "quieto" && <span className="rounded-full border border-ink/15 px-3 py-1 text-xs">Aviso al cliente listo para aprobar</span>}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink/60">Cada mañana el sistema revisa la Rama Judicial, explica cada actuación en palabras sencillas y deja listo el aviso para el cliente. La firma solo aprueba.</p>
        </div>
      )}
    </div>
  );
}
