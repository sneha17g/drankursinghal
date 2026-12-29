import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import AppointmentButton from './AppointmentButton';
import { DOCTOR_INFO } from '../../data/doctorData';

export default function ContactCTA({
  title = 'Ready to Move Without Pain?',
  subtitle = 'Schedule an in-person consultation with Dr. Ankur Singhal at Ramkrishna CARE Hospitals, Raipur to evaluate the right conservative or surgical path for your joints.',
  className = '',
}) {
  return (
    <section className={`py-8 sm:py-12 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-navy-mesh p-7 sm:p-10 lg:p-12 shadow-[0_30px_70px_-24px_rgba(7,31,61,0.45)]">
          {/* Decorative soft rings */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-teal-400/15 bg-teal-400/5 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-medical-500/15 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse-soft" />
                Personalized Orthopaedic Care
              </div>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {subtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppointmentButton variant="teal" size="lg">
                  Book Consultation
                </AppointmentButton>
                <a
                  href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                  className="btn-sheen btn-roll inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-teal-300" />
                  <span className="btn-roll-window">
                    <span className="btn-roll-track">
                      <span className="btn-roll-text">{DOCTOR_INFO.contact.phone}</span>
                      <span className="btn-roll-text" aria-hidden="true">{DOCTOR_INFO.contact.phone}</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                      Primary Hospital
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {DOCTOR_INFO.contact.hospital}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                      {DOCTOR_INFO.contact.address}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-500/25 text-medical-100">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-medical-100">
                      OPD Consultation
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {DOCTOR_INFO.contact.opdDays}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {DOCTOR_INFO.contact.opdNote}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-1 inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/12"
                >
                  <span>View Directions &amp; Clinic Details</span>
                  <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
