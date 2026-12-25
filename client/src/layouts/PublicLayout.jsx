import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Shared layout for public marketing pages (Homepage, About & Facilities, Memberships, Legal).
 */
export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[10px] focus:bg-primary focus:text-on-primary focus:font-display focus:text-xs focus:font-bold focus:uppercase"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
