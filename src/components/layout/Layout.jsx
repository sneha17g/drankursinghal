import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const hideFloatingBtn = pathname === '/book-appointment';

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      {!hideFloatingBtn && (
        <Link
          to="/book-appointment"
          aria-label="Book Appointment"
          className="btn-sheen fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(7,31,61,0.55)] hover:bg-teal-700 sm:hidden"
        >
          <Calendar className="h-4 w-4 text-teal-300" />
          <span>Book Visit</span>
        </Link>
      )}
    </div>
  );
}
