import { lazy, Suspense, useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../utils/validation';

const ProjectInterior3D = lazy(() => import('./ProjectInterior3D'));

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestEstimate: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onRequestEstimate,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl lg:grid lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del proyecto"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="h-[340px] border-b border-slate-200 bg-[#e8edf3] lg:col-span-7 lg:h-[560px] lg:border-r lg:border-b-0">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center text-sm font-medium text-slate-600">
                Cargando modelo 3D del interior…
              </div>
            }
          >
            <ProjectInterior3D project={project} />
          </Suspense>
        </div>

        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-5 pr-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-slate-700">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
            </div>

            <div>
              <h3
                id="modal-project-title"
                className="font-display text-2xl font-medium text-slate-900"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">Presupuesto orientativo</p>
                  <p className="font-display text-2xl font-medium text-slate-900 whitespace-nowrap tabular-nums">
                    {project.priceEstimate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500">Plazo habitual</p>
                  <p className="text-sm font-semibold text-slate-800 whitespace-nowrap tabular-nums">
                    {project.timeline}
                  </p>
                </div>
              </div>

              <dl className="mt-3 space-y-2 text-xs">
                {project.pricingBreakdown.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-600">{item.label}</dt>
                    <dd className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {item.amount}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-800">Detalles del interior 3D</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                {project.interiorHighlights.map((detail) => (
                  <li key={detail}>— {detail}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => onRequestEstimate(project)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-blue-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              Solicitar este presupuesto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
