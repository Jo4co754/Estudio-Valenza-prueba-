import { SERVICES } from '../data/siteContent';
import { ResponsiveImage } from './ResponsiveImage';

export function ServicesSection() {
  return (
    <section id="servicios" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-500">Disciplinas del estudio</p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-slate-900 text-balance">
                Cuatro oficios bajo un mismo criterio editorial.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Trabajamos con instituciones, estudios de arquitectura y editoriales que prefieren
                soluciones permanentes frente a plataformas efímeras.
              </p>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <ResponsiveImage
                src="/src/assets/images/studio_workspace_editorial_1797066261085.jpg"
                alt="Mesa de trabajo del estudio con planos arquitectónicos, maquetas y libros encuadernados"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
              {SERVICES.map((service) => (
                <li key={service.number} className="p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-display text-xl font-medium text-blue-800 tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                      <p className="pt-1 text-xs font-medium text-slate-500">
                        Entregable habitual: {service.deliverable}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
