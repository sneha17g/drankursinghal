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
  { label: 'Stories', to: '/testimonials' },
  { label: 'Journal', to: '/blog' },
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
      className={`sticky top-0 z-50 w-full bg-[#faf7f2]/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-[#e5ddd2] shadow-[0_8px_28px_-18px_rgba(17,16,14,0.18)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[82px] sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 leading-tight">
          <img
            src={IMAGES.logo}
            alt="Dr. Ankur Singhal Logo"
            width="48"
            height="48"
            className="h-10 w-10 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[44px] sm:w-[44px]"
          />
          <div className="min-w-0">
            <span className="block whitespace-nowrap font-heading text-[17px] font-extrabold tracking-[-0.025em] text-[#095875] sm:text-[19px]">
              {DOCTOR_INFO.shortName}
            </span>
            <span className="block whitespace-nowrap text-[10px] font-medium tracking-[0.01em] text-slate-600 sm:text-[10.5px]">
              {DOCTOR_INFO.degrees} &bull; Raipur
            </span>
          </div>
        </Link>

        {/* Pill-Style Horizontal Navigation */}
        <nav
          className="hidden items-center gap-1 whitespace-nowrap lg:flex xl:gap-2"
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
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] transition-all duration-200 xl:px-4 xl:text-[14px] ${
                      isTreatmentActive
                        ? 'bg-[#095875] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(9,88,117,0.55)]'
                        : dropdownOpen
                          ? 'bg-[#e6f2f6] font-medium text-[#063d52]'
                          : 'font-medium text-[#3b3935] hover:bg-[#e6f2f6] hover:text-[#095875]'
                    }`}
                    aria-expanded={dropdownOpen}
                  >
                    {isTreatmentActive && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f7b259]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isTreatmentActive ? 'text-white/80' : 'text-[#5a5650]'
                      } ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="animate-dropdown absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-3">
                      <div className="overflow-hidden rounded-2xl border border-[#e7dfd4] bg-white p-5 shadow-[0_28px_60px_-20px_rgba(17,16,14,0.18)]">
                        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bf5e2c]">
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
                                className="group/item flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#faf7f2]"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3ece3] text-[#bf5e2c] transition-colors group-hover/item:bg-[#bf5e2c] group-hover/item:text-white">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-bold text-[#111110] group-hover/item:text-[#bf5e2c]">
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
                  `inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] transition-all duration-200 xl:px-4 xl:text-[14px] ${
                    isActive
                      ? 'bg-[#095875] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(9,88,117,0.55)]'
                      : 'font-medium text-[#3b3935] hover:bg-[#e6f2f6] hover:text-[#095875]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f7b259]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions: Phone Circle + Terracotta CTA Pill */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
            aria-label="Call Clinic"
            title="Call Clinic"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e3dcd2] bg-white text-[#1a1917] transition-all duration-200 hover:border-[#bf5e2c] hover:text-[#bf5e2c] xl:h-11 xl:w-11"
          >
            <Phone className="h-[17px] w-[17px]" strokeWidth={1.75} />
          </a>

          <Link
            to="/book-appointment"
            className="group btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-[#bf5e2c] px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.07em] text-white shadow-[0_6px_18px_-8px_rgba(191,94,44,0.6)] transition-all duration-200 hover:bg-[#a85023] whitespace-nowrap xl:px-5 xl:py-3 xl:text-[12px]"
          >
            <span className="btn-roll-window">
              <span className="btn-roll-track">
                <span className="btn-roll-text">Book Consultation</span>
                <span className="btn-roll-text" aria-hidden="true">Book Consultation</span>
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e3dcd2] bg-white text-[#1a1917] transition hover:border-[#bf5e2c] hover:text-[#bf5e2c] lg:hidden cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer-anim fixed inset-x-3 top-[82px] z-50 max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl border border-[#e5ddd2] bg-[#faf7f2] shadow-2xl sm:inset-x-6 lg:hidden">
          <nav className="space-y-1 px-4 py-5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item, idx) => {
              if (item.hasDropdown) {
                const isTreatmentActive = location.pathname.startsWith('/treatments');
                return (
                  <div
                    key={item.label}
                    className="mobile-item-anim rounded-xl border border-[#e5ddd2] bg-white"
                    style={{ animationDelay: `${idx * 30}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileTreatmentsOpen((v) => !v)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold ${
                        isTreatmentActive ? 'bg-[#095875] text-white' : 'text-[#063d52]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {isTreatmentActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#f7b259]" aria-hidden="true" />
                        )}
                        {item.label}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isTreatmentActive ? 'text-white/80' : 'text-[#bf5e2c]'
                        } ${mobileTreatmentsOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileTreatmentsOpen && (
                      <div className="animate-dropdown space-y-1 border-t border-[#efe9e0] px-3 py-2">
                        <Link
                          to="/treatments"
                          className="block rounded-lg px-3 py-2 text-xs font-bold text-[#bf5e2c]"
                        >
                          View All Treatments →
                        </Link>
                        {TREATMENTS.map((treatment) => (
                          <Link
                            key={treatment.slug}
                            to={`/treatments/${treatment.slug}`}
                            className="block rounded-lg px-3 py-2 text-xs font-medium text-[#3b3935] hover:bg-[#faf7f2] hover:text-[#bf5e2c]"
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
                    `mobile-item-anim flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#095875] text-white'
                        : 'text-[#3b3935] hover:bg-[#e6f2f6] hover:text-[#095875]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#f7b259]" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}

            <div className="space-y-3 border-t border-[#e5ddd2] pt-4">
              <AppointmentButton
                className="w-full !bg-[#bf5e2c] !uppercase !tracking-[0.06em] hover:!bg-[#a85023]"
                size="md"
                icon="arrow"
              >
                Book Consultation
              </AppointmentButton>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#e3dcd2] bg-white px-4 py-2.5 text-xs font-semibold text-[#1a1917]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Clinic
                </a>
                <a
                  href={DOCTOR_INFO.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#e3dcd2] bg-white px-4 py-2.5 text-xs font-semibold text-[#1a1917]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#bf5e2c]" />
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
