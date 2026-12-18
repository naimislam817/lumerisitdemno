import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="bg-ivory py-24 px-5 text-center">
      <div className="max-w-md mx-auto flex flex-col items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-widest text-clay-ink">404</span>
        <h1 className="font-display text-4xl text-charcoal">Page Not Found</h1>
        <p className="text-sm text-on-surface-variant">
          The page you requested could not be found on lumerisit.com.au.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep"
        >
          <ArrowLeft className="w-4 h-4 text-lime" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
