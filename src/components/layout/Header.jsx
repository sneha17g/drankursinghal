import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Clock,
  MapPin,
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
  const [clickedItem, setClickedItem] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const triggerNavClick = (key) => {
    setClickedItem(key);
    setTimeout(() => setClickedItem((prev) => (prev === key ? null : prev)), 440);
  };

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled((prev) => (prev ? y > 24 : y > 64));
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
    <>
      {/* Slim Clinical Utility Bar — scrolls away naturally (zero layout jump) */}
      <div className="hidden bg-navy-950 text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11.5px]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-teal-400" />
              Lalganga Business Park &amp; Ramkrishna CARE, Raipur
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-teal-400" />
              {DOCTOR_INFO.contact.clinicHours}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={DOCTOR_INFO.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-teal-300"
              aria-label="Instagram"
            >
              <Instagram className="h-3.5 w-3.5 text-teal-400" />
              <span>{DOCTOR_INFO.contact.instagramHandle}</span>
            </a>
            <span className="h-3 w-px bg-white/15" />
            <a
              href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-teal-300"
            >
              <Phone className="h-3.5 w-3.5 text-teal-400" />
              <span>{DOCTOR_INFO.contact.clinicPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Constant-height sticky header prevents any scroll shape-change glitch */}
      <header className="sticky top-0 z-50 flex h-[78px] w-full items-center pointer-events-none">
        <div
          className={`pointer-events-auto flex w-full items-center px-3 transition-[background-color,backdrop-filter] duration-300 ease-out sm:px-6 ${
            scrolled ? 'h-[78px]' : 'h-[78px] bg-white/95 backdrop-blur-xl'
          }`}
        >
          <div
            className={`mx-auto flex h-[64px] w-full max-w-7xl items-center justify-between gap-4 transition-[background-color,box-shadow,border-color,border-radius,padding] duration-300 ease-out ${
              scrolled
                ? 'rounded-full border border-slate-200/90 bg-white/95 px-4 shadow-[0_18px_42px_-16px_rgba(7,31,61,0.2)] backdrop-blur-xl sm:px-6'
                : 'rounded-none border border-transparent bg-transparent px-1 shadow-none sm:px-2'
            }`}
          >
            {/* Brand Logo */}
            <Link to="/" className="group flex shrink-0 items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-navy-900 p-1.5 shadow-[0_8px_18px_-8px_rgba(7,31,61,0.45)] ring-1 ring-teal-500/20 transition-transform duration-300 group-hover:scale-105">
                <img
                src={IMAGES.logo}
                alt="Dr. Ankur Singhal Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-heading text-[16.5px] font-extrabold tracking-tight text-navy-900">
                {DOCTOR_INFO.shortName}
              </span>
              <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-teal-700">
                Orthopaedic Surgeon
              </span>
            </div>
          </Link>

          {/* Centered Clean Navigation Track (No hover background tint) */}
          <nav
            className="hidden items-center gap-1 rounded-full border border-slate-200/75 bg-slate-50/75 px-3 py-1.5 whitespace-nowrap lg:flex xl:gap-3 xl:px-5"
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
                      onClick={() => {
                        triggerNavClick(item.label);
                        setDropdownOpen((v) => !v);
                      }}
                      className={`nav-link-underline nav-click-anim inline-flex items-center gap-1 px-2.5 py-1.5 text-[13px] font-semibold cursor-pointer ${
                        clickedItem === item.label ? 'is-clicked' : ''
                      } ${
                        isTreatmentActive || dropdownOpen
                          ? 'active text-teal-700'
                          : 'text-slate-700 hover:text-navy-900'
                      }`}
                      aria-expanded={dropdownOpen}
                    >
                      <span className="nav-roll-window">
                        <span className="nav-roll-track">
                          <span className="nav-roll-text">{item.label}</span>
                          <span className="nav-roll-text nav-roll-text-alt" aria-hidden="true">
                            {item.label}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-teal-600' : ''
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="animate-dropdown absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-4">
                        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_32px_68px_-20px_rgba(7,31,61,0.22)]">
                          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700">
                                Specialized Procedures
                              </p>
                              <p className="text-xs text-slate-500">
                                Joint replacement, arthroscopy, spine &amp; trauma care
                              </p>
                            </div>
                            <Link
                              to="/treatments"
                              className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700"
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
                                  className="group/item flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-slate-50"
                                >
                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover/item:bg-navy-900 group-hover/item:text-white">
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate text-xs font-bold text-navy-900 group-hover/item:text-teal-700">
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
                  onClick={() => triggerNavClick(item.label)}
                  className={({ isActive }) =>
                    `nav-link-underline nav-click-anim px-2.5 py-1.5 text-[13px] font-semibold ${
                      clickedItem === item.label ? 'is-clicked' : ''
                    } ${
                      isActive
                        ? 'active text-teal-700'
                        : 'text-slate-700 hover:text-navy-900'
                    }`
                  }
                >
                  <span className="nav-roll-window">
                    <span className="nav-roll-track">
                      <span className="nav-roll-text">{item.label}</span>
                      <span className="nav-roll-text nav-roll-text-alt" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
              aria-label="Call Clinic"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition hover:border-teal-600 hover:text-teal-700 xl:inline-flex"
            >
              <Phone className="h-4 w-4" />
            </a>

            <div className="hidden sm:block">
              <AppointmentButton size="sm" variant="teal">
                Book Visit
              </AppointmentButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition hover:border-teal-600 lg:hidden cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mobile-drawer-anim fixed inset-x-3 top-[78px] z-50 max-h-[calc(100vh-92px)] overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl sm:inset-x-6 lg:hidden">
          <nav className="space-y-1 px-4 py-5">
            {NAV_LINKS.map((item, idx) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="mobile-item-anim rounded-2xl border border-slate-100"
                    style={{ animationDelay: `${idx * 35}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        triggerNavClick(item.label);
                        setMobileTreatmentsOpen((v) => !v);
                      }}
                      className={`nav-click-anim flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-navy-900 cursor-pointer ${
                        clickedItem === item.label ? 'is-clicked' : ''
                      }`}
                    >
                      <span className="nav-roll-window">
                        <span className="nav-roll-track">
                          <span className="nav-roll-text">{item.label}</span>
                          <span className="nav-roll-text nav-roll-text-alt" aria-hidden="true">
                            {item.label}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-teal-600 transition-transform duration-200 ${
                          mobileTreatmentsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileTreatmentsOpen && (
                      <div className="animate-dropdown space-y-1 border-t border-slate-100 px-3 py-2">
                        <Link
                          to="/treatments"
                          className="nav-click-anim block rounded-xl px-3 py-2 text-xs font-bold text-teal-700"
                        >
                          View All Treatments →
                        </Link>
                        {TREATMENTS.map((treatment) => (
                          <Link
                            key={treatment.slug}
                            to={`/treatments/${treatment.slug}`}
                            className="nav-click-anim block rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:text-navy-900"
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
                  onClick={() => triggerNavClick(item.label)}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={({ isActive }) =>
                    `mobile-item-anim nav-click-anim block px-4 py-3 text-sm font-semibold ${
                      clickedItem === item.label ? 'is-clicked' : ''
                    } ${
                      isActive
                        ? 'text-teal-700'
                        : 'text-slate-700 hover:text-navy-900'
                    }`
                  }
                >
                  <span className="nav-roll-window">
                    <span className="nav-roll-track">
                      <span className="nav-roll-text">{item.label}</span>
                      <span className="nav-roll-text nav-roll-text-alt" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </span>
                </NavLink>
              );
            })}

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <AppointmentButton className="w-full" variant="teal" size="md">
                Book Appointment
              </AppointmentButton>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900"
                >
                  <Phone className="h-3.5 w-3.5 text-teal-600" />
                  Call Clinic
                </a>
                <a
                  href={DOCTOR_INFO.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900"
                >
                  <Instagram className="h-3.5 w-3.5 text-teal-600" />
                  Instagram
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
      </header>
    </>
  );
}
