import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Instagram,
} from 'lucide-react';
import AppointmentButton from '../ui/AppointmentButton';
import { DOCTOR_INFO, IMAGES, TREATMENTS } from '../../data/doctorData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments', hasDropdown: true },
  { label: 'Patient Info', to: '/patient-information' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileTreatmentsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-slate-200/85 shadow-[0_8px_28px_-16px_rgba(9,88,117,0.18)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1340px] items-center justify-between gap-4 px-4 sm:h-[82px] sm:px-6 lg:px-8">
        {/* Extracted Brand Emblem directly on clean white — matching test.drankursinghal.com & reference */}
        <Link to="/" className="group flex shrink-0 items-center gap-3 leading-tight">
          <img
            src={IMAGES.logo}
            alt="Dr. Ankur Singhal Logo"
            width="48"
            height="48"
            className="h-11 w-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[46px] sm:w-[46px]"
          />
          <div className="min-w-0">
            <span className="block whitespace-nowrap font-heading text-[18px] font-extrabold tracking-[-0.025em] text-[#095875] sm:text-[21px]">
              {DOCTOR_INFO.shortName}
            </span>
            <span className="block whitespace-nowrap text-[10.5px] font-medium tracking-[0.01em] text-slate-600 sm:text-[11px]">
              {DOCTOR_INFO.degrees} &bull; Raipur
            </span>
          </div>
        </Link>

        {/* Clean Minimal Horizontal Navigation (no pill wrapper) */}
        <nav
          className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-7"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((item) => {
            if (item.hasDropdown) {
              const isTreatmentActive = location.pathname.startsWith('/treatments');
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1 py-2 text-[13.5px] transition-colors xl:text-[14.5px] ${
                      isTreatmentActive
                        ? 'font-semibold text-[#111827]'
                        : dropdownOpen
                          ? 'font-medium text-[#095875]'
                          : 'font-medium text-slate-700 hover:text-[#095875]'
                    }`}
                    aria-expanded={dropdownOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#095875]' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="animate-dropdown absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-3">
                      <div className="overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_28px_60px_-20px_rgba(9,88,117,0.2)]">
                        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#095875]">
                              Specialized Procedures
                            </p>
                            <p className="text-xs text-slate-500">
                              Joint replacement, arthroscopy, spine &amp; trauma care
                            </p>
                          </div>
                          <Link
                            to="/treatments"
                            className="inline-flex items-center gap-1 rounded-full bg-[#095875] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#074760]"
                          >
                            View All 9
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {TREATMENTS.map((treatment) => {
                            const Icon = treatment.icon;
                            return (
                              <Link
                                key={treatment.slug}
                                to={`/treatments/${treatment.slug}`}
                                className="group/item flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#f3f9fb]"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e6f2f6] text-[#095875] transition-colors group-hover/item:bg-[#095875] group-hover/item:text-white">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-bold text-[#111827] group-hover/item:text-[#095875]">
                                    {treatment.title}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-500">
                                    {treatment.category}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-2 text-[13.5px] transition-colors xl:text-[14.5px] ${
                    isActive
                      ? 'font-semibold text-[#111827]'
                      : 'font-medium text-slate-700 hover:text-[#095875]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#095875] transition hover:border-[#095875] lg:hidden cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer-anim fixed inset-x-3 top-[82px] z-50 max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-6 lg:hidden">
          <nav className="space-y-1 px-4 py-5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item, idx) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="mobile-item-anim rounded-xl border border-slate-100"
                    style={{ animationDelay: `${idx * 30}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileTreatmentsOpen((v) => !v)}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-sm font-semibold text-[#111827]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#095875] transition-transform duration-200 ${
                          mobileTreatmentsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileTreatmentsOpen && (
                      <div className="animate-dropdown space-y-1 border-t border-slate-100 px-3 py-2">
                        <Link
                          to="/treatments"
                          className="block rounded-lg px-3 py-2 text-xs font-bold text-[#095875]"
                        >
                          View All Treatments →
                        </Link>
                        {TREATMENTS.map((treatment) => (
                          <Link
                            key={treatment.slug}
                            to={`/treatments/${treatment.slug}`}
                            className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#f3f9fb] hover:text-[#095875]"
                          >
                            {treatment.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  style={{ animationDelay: `${idx * 30}ms` }}
                  className={({ isActive }) =>
                    `mobile-item-anim block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#f3f9fb] text-[#095875]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#111827]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <AppointmentButton className="w-full !bg-[#095875] hover:!bg-[#074760]" size="md">
                Book Consultation
              </AppointmentButton>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#095875]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#095875]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Clinic
                </a>
                <a
                  href={DOCTOR_INFO.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#095875]" />
                  Instagram
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
