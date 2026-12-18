import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/agency';

const CATEGORIES = ['All', 'Boutique & Pharmacy', 'E-Commerce', 'ERP & Software', 'Networks & Cloud', 'Automation'] as const;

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
      <section className="bg-warm-white border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
            Capability Showcases
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-on-surface max-w-3xl">
            Selected Work &amp; System Architectures.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl">
            Clearly labelled demonstration projects illustrating our craft across boutique retail, pharmacy systems, ERP software, networks, and automation.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  category === c
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface text-on-surface-variant border-outline hover:border-primary'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors"
            >
              <div>
                <div className="border-b border-outline aspect-video bg-warm-white overflow-hidden">
                  {proj.image ? (
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full lr-panel flex flex-col items-center justify-center p-6 text-center">
                      <span className="text-[11px] uppercase tracking-widest text-on-surface-variant font-semibold">
                        {proj.category}
                      </span>
                      <p className="font-title text-base font-semibold text-on-surface mt-1">{proj.metrics[0]}</p>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-on-surface-variant">
                      {proj.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-gold-tint text-on-gold-tint text-[11px] font-semibold">
                      {proj.badge}
                    </span>
                  </div>
                  <h2 className="font-title text-lg font-semibold text-on-surface">{proj.title}</h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{proj.summary}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openProject(proj)}
                  className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline cursor-pointer"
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
            className="w-full max-w-xl bg-surface border border-outline rounded-md shadow-2xl p-6 sm:p-8 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-gold-tint text-on-gold-tint text-[11px] font-semibold">
                  {activeProject.category} · {activeProject.badge}
                </span>
                <h2 className="font-headline text-2xl font-bold text-on-surface mt-2">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close modal"
                className="p-1.5 rounded-sm border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">{activeProject.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activeProject.metrics.map((m) => (
                <div key={m} className="bg-warm-white border border-outline rounded-sm p-3 text-xs font-semibold text-on-surface">
                  {m}
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant mb-2">
                Architecture Highlights
              </h3>
              <ul className="flex flex-col gap-2">
                {activeProject.architecture.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-sm text-on-surface">
                    <CheckCircle2 className="w-4 h-4 text-signature-gold shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded bg-warm-white border border-outline text-[11px] text-on-surface-variant">
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent(activeProject.title)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary text-sm font-semibold hover:bg-dark-section"
              >
                <span>Build Similar</span>
                <ArrowRight className="w-4 h-4 text-signature-gold" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
