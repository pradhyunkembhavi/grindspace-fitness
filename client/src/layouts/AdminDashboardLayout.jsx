import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Users,
  CreditCard,
  Wallet,
  SlidersHorizontal,
  History,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { getInitials } from '../utils/formatters';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: BarChart3, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/memberships', label: 'Memberships', icon: CreditCard },
  { to: '/admin/payments', label: 'Payments', icon: Wallet },
  { to: '/admin/plans', label: 'Plans', icon: SlidersHorizontal },
  { to: '/admin/activity-logs', label: 'Activity Logs', icon: History },
];

export default function AdminDashboardLayout({ pageTitle, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const sidebarLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-[10px] font-display text-sm font-bold uppercase tracking-wider transition-colors duration-150 ${
      isActive
        ? 'bg-primary text-on-primary'
        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
    }`;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <aside className="hidden lg:flex lg:w-[260px] lg:shrink-0 bg-surface-container-low border-r border-outline-variant flex-col justify-between min-h-screen">
        <div className="p-6 flex flex-col gap-8">
          <div className="flex items-center justify-between gap-2">
            <Link to="/admin" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-base">
                G
              </span>
              <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface">
                Grindspace
              </span>
            </Link>
            <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant font-mono text-xs uppercase text-primary">
              Admin
            </span>
          </div>

          <nav aria-label="Admin Sidebar" className="flex flex-col gap-1">
            {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={sidebarLinkClass}>
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-outline-variant">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-[10px] text-on-surface-variant hover:text-error hover:bg-error-container/40 font-display text-sm font-bold uppercase tracking-wider transition-colors duration-150"
          >
            <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-surface-container-low border-b border-outline-variant px-4 md:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close admin menu' : 'Open admin menu'}
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-surface-container border border-outline-variant text-on-surface hover:border-primary transition-colors"
            >
              {drawerOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
            <h1 className="font-display text-lg md:text-xl font-bold uppercase text-on-surface">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-on-surface-variant hidden sm:inline">
              {user?.email || 'Administrator'}
            </span>
            <span
              title={user?.fullName || 'Administrator'}
              className="w-8 h-8 rounded-full bg-surface-container border border-primary text-primary flex items-center justify-center font-mono text-xs font-semibold"
            >
              {getInitials(user?.fullName || 'Admin')}
            </span>
          </div>
        </header>

        {drawerOpen && (
          <div className="lg:hidden bg-surface-container-low border-b border-outline-variant p-4">
            <nav aria-label="Mobile Admin Navigation" className="flex flex-col gap-1">
              {ADMIN_NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-[10px] font-display text-sm font-bold uppercase ${
                      isActive ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="text-left px-4 py-2.5 rounded-[10px] text-on-error-container font-display text-sm font-bold uppercase mt-1 border-t border-outline-variant pt-3"
              >
                Logout
              </button>
            </nav>
          </div>
        )}

        <main className="flex-1 p-4 md:p-8 max-w-[1360px] w-full flex flex-col gap-8">
          {children}
        </main>
      </div>
    </div>
  );
}
