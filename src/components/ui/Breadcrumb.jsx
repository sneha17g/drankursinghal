import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [], theme = 'light', className = '' }) {
  const isDark = theme === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${className}`}>
      <Link
        to="/"
        className={`inline-flex items-center gap-1.5 transition-colors ${
          isDark ? 'text-slate-300 hover:text-teal-300' : 'text-slate-500 hover:text-navy-900'
        }`}
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight
              className={`h-3.5 w-3.5 ${isDark ? 'text-slate-500' : 'text-slate-300'}`}
            />
            {isLast || !item.to ? (
              <span className={isDark ? 'text-teal-300 font-semibold' : 'text-navy-900 font-semibold'}>
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className={`transition-colors ${
                  isDark ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-navy-900'
                }`}
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
