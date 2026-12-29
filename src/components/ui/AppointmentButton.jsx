import { Link } from 'react-router-dom';
import { Calendar, ArrowUpRight } from 'lucide-react';

export default function AppointmentButton({
  to = '/book-appointment',
  children = 'Book Appointment',
  variant = 'primary',
  size = 'md',
  icon = 'calendar',
  className = '',
  onClick,
}) {
  const sizes = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-7 py-3.5 text-[15px] gap-2.5',
  };

  const variants = {
    primary:
      'bg-navy-900 text-white hover:bg-navy-800 shadow-[0_10px_25px_-10px_rgba(7,31,61,0.55)]',
    teal:
      'bg-teal-600 text-white hover:bg-teal-700 shadow-[0_10px_25px_-10px_rgba(13,138,134,0.5)]',
    light:
      'bg-white text-navy-900 hover:bg-teal-50 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.22)]',
    outline:
      'border border-navy-900/15 bg-white text-navy-900 hover:border-teal-600 hover:text-teal-700 hover:bg-teal-50/50',
    outlineLight:
      'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/40',
  };

  const IconEl =
    icon === 'arrow' ? (
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    ) : icon === 'calendar' ? (
      <Calendar className="h-4 w-4 shrink-0" />
    ) : null;

  const classes = `group btn-sheen inline-flex items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap cursor-pointer ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      {IconEl}
      <span className="btn-roll-window">
        <span className="btn-roll-track">
          <span className="btn-roll-text">{children}</span>
          <span className="btn-roll-text" aria-hidden="true">
            {children}
          </span>
        </span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}
