import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Instagram,
} from 'lucide-react';
import { DOCTOR_INFO, IMAGES, TREATMENTS } from '../../data/doctorData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About & Qualifications', to: '/about' },
  { label: 'Patient Information', to: '/patient-information' },
  { label: 'Medical Gallery', to: '/gallery' },
  { label: 'Patient Testimonials', to: '/testimonials' },
  { label: 'Blog & Insights', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur-sm">
                <img
                  src={IMAGES.logo}
                  alt="Dr. Ankur Singhal Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="block font-heading text-lg font-bold text-white">
                  {DOCTOR_INFO.shortName}
                </span>
                <span className="block text-xs font-medium text-teal-300">
                  {DOCTOR_INFO.degrees}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {DOCTOR_INFO.designation} at {DOCTOR_INFO.contact.hospital}, Raipur.
              Dedicated to precision joint preservation, robotic-assisted replacement,
              and evidence-based orthopaedic recovery.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DOCTOR_INFO.memberships.map((m) => (
                <span
                  key={m.short}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-teal-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
                  {m.short}
                </span>
              ))}
              <a
                href={DOCTOR_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/25 bg-pink-500/10 px-3 py-1 text-[11px] font-medium text-pink-200 transition hover:bg-pink-500/20"
              >
                <Instagram className="h-3.5 w-3.5" />
                {DOCTOR_INFO.contact.instagramHandle}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-teal-300"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Treatments
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    to={`/treatments/${treatment.slug}`}
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-teal-300"
                  >
                    <span>{treatment.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Hospital &amp; OPD
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <div>
                  <p className="font-semibold text-white">Clinic — Lalganga Business Park</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {DOCTOR_INFO.contact.clinicAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-medical-400" />
                <div>
                  <p className="font-semibold text-white">
                    {DOCTOR_INFO.contact.hospital}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Pachpedi Naka, Raipur, Chhattisgarh – 492001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <div>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                    className="block font-semibold text-white transition-colors hover:text-teal-300"
                  >
                    {DOCTOR_INFO.contact.clinicPhone}
                  </a>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                    className="mt-0.5 block text-xs text-slate-400 transition-colors hover:text-teal-300"
                  >
                    Hospital: {DOCTOR_INFO.contact.phone}
                  </a>
                  <a
                    href={`mailto:${DOCTOR_INFO.contact.email}`}
                    className="mt-1 block text-xs text-teal-300 hover:underline"
                  >
                    {DOCTOR_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <div>
                  <p className="font-medium text-white">
                    {DOCTOR_INFO.contact.opdDays}
                  </p>
                  <p className="text-xs text-slate-500">
                    {DOCTOR_INFO.contact.opdNote}
                  </p>
                </div>
              </div>

              <Link
                to="/book-appointment"
                className="btn-sheen mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-500"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {DOCTOR_INFO.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Medical content is for patient education and does not replace in-person diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
