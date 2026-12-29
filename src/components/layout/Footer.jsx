import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Instagram,
} from 'lucide-react';
import { DOCTOR_INFO, IMAGES, TREATMENTS } from '../../data/doctorData';

const DIRECTORY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About & Credentials', to: '/about' },
  { label: 'Patient Information', to: '/patient-information' },
  { label: 'Clinical Gallery', to: '/gallery' },
  { label: 'Patient Stories', to: '/testimonials' },
  { label: 'Journal & Insights', to: '/blog' },
  { label: 'Contact & Directions', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#111112] text-neutral-300">
      <div className="mx-auto max-w-[1340px] px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pb-14 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
                <img
                  src={IMAGES.logo}
                  alt="Dr. Ankur Singhal Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-heading text-[18px] font-bold tracking-[-0.015em] text-white">
                  {DOCTOR_INFO.shortName}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#cf9f6d]">
                  {DOCTOR_INFO.degrees}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-[330px] text-[13.5px] leading-[1.7] text-neutral-400">
              {DOCTOR_INFO.designation} at {DOCTOR_INFO.contact.hospital}, Raipur.
              Focused on Minimum Cut joint replacement, complex revision surgery,
              and evidence-based orthopaedic recovery.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DOCTOR_INFO.memberships.map((m) => (
                <span
                  key={m.short}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-neutral-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#cf9f6d]" />
                  {m.short}
                </span>
              ))}
              <a
                href={DOCTOR_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cf9f6d]/30 bg-[#cf9f6d]/[0.06] px-3 py-1.5 text-[11px] font-semibold text-[#e0b889] transition hover:border-[#cf9f6d]/60 hover:bg-[#cf9f6d]/15"
              >
                <Instagram className="h-3.5 w-3.5" />
                {DOCTOR_INFO.contact.instagramHandle}
              </a>
            </div>
          </div>

          {/* Column 2: Directory */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Directory
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13.5px]">
              {DIRECTORY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Procedures */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Procedures
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13.5px]">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    to={`/treatments/${treatment.slug}`}
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    {treatment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinics & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Clinics &amp; Hours
            </h3>

            <div className="mt-5 space-y-4 text-[13px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9f6d]" />
                <div>
                  <p className="font-semibold text-white">
                    Lalganga Business Park
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-neutral-400">
                    {DOCTOR_INFO.contact.clinicAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-semibold text-white">
                    {DOCTOR_INFO.contact.hospital}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-neutral-400">
                    Pachpedi Naka, Raipur, Chhattisgarh &ndash; 492001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9f6d]" />
                <div>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                    className="block font-semibold text-white transition-colors hover:text-[#e0b889]"
                  >
                    {DOCTOR_INFO.contact.clinicPhone}
                  </a>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                    className="mt-0.5 block text-[12px] text-neutral-400 transition-colors hover:text-white"
                  >
                    Hospital: {DOCTOR_INFO.contact.phone}
                  </a>
                  <a
                    href={`mailto:${DOCTOR_INFO.contact.email}`}
                    className="mt-0.5 block text-[12px] text-[#d8a670] hover:underline"
                  >
                    {DOCTOR_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9f6d]" />
                <div>
                  <p className="font-semibold text-white">
                    {DOCTOR_INFO.contact.opdDays}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-neutral-400">
                    {DOCTOR_INFO.contact.opdNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized Ghost Wordmark Band */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1340px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-heading text-[clamp(2.1rem,8.4vw,7.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-white/[0.08]"
          >
            Dr. Ankur Singhal
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1340px] flex-col items-center justify-between gap-3 px-4 py-6 text-[12px] text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {DOCTOR_INFO.name}. All rights
            reserved.
          </p>
          <p className="text-center sm:text-right">
            Medical content is for patient education and does not replace
            in-person diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
