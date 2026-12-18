import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="bg-warm-white py-24 px-5 text-center">
      <div className="max-w-md mx-auto flex flex-col items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">404</span>
        <h1 className="font-headline text-3xl font-bold text-on-surface">Page Not Found</h1>
        <p className="text-sm text-on-surface-variant">
          The page you requested could not be found on lumerisit.com.au.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
