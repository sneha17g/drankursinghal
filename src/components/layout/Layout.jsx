import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { DOCTOR_INFO } from '../../data/doctorData';
import { initHeadingScrollReveals, ScrollTrigger } from '../../utils/gsap';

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
  const mainRef = useRef(null);
  const whatsappNumber = DOCTOR_INFO.contact.clinicPhoneDial.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Dr. Ankur Singhal, I would like to book a consultation.',
  )}`;

  useEffect(() => {
    let cleanup = () => {};
    const raf = window.requestAnimationFrame(() => {
      cleanup = initHeadingScrollReveals(mainRef.current);
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(raf);
      cleanup();
    };
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Header />
      <main ref={mainRef} className="flex-1">{children}</main>
      <Footer />

      {/* Floating Phone & WhatsApp Action Buttons */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] ring-4 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1fb85a] sm:h-[52px] sm:w-[52px]"
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#063d52] px-3 py-1.5 text-[11.5px] font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            WhatsApp
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34a9.97 9.97 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.82 14.12c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.73-.17 1.43Z" />
          </svg>
        </a>

        <a
          href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
          aria-label="Call Clinic"
          title={`Call ${DOCTOR_INFO.contact.clinicPhone}`}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#095875] text-white shadow-[0_12px_28px_-6px_rgba(9,88,117,0.55)] ring-4 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#074760] sm:h-[52px] sm:w-[52px]"
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#063d52] px-3 py-1.5 text-[11.5px] font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            Call {DOCTOR_INFO.contact.clinicPhone}
          </span>
          <Phone className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
