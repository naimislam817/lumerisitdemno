import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';
import { ParallaxImage } from '../components/ParallaxImage';

const CATEGORIES = [
  'All',
  'E-Commerce',
  'Web Platform',
  'Boutique & Retail',
  'Pharmacy & Healthcare',
  'Networks & Cloud',
  'Automation',
] as const;

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [modalView, setModalView] = useState<'brief' | 'diagram'>('brief');

  const activeId = searchParams.get('project');
  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeId) ?? null,
    [activeId],
  );

  const filtered = useMemo(
    () => (category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category],
  );

  const openProject = (p: ProjectItem) => {
    setModalView('brief');
    setSearchParams({ project: p.id });
  };
  const closeProject = () => setSearchParams({});

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchParams({});
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, setSearchParams]);

  return (
    <>
      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Selected Work &amp; Showcases
          </span>
          <h1 className="font-display text-[38px] sm:text-6xl leading-[1.06] text-charcoal max-w-4xl">
            Live websites alongside architectural demonstrations.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            We clearly separate <strong className="text-charcoal">Live Completed Projects</strong> from conceptual <strong className="text-charcoal">Demonstration Projects</strong>—with zero invented metrics or client testimonials.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  category === c
                    ? 'bg-forest text-white border-forest'
                    : 'bg-ivory text-on-surface-variant border-outline hover:border-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 divide-y divide-outline border-y border-outline">
          {filtered.map((proj, idx) => (
            <article
              key={proj.id}
              className="group py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`border border-outline aspect-[16/10] bg-ivory overflow-hidden ${
                  idx % 2 === 0 ? 'lg:col-span-6' : 'lg:col-span-6 lg:order-2'
                }`}
              >
                {proj.image ? (
                  <ParallaxImage src={proj.image} alt={proj.title} intensity={12} />
                ) : (
                  <EditorialArt variant={proj.art} className="editorial-photo" />
                )}
              </div>

              <div
                className={`flex flex-col gap-4 ${
                  idx % 2 === 0 ? 'lg:col-span-6' : 'lg:col-span-6 lg:order-1'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {proj.industry}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                      proj.status === 'Live Completed Project'
                        ? 'bg-forest text-ivory'
                        : 'bg-lime text-charcoal'
                    }`}
                  >
                    {proj.status}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
                  {proj.title}
                </h2>
                <div className="border-t border-outline pt-4 flex flex-col gap-2.5 text-sm text-on-surface-variant">
                  <p>
                    <strong className="text-charcoal font-semibold">Business problem:</strong> {proj.challenge}
                  </p>
                  <p>
                    <strong className="text-charcoal font-semibold">Solution delivered:</strong> {proj.solution}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-ivory border border-outline font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => openProject(proj)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:text-clay hover:border-clay cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-forest"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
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
            className="modal-enter w-full max-w-xl max-h-[90vh] overflow-y-auto bg-surface border border-outline shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/7] border-b border-outline bg-ivory">
              {modalView === 'brief' && activeProject.image ? (
                <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
              ) : (
                <EditorialArt variant={activeProject.art} />
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                      activeProject.status === 'Live Completed Project'
                        ? 'bg-forest text-ivory'
                        : 'bg-lime text-charcoal'
                    }`}
                  >
                    {activeProject.industry} · {activeProject.status}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-charcoal mt-2">
                    {activeProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeProject}
                  aria-label="Close modal"
                  className="p-1.5 border border-outline text-on-surface-variant hover:text-charcoal cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="inline-flex border border-outline bg-ivory p-0.5 w-fit">
                {(['brief', 'diagram'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setModalView(tab)}
                    className={`px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      modalView === tab ? 'bg-forest text-white' : 'text-on-surface-variant hover:text-charcoal'
                    }`}
                  >
                    {tab === 'brief' ? 'Problem & Solution' : 'Main Features'}
                  </button>
                ))}
              </div>

              {modalView === 'brief' ? (
                <div key="brief" className="panel-fade grid grid-cols-1 gap-3 text-sm text-on-surface-variant bg-ivory p-4 border border-outline">
                  <p>
                    <strong className="text-charcoal">Business Problem:</strong> {activeProject.challenge}
                  </p>
                  <p>
                    <strong className="text-charcoal">Solution Delivered:</strong> {activeProject.solution}
                  </p>
                </div>
              ) : (
                <div key="diagram" className="panel-fade">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2">
                    Main Features
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {activeProject.features.map((f) => (
                      <li key={f} className="text-sm text-charcoal border-l-2 border-clay pl-3">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-mist border border-outline font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-forest text-forest text-sm font-semibold hover:bg-mist"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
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
        </div>
      )}
    </>
  );
}
