import { FAQ_ITEMS, TESTIMONIAL } from '../data/siteContent';

export function ApproachSection() {
  return (
    <section id="enfoque" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-sm font-medium text-slate-500">Por qué una web estática</p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-slate-900 text-balance">
              Menos capas técnicas, mayor legibilidad y cero obsolescencia.
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              No todo proyecto necesita una aplicación compleja con bases de datos, sesiones o
              paneles internos. Cuando el propósito es presentar una obra, explicar un servicio o
              mantener un catálogo abierto, una página web estática ofrece velocidad instantánea,
              seguridad estructural y costes mínimos de alojamiento.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Cada documento se maqueta con HTML semántico, datos estructurados y carga diferida de
              modelos 3D para mantener un rendimiento óptimo en escritorio y teléfono móvil.
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-8">
              <blockquote className="font-display text-xl leading-relaxed text-slate-900">
                “{TESTIMONIAL.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-slate-200 pt-5">
                <p className="text-sm font-semibold text-slate-900">{TESTIMONIAL.author}</p>
                <p className="text-xs text-slate-500">
                  {TESTIMONIAL.role} · {TESTIMONIAL.organization}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-200 pt-10">
          <h3 className="font-display text-xl font-medium text-slate-900">
            Preguntas frecuentes sobre alcance, ubicación y precios
          </h3>
          <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group px-6 py-4">
                <summary className="cursor-pointer list-none font-medium text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
