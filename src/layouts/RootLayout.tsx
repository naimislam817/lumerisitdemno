import { Suspense, useEffect, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigation, useSearchParams } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CommandPalette } from '../components/CommandPalette';
import { ThemeCustomizer } from '../components/ThemeCustomizer';
import { ScrollProgressBar } from '../components/MotionPrimitives';
import { applyPaletteToDocument, loadSavedPalette } from '../data/themePresets';

export default function RootLayout() {
  const [searchParams] = useSearchParams();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(() => searchParams.get('studio') === '1');
  const navigation = useNavigation();
  const location = useLocation();
  const isNavigating = navigation.state === 'loading';

  useEffect(() => {
    applyPaletteToDocument(loadSavedPalette());
  }, []);

  useEffect(() => {
    if (searchParams.get('studio') === '1') setStudioOpen(true);
  }, [searchParams]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <ScrollProgressBar />

      {isNavigating && (
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-50 h-0.5 bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#8fb2e6] animate-pulse"
        />
      )}

      <Header onOpenCommand={() => setCmdOpen(true)} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-24 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
              Loading experience…
            </div>
          }
        >
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>

      <Footer onOpenStudio={() => setStudioOpen(true)} />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <ThemeCustomizer open={studioOpen} onClose={() => setStudioOpen(false)} />
      <ScrollRestoration />
    </div>
  );
}
