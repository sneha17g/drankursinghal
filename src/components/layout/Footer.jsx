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
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#063d52] via-[#053142] to-[#03222e] text-[#d6e7ee]">
      {/* Subtle brand-matched top accent line (logo teal → warm orange) */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#0d8a86] via-[#2bc2bc] to-[#f39221]"
      />

      {/* Ambient radial glows echoing the logo & site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#12a59f]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-[#f39221]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1340px] px-5 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8 lg:pb-14 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity */}
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-[#faf7f2] p-1.5 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105">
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
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#f7b259]">
                  {DOCTOR_INFO.degrees}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-[330px] text-[13.5px] leading-[1.7] text-[#b4cfd9]">
              {DOCTOR_INFO.designation} at {DOCTOR_INFO.contact.hospital}, Raipur.
              Focused on Minimum Cut joint replacement, complex revision surgery,
              and evidence-based orthopaedic recovery.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DOCTOR_INFO.memberships.map((m) => (
                <span
                  key={m.short}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2bc2bc]/25 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-[#e6f3f7]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#3ad1cb]" />
                  {m.short}
                </span>
              ))}
              <a
                href={DOCTOR_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f39221]/40 bg-[#f39221]/12 px-3 py-1.5 text-[11px] font-semibold text-[#ffc278] transition hover:border-[#f39221]/75 hover:bg-[#f39221]/22 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                {DOCTOR_INFO.contact.instagramHandle}
              </a>
            </div>
          </div>

          {/* Column 2: Directory */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Directory
            </h3>
            <span className="mt-2 block h-0.5 w-6 rounded-full bg-[#f39221]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5 text-[13px] sm:text-[13.5px]">
              {DIRECTORY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block leading-snug text-[#b4cfd9] transition-colors hover:text-[#f7b259]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Procedures */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Procedures
            </h3>
            <span className="mt-2 block h-0.5 w-6 rounded-full bg-[#2bc2bc]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5 text-[13px] sm:text-[13.5px]">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    to={`/treatments/${treatment.slug}`}
                    className="inline-block leading-snug text-[#b4cfd9] transition-colors hover:text-[#4fe0da]"
                  >
                    {treatment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinics & Hours */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Clinics &amp; Hours
            </h3>
            <span className="mt-2 block h-0.5 w-6 rounded-full bg-[#f39221]" aria-hidden="true" />

            <div className="mt-4 space-y-4 text-[13px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f7b259]" />
                <div>
                  <p className="font-semibold text-white">
                    Lalganga Business Park
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#b4cfd9]">
                    {DOCTOR_INFO.contact.clinicAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3ad1cb]" />
                <div>
                  <p className="font-semibold text-white">
                    {DOCTOR_INFO.contact.hospital}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#b4cfd9]">
                    Pachpedi Naka, Raipur, Chhattisgarh &ndash; 492001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#f7b259]" />
                <div>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                    className="block font-semibold text-white transition-colors hover:text-[#f7b259]"
                  >
                    {DOCTOR_INFO.contact.clinicPhone}
                  </a>
                  <a
                    href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                    className="mt-0.5 block text-[12px] text-[#b4cfd9] transition-colors hover:text-white"
                  >
                    Hospital: {DOCTOR_INFO.contact.phone}
                  </a>
                  <a
                    href={`mailto:${DOCTOR_INFO.contact.email}`}
                    className="mt-0.5 block break-all text-[12px] text-[#f7b259] hover:text-[#ffc982] hover:underline sm:break-normal"
                  >
                    {DOCTOR_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#3ad1cb]" />
                <div>
                  <p className="font-semibold text-white">
                    {DOCTOR_INFO.contact.opdDays}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#b4cfd9]">
                    {DOCTOR_INFO.contact.opdNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized Ghost Wordmark Band */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-[1340px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap bg-gradient-to-r from-[#2bc2bc]/20 via-white/15 to-[#f39221]/20 bg-clip-text text-center font-heading text-[clamp(1.65rem,8vw,7.4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-transparent"
          >
            Dr. Ankur Singhal
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative border-t border-white/10 bg-[#021922]/70">
        <div className="mx-auto flex max-w-[1340px] flex-col items-center justify-between gap-2 px-5 pb-20 pt-5 text-center text-[11.5px] text-[#8fb0bc] sm:flex-row sm:gap-3 sm:px-6 sm:py-6 sm:text-left sm:text-[12px] lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {DOCTOR_INFO.name}. All rights
            reserved.
          </p>
          <p className="max-w-[360px] text-center sm:max-w-none sm:text-right">
            Medical content is for patient education and does not replace
            in-person diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
