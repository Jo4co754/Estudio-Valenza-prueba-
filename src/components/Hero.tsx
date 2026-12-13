import { STUDIO_METRICS } from '../data/siteContent';
import { ResponsiveImage } from './ResponsiveImage';

export function Hero() {
  return (
    <section id="inicio" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <p className="text-sm font-medium text-slate-500">
                Montevideo, Uruguay · Arquitectura, identidad y edición estática
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-slate-900 text-balance">
                Arquitectura y páginas claras pensadas para durar.
              </h1>

              <p className="max-w-[54ch] text-base leading-relaxed text-slate-600">
                Diseñamos espacios culturales, publicaciones impresas y sitios web estáticos sin
                complejidad innecesaria. Contenido preciso, tipografía cuidada y carga inmediata.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#proyectos"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-blue-800 px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                Ver obras seleccionadas
              </a>
              <a
                href="#servicios"
                className="inline-flex min-h-11 items-center text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:decoration-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
              >
                Explorar disciplinas
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <ResponsiveImage
                src="/src/assets/images/hero_architecture_pavilion_1797066262026.jpg"
                alt="Pabellón contemporáneo de hormigón y vidrio junto a lámina de agua al atardecer"
                loading="eager"
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <dt className="text-xs font-medium text-slate-500">{metric.label}</dt>
              <dd className="font-display text-2xl font-medium tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
