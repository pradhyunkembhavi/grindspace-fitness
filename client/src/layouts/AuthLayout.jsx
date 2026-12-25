import { Link } from 'react-router-dom';
import authBgImage from '../assets/images/auth-1.png';

/**
 * Split-screen layout matching the Stitch Registration & Login designs (04 & 05).
 */
export default function AuthLayout({
  eyebrow,
  panelTitle,
  panelDescription,
  children,
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      {/* Left Photography Panel (Desktop) */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-surface-container-low border-r border-outline-variant overflow-hidden flex-col justify-between p-12">
        <img
          src={authBgImage}
          alt="Grindspace Fitness dark industrial gym"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-surface/60" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="w-9 h-9 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-lg">
              G
            </span>
            <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface">
              Grindspace <span className="text-primary">Fitness</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            {eyebrow}
          </span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold uppercase text-on-surface text-balance">
            {panelTitle}
          </h2>
          <p className="font-body text-sm text-on-surface-variant">
            {panelDescription}
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="flex items-center justify-between lg:hidden">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="w-8 h-8 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-base">
                G
              </span>
              <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface">
                Grindspace <span className="text-primary">Fitness</span>
              </span>
            </Link>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
