import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

/**
 * Top-level React error boundary preventing blank-screen crashes.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-container border border-outline-variant rounded-2xl p-8 flex flex-col items-center text-center gap-5">
            <span className="w-14 h-14 rounded-2xl bg-error-container/40 border border-error/40 text-on-error-container flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                APPLICATION ERROR
              </span>
              <h1 className="font-display text-2xl font-bold uppercase text-on-surface">
                Something Went Wrong
              </h1>
              <p className="font-body text-sm text-on-surface-variant">
                An unexpected interface error occurred. Reload the page or return to the homepage.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
