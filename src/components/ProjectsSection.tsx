import { useState } from 'react';
import { PROJECTS } from '../data/siteContent';
import { filterProjects, type ProjectCategory, type ProjectItem } from '../utils/validation';
import { ResponsiveImage } from './ResponsiveImage';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Arquitectura', 'Identidad', 'Editorial'];

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  return (
    <section id="proyectos" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-medium text-slate-500">Archivo reciente</p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-slate-900 text-balance">
              Obras seleccionadas, precios y recorrido interior 3D.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por disciplina"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-slate-500 tabular-nums" aria-live="polite">
          Mostrando {visibleProjects.length}{' '}
          {visibleProjects.length === 1 ? 'proyecto' : 'proyectos'}
          {selectedCategory !== 'Todos' ? ` en ${selectedCategory}` : ''}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              <div className="overflow-hidden border-b border-slate-200 bg-slate-100">
                <ResponsiveImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                  </div>

                  <h3 className="font-display text-xl font-medium text-slate-900">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">{project.summary}</p>
                </div>

                <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-xs text-slate-600 tabular-nums">{project.outcome}</p>
                    <p className="text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap shrink-0">
                      {project.priceEstimate}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Ver interior 3D y precio · ${project.title}`}
                    onClick={() => onInspectProject(project)}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-900 whitespace-nowrap transition-colors duration-150 hover:border-blue-800 hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    Ver interior 3D y precio
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
