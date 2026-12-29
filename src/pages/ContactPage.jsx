import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import AppointmentButton from '../components/ui/AppointmentButton';
import { DOCTOR_INFO, IMAGES } from '../data/doctorData';

const MAPS = {
  clinic: {
    label: 'Lalganga Business Park Clinic',
    embed:
      'https://www.google.com/maps?q=Lalganga+Business+Park+Raipur&output=embed',
    link: 'https://www.google.com/maps/search/?api=1&query=Lalganga+Business+Park+Raipur',
  },
  hospital: {
    label: 'Ramkrishna CARE Hospitals',
    embed: DOCTOR_INFO.contact.mapEmbedUrl,
    link: 'https://www.google.com/maps/search/?api=1&query=Ramkrishna+CARE+Hospitals+Pachpedi+Naka+Raipur',
  },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Consultation Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeMap, setActiveMap] = useState('clinic');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Contact Us' }]}
        eyebrow="Get in Touch"
        title="Contact &"
        highlight="Locations"
        subtitle="Visit Dr. Ankur Singhal at Lalganga Business Park Clinic or Ramkrishna CARE Hospitals in Raipur for consultations, second opinions, and joint care guidance."
        stats={[
          { value: 'Mon – Fri', label: '9:00 AM – 8:00 PM (Clinic)' },
          { value: '2 Locations', label: 'Available in Raipur' },
        ]}
        rightContent={
          <div className="overflow-hidden rounded-[26px]">
            <img
              src={IMAGES.hospitalAtrium}
              alt="Ramkrishna CARE Hospitals Raipur"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        }
      />

      {/* Dual Location Showcase Cards */}
      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {/* Card 1: Lalganga Clinic */}
          <div className="card-elevated relative overflow-hidden rounded-[28px] p-7 sm:p-8">
            <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-teal-50" />
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Primary Clinic
              </span>
            </div>

            <h2 className="mt-5 text-xl font-bold text-navy-900 sm:text-2xl">
              Lalganga Business Park
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {DOCTOR_INFO.contact.clinicAddress}
            </p>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Clock className="h-4 w-4 text-teal-600" />
                <span className="font-medium">{DOCTOR_INFO.contact.clinicHours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-600">
                <Sparkles className="h-4 w-4 text-medical-600" />
                <span className="text-xs">
                  In-house <strong>Anika Pharmacy</strong> for orthopaedic supports
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-teal-700 sm:text-sm"
              >
                <Phone className="h-4 w-4" />
                <span className="btn-roll-window">
                  <span className="btn-roll-track">
                    <span className="btn-roll-text">{DOCTOR_INFO.contact.clinicPhone}</span>
                    <span className="btn-roll-text" aria-hidden="true">{DOCTOR_INFO.contact.clinicPhone}</span>
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveMap('clinic');
                  document.getElementById('contact-map')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-teal-600 hover:text-teal-700 cursor-pointer"
              >
                <span>View on Map</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Ramkrishna CARE Hospitals */}
          <div className="card-elevated relative overflow-hidden rounded-[28px] p-7 sm:p-8">
            <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-medical-50" />
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-medical-600 text-white shadow-sm">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-medical-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-medical-600">
                Hospital OPD &amp; OT
              </span>
            </div>

            <h2 className="mt-5 text-xl font-bold text-navy-900 sm:text-2xl">
              {DOCTOR_INFO.contact.hospital}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {DOCTOR_INFO.contact.address}
            </p>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Clock className="h-4 w-4 text-medical-600" />
                <span className="font-medium">{DOCTOR_INFO.contact.opdDays}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-600">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                <span className="text-xs">
                  {DOCTOR_INFO.contact.opdNote}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-medical-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-900 sm:text-sm"
              >
                <Phone className="h-4 w-4" />
                <span className="btn-roll-window">
                  <span className="btn-roll-track">
                    <span className="btn-roll-text">{DOCTOR_INFO.contact.phone}</span>
                    <span className="btn-roll-text" aria-hidden="true">{DOCTOR_INFO.contact.phone}</span>
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveMap('hospital');
                  document.getElementById('contact-map')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-medical-600 hover:text-medical-600 cursor-pointer"
              >
                <span>View on Map</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Split Quick-Connect Panel + Inquiry Form */}
      <section className="py-11 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[34px] border border-slate-200/80 bg-white shadow-[0_28px_68px_-24px_rgba(7,31,61,0.12)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Navy Direct Connect Panel */}
              <div className="flex flex-col justify-between bg-navy-mesh p-8 text-white sm:p-11 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                    Direct Connect
                  </span>
                  <h2 className="mt-4 text-3xl font-bold leading-tight">
                    Have a Question Before Visiting?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Reach out via email, Instagram, or the inquiry form for clinic timings,
                    records guidance, or appointment coordination.
                  </p>

                  <div className="mt-8 space-y-4">
                    <a
                      href={`mailto:${DOCTOR_INFO.contact.email}`}
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.12]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                          Email
                        </p>
                        <p className="truncate text-sm font-semibold text-white">
                          {DOCTOR_INFO.contact.email}
                        </p>
                      </div>
                    </a>

                    <a
                      href={DOCTOR_INFO.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.12]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-amber-400 text-white">
                        <Instagram className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-pink-200">
                          Instagram
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {DOCTOR_INFO.contact.instagramHandle}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <AppointmentButton variant="teal" className="w-full" size="md">
                    Book Online Appointment
                  </AppointmentButton>
                </div>
              </div>

              {/* Right Clean Form */}
              <div className="p-8 sm:p-11 lg:col-span-7">
                <h2 className="text-2xl font-bold text-navy-900">Send a Message</h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  We usually review patient inquiries during clinic working hours.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-3xl border border-teal-200 bg-teal-50/70 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-teal-600" />
                    <h3 className="mt-4 text-xl font-bold text-navy-900">
                      Thank You, {form.name}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      Your message has been recorded for preview. For immediate assistance,
                      call <strong>{DOCTOR_INFO.contact.clinicPhone}</strong> (Clinic) or{' '}
                      <strong>{DOCTOR_INFO.contact.phone}</strong> (Hospital).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          subject: 'Consultation Inquiry',
                          message: '',
                        });
                      }}
                      className="mt-6 rounded-full bg-navy-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                          Inquiry Type
                        </label>
                        <select
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                        >
                          <option value="Consultation Inquiry">Consultation Inquiry</option>
                          <option value="Second Opinion">Second Opinion</option>
                          <option value="Knee / Hip Replacement">Knee / Hip Replacement</option>
                          <option value="Follow-Up / Reports">Follow-Up / Reports</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share briefly how we can help you..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-sheen btn-roll inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span className="btn-roll-window">
                        <span className="btn-roll-track">
                          <span className="btn-roll-text">Send Inquiry</span>
                          <span className="btn-roll-text" aria-hidden="true">Send Inquiry</span>
                        </span>
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Toggle Map */}
      <section id="contact-map" className="scroll-mt-24 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
                <MapPin className="h-4 w-4 text-teal-600" />
                <span>{MAPS[activeMap].label}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveMap('clinic')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeMap === 'clinic'
                      ? 'bg-teal-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-600'
                  }`}
                >
                  Lalganga Clinic
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMap('hospital')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeMap === 'hospital'
                      ? 'bg-medical-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-medical-600'
                  }`}
                >
                  Ramkrishna CARE
                </button>
              </div>
            </div>

            <iframe
              key={activeMap}
              title={MAPS[activeMap].label}
              src={MAPS[activeMap].embed}
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
