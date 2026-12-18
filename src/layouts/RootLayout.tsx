import { Suspense, useEffect, useState } from 'react';
import { Outlet, ScrollRestoration, useNavigation } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CommandPalette } from '../components/CommandPalette';

export default function RootLayout() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const navigation = useNavigation();
  const isNavigating = navigation.state === 'loading';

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
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {isNavigating && (
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-50 h-0.5 bg-signature-gold animate-pulse"
        />
      )}

      <Header onOpenCommand={() => setCmdOpen(true)} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-24 text-sm text-on-surface-variant">
              Loading view…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <ScrollRestoration />
    </div>
  );
}
