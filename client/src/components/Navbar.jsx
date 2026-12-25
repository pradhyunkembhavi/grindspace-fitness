import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import useAuth from '../hooks/useAuth';

/**
 * Sticky top navigation bar matching the Grindspace Stitch design.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, hash]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const dashboardPath = isAdmin ? '/admin' : '/dashboard';

  const navLinkClass = ({ isActive }) =>
    `font-display text-sm font-bold uppercase tracking-wider transition-colors duration-150 ${
      isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[10px]"
        >
          <span className="w-9 h-9 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-lg">
            G
          </span>
          <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface">
            Grindspace <span className="text-primary">Fitness</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <Link
            to="/about#facilities"
            className="font-display text-sm font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors duration-150"
          >
            Facilities
          </Link>
          <NavLink to="/memberships" className={navLinkClass}>
            Memberships
          </NavLink>
          <a
            href="#contact"
            className="font-display text-sm font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors duration-150"
          >
            Contact
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors duration-150"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-error hover:text-on-error-container transition-colors duration-150"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:bg-surface-container transition-colors duration-150"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors duration-150"
              >
                Join Now
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-surface-container border border-outline-variant text-on-surface hover:border-primary transition-colors"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-low border-b border-outline-variant px-4 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `font-display text-sm font-bold uppercase tracking-wider py-1 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `font-display text-sm font-bold uppercase tracking-wider py-1 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`
              }
            >
              About
            </NavLink>
            <Link
              to="/about#facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-sm font-bold uppercase tracking-wider text-on-surface-variant py-1"
            >
              Facilities
            </Link>
            <NavLink
              to="/memberships"
              className={({ isActive }) =>
                `font-display text-sm font-bold uppercase tracking-wider py-1 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`
              }
            >
              Memberships
            </NavLink>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-sm font-bold uppercase tracking-wider text-on-surface-variant py-1"
            >
              Contact
            </a>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to={dashboardPath}
                    className="w-full text-center py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-center py-3 rounded-[10px] border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="w-full text-center py-3 rounded-[10px] border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="w-full text-center py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider"
                  >
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
