import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { AuroraBackdrop, StarMark } from '../components/MotionPrimitives';

export default function NotFoundPage() {
  return (
    <section className="relative bg-forest-deep text-ivory py-32 px-5 text-center overflow-hidden">
      <AuroraBackdrop intensity="medium" />
      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-5">
        <StarMark className="w-12 h-12" />
        <span className="font-mono text-xs uppercase tracking-widest text-[#f6d57a]">404</span>
        <h1 className="font-display text-4xl font-semibold text-[#fff8eb]">Page Not Found</h1>
        <p className="text-sm text-[#a3c0e8]">
          The page you requested could not be found on lumerisit.com.au.
        </p>
        <Link
          to="/"
          className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
