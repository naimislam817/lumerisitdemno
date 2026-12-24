import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/agency';
import { EditorialArt } from './EditorialArt';
import { AuroraBackdrop, SpotlightCard, StarMark } from './MotionPrimitives';

export function FeaturedWorkSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (idx: number) => {
    const clamped = (idx + PROJECTS.length) % PROJECTS.length;
    setActiveIdx(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + 40;
    let closest = 0;
    let minDiff = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const diff = Math.abs(el.offsetLeft - track.offsetLeft - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    });
    if (closest !== activeIdx) setActiveIdx(closest);
  };

  return (
    <section
      id="featured-work"
      className="relative bg-forest-deep text-ivory py-16 sm:py-22 lg:py-28 border-b border-white/10 overflow-hidden scroll-mt-20"
    >
      <AuroraBackdrop intensity="subtle" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f6d57a]">
              <StarMark className="w-3.5 h-3.5" />
              <span>Selected Architecture Showcase</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#fff8eb] leading-[1.06] tracking-tight">
              Blueprints built to{' '}
              <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
                scale cleanly.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#8fb2e6] mr-2">
              0{activeIdx + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIdx - 1)}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/[0.05] text-[#e3ecf9] hover:border-[#f5c451]/60 hover:text-[#f6d57a] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIdx + 1)}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#f5c451]/45 bg-[#f5c451]/15 text-[#f6d57a] hover:bg-[#f5c451] hover:text-[#070d19] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full border border-[#8fb2e6]/35 bg-white/[0.04] text-xs font-semibold text-[#fff8eb] hover:border-[#f5c451]/55 hover:text-[#f6d57a] transition-colors"
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Interactive Sliding Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="scroll-bar-hidden flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 lg:mx-0 lg:px-0"
        >
          {PROJECTS.map((proj, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={proj.id}
                onClick={() => setActiveIdx(idx)}
                className="snap-start shrink-0 w-[86vw] sm:w-[74vw] md:w-[58vw] lg:w-[520px] xl:w-[560px]"
              >
                <SpotlightCard
                  dark
                  className={`group h-full rounded-[22px] glass-dark transition-all duration-500 flex flex-col justify-between ${
                    isActive
                      ? 'border-[#f5c451]/50 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]'
                      : 'border-white/10 hover:border-[#8fb2e6]/40'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0b1324]">
                      {proj.image ? (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          loading="lazy"
                          className="w-full h-full object-cover editorial-photo"
                        />
                      ) : (
                        <EditorialArt variant={proj.art} />
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#070d19]/90 via-transparent to-transparent"
                      />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#070d19]/80 backdrop-blur-md border border-[#f5c451]/35 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f6d57a]">
                          <Sparkles className="w-3 h-3" />
                          {proj.status}
                        </span>
                        <span className="font-mono text-[11px] text-[#bdd3f4] bg-[#070d19]/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-[#a3c0e8]">
                          {proj.industry}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#fff8eb] group-hover:text-[#f6d57a] transition-colors leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-[#a3c0e8] leading-relaxed">
                        {proj.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-[#8fb2e6]/25 font-mono text-[10px] text-[#cde0fa]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/work?project=${proj.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f6d57a] hover:text-[#fff4da] transition-colors"
                    >
                      <span>Inspect Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Dot + Progress bar track */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#8fb2e6] transition-all duration-500 ease-out"
              style={{ width: `${((activeIdx + 1) / PROJECTS.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Go to ${p.title}`}
                onClick={() => scrollToSlide(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === activeIdx
                    ? 'w-7 bg-[#f5c451] shadow-[0_0_10px_rgba(245,196,81,0.6)]'
                    : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
