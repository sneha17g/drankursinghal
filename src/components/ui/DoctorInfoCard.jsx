import { Award, Building2, GraduationCap, Instagram, ShieldCheck } from 'lucide-react';
import AppointmentButton from './AppointmentButton';
import { DOCTOR_INFO, IMAGES } from '../../data/doctorData';

export default function DoctorInfoCard({ compact = false }) {
  return (
    <div className="card-elevated overflow-hidden rounded-3xl">
      <div className="relative h-64 bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 img-zoom">
        <img
          src={IMAGES.doctorHero}
          alt={DOCTOR_INFO.name}
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Credentials
          </span>
          <h3 className="mt-2 text-xl font-bold text-white">{DOCTOR_INFO.shortName}</h3>
          <p className="text-xs font-medium text-teal-200">{DOCTOR_INFO.degrees}</p>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <p className="text-sm font-medium leading-snug text-navy-900">
          {DOCTOR_INFO.designation}
        </p>

        <div className="space-y-2.5 text-xs text-slate-600">
          <div className="flex items-start gap-2.5">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
            <span>{DOCTOR_INFO.contact.hospital}, Raipur</span>
          </div>
          <div className="flex items-start gap-2.5">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
            <span>MBBS (GMC Aurangabad) • MS Ortho (Top 5 Merit, Maharashtra)</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
            <span>Fellowships: Endoklinik (Germany), London (UK), Chennai</span>
          </div>
        </div>

        {!compact && (
          <div className="space-y-2.5 pt-2">
            <AppointmentButton className="w-full" variant="teal" size="md">
              Book Consultation
            </AppointmentButton>
            <a
              href={DOCTOR_INFO.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-teal-600 hover:bg-teal-50/60 hover:text-teal-700"
            >
              <Instagram className="h-3.5 w-3.5 text-pink-600" />
              <span>Follow {DOCTOR_INFO.contact.instagramHandle}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
