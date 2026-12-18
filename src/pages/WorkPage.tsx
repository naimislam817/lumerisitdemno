import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';

const CATEGORIES = [
  'All',
  'Boutique & Retail',
  'Pharmacy & Healthcare',
  'E-Commerce',
  'ERP & Software',
  'Networks & Cloud',
  'Automation',
] as const;

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const activeId = searchParams.get('project');
  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeId) ?? null,
    [activeId],
  );

  const filtered = useMemo(
    () => (category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category],
  );

  const openProject = (p: ProjectItem) => setSearchParams({ project: p.id });
  const closeProject = () => setSearchParams({});

  return (
    <>
      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
            Demonstration Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-charcoal max-w-3xl">
            Architectural showcases across web, ERP, and networks.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Each showcase below is explicitly labelled as a <strong className="text-charcoal">Demonstration Project</strong> illustrating our architecture, interface craft, and integration design—distinct from verified client engagements.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  category === c
                    ? 'bg-forest text-white border-forest'
                    : 'bg-surface text-on-surface-variant border-outline hover:border-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-forest transition-colors"
            >
              <div>
                <div className="border-b border-outline aspect-[16/10] bg-ivory overflow-hidden">
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover editorial-image-drift"
                      loading="lazy"
                    />
                  ) : (
                    <EditorialArt variant={proj.art} className="editorial-image-drift" />
                  )}
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {proj.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                      {proj.status}
                    </span>
                  </div>
                  <h2 className="font-title text-lg font-bold text-charcoal">{proj.title}</h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    <strong className="text-charcoal font-semibold">Challenge:</strong> {proj.challenge}
                  </p>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    <strong className="text-charcoal font-semibold">Solution:</strong> {proj.solution}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openProject(proj)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline cursor-pointer"
                >
                  <span>Inspect Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeProject}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div
            className="w-full max-w-xl bg-surface border border-outline rounded-md shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/7] border-b border-outline bg-ivory">
              {activeProject.image ? (
                <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
              ) : (
                <EditorialArt variant={activeProject.art} />
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                    {activeProject.category} · {activeProject.status}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-charcoal mt-2">
                    {activeProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeProject}
                  aria-label="Close modal"
                  className="p-1.5 rounded-sm border border-outline text-on-surface-variant hover:text-charcoal cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 text-sm text-on-surface-variant bg-ivory p-4 rounded-sm border border-outline">
                <p>
                  <strong className="text-charcoal">Challenge:</strong> {activeProject.challenge}
                </p>
                <p>
                  <strong className="text-charcoal">Proposed Solution:</strong> {activeProject.solution}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2">
                  Key Architectural Features
                </h3>
                <ul className="flex flex-col gap-2">
                  {activeProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-charcoal">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-sm bg-mist border border-outline font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent(activeProject.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep"
                >
                  <span>Discuss Similar Build</span>
                  <ArrowRight className="w-4 h-4 text-lime" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
