import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import usePageMeta from '../../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested page could not be found on Grindspace Fitness.');

  return (
    <PublicLayout>
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-[720px] mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-6">
          <span className="w-16 h-16 rounded-2xl bg-surface-container border border-outline-variant text-primary flex items-center justify-center">
            <Compass className="w-8 h-8" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            ERROR 404
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-on-surface">
            PAGE NOT FOUND.
          </h1>
          <p className="font-body text-base text-on-surface-variant max-w-md">
            The route you entered does not exist or has been moved. Return to the main floor or explore our membership plans.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/memberships"
              className="inline-flex items-center justify-center px-6 py-3 rounded-[10px] border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
            >
              View Memberships
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
